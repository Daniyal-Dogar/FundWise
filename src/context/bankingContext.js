import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { notify } from "../lib/dialogs";
import { newRequestId, withPending } from "../lib/money";
import { supabase } from "../lib/supabase";
import {
    createMiniAccount,
    getAccount,
    getCard,
    getMiniAccounts,
    getTransactions,
    updateMiniAccount
} from "../services/bankingService";
import { useAuth } from "./authContext";

// PGRST116: row level security hid the account. PGRST30x: the token was refused.
// Anything else (offline, missing table) keeps the screen's "Try again".
const SESSION_ERRORS = ["PGRST116", "PGRST301", "PGRST302", "PGRST303"];
const EMPTY = { account: null, minis: [], card: null, transactions: [], error: null, loading: true };

const BankingContext = createContext(null);

// The one place banking data is loaded; screens read it with useBanking()
export function BankingProvider({ children }) {
    const { user } = useAuth();
    const userId = user?.id;
    const [state, setState] = useState(EMPTY);
    const [pending, setPending] = useState([]);
    // What is already loaded, and a counter so a slow response cannot overwrite a newer one
    const cache = useRef({ owner: null, seen: null, data: EMPTY, latest: 0, applied: 0 });

    // full = false only refetches history and card when the balances changed
    const load = useCallback(
        async (full = true) => {
            if (!userId) return;
            const current = cache.current;
            const request = ++current.latest;

            try {
                const [account, minis] = await Promise.all([getAccount(), getMiniAccounts()]);
                const seen = JSON.stringify([account, minis]);
                let { card, transactions } = current.data;

                if (full || seen !== current.seen) {
                    [card, transactions] = await Promise.all([getCard(), getTransactions()]);
                }
                if (request < current.applied || current.owner !== userId) return;

                current.applied = request;
                current.seen = seen;
                current.data = { account, minis, card, transactions, error: null, loading: false };
                setState({ ...current.data, owner: userId });
            } catch (error) {
                if (request !== current.latest || current.owner !== userId) return;
                console.warn(error.code, error.message);

                if (SESSION_ERRORS.includes(error.code)) {
                    // Signing out makes the root layout redirect to Login
                    current.owner = null;
                    await supabase.auth.signOut({ scope: "local" });
                    notify("Signed Out", "Your session has ended. Please log in again.");
                    return;
                }
                setState((previous) => ({ ...previous, owner: userId, error, loading: false }));
            }
        },
        [userId]
    );

    useEffect(() => {
        cache.current = { owner: userId, seen: null, data: EMPTY, latest: 0, applied: 0 };
        setPending([]);
        if (!userId) return;

        load();

        // Row level security means only this user's account row arrives
        const channel = supabase
            .channel(`balance-${newRequestId()}`)
            .on("postgres_changes", { event: "UPDATE", schema: "public", table: "accounts" }, () => load())
            .subscribe((status, error) => {
                if (status === "SUBSCRIBED") load();
                if (status === "CHANNEL_ERROR") console.warn("Live updates unavailable:", error?.message);
            });

        // Fallback for when Realtime is not enabled or the connection drops
        const timer = setInterval(() => load(false), 4000);

        return () => {
            clearInterval(timer);
            supabase.removeChannel(channel);
        };
    }, [userId, load]);

    // Shows the new or edited mini account at once and saves it behind; `id` set = edit
    const saveMini = async (values, id) => {
        const key = `pending-${newRequestId()}`;
        setPending((list) => [...list, { key, id, values }]);
        try {
            if (id) {
                await updateMiniAccount(id, values);
            } else {
                const savedId = await createMiniAccount(values);
                setPending((list) => list.map((item) => (item.key === key ? { ...item, savedId } : item)));
            }
            await load();
        } catch (error) {
            notify(
                "Account Not Saved",
                error.code === "P0001" ? error.message : "Something went wrong. Please try again."
            );
        } finally {
            setPending((list) => list.filter((item) => item.key !== key));
        }
    };

    // Never show the previous user's data while the next one is loading
    const data = state.owner === userId ? state : EMPTY;

    const value = { ...data, minis: withPending(data.minis, pending), reload: load, saveMini };

    return <BankingContext.Provider value={value}>{children}</BankingContext.Provider>;
}

export function useBanking() {
    const context = useContext(BankingContext);
    if (!context) throw new Error("useBanking must be used inside BankingProvider");
    return context;
}
