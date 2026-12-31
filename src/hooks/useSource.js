import { useLocalSearchParams } from "expo-router";
import { useBanking } from "../context/bankingContext";
import { summarize } from "../lib/money";

// Where a screen's money comes from: the main account, or the mini account in the `mini` route param
export function useSource(id) {
    const params = useLocalSearchParams();
    const miniId = id ?? params.mini;
    const banking = useBanking();

    const { account, minis } = banking;
    const summary = summarize(account?.balance ?? 0, minis);
    // A mini id that no longer exists must never fall back to the main account
    const mini = miniId ? minis.find((item) => item.id === miniId) : undefined;
    const ready = Boolean(account) && (!miniId || (Boolean(mini) && !summary.locked));

    return {
        ...banking,
        summary,
        miniId,
        mini,
        ready,
        balance: Number((miniId ? mini?.remaining : account?.balance) ?? 0)
    };
}
