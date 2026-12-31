import { supabase } from "../lib/supabase";

// Row level security limits every query here to the signed-in user's own rows.
async function unwrap(request) {
    const { data, error } = await request;
    if (error) throw error;
    return data;
}

export const getAccount = () =>
    unwrap(supabase.from("accounts").select("id, account_number, balance").single());

export const getCard = () =>
    unwrap(supabase.from("cards").select("account_id, card_number, cvc, expires_on, is_frozen").single());

export const setCardFrozen = (accountId, frozen) =>
    unwrap(supabase.from("cards").update({ is_frozen: frozen }).eq("account_id", accountId));

export const getTransactions = () =>
    unwrap(
        supabase
            .from("transactions")
            .select("id, kind, from_account, sender, recipient, amount, note, created_at, mini_account_id, mini_name")
            .order("created_at", { ascending: false })
            // shortcut: filters run on the newest 500; page or filter in the query past that
            .limit(500)
    );

export const lookupAccount = (accountNumber) =>
    unwrap(supabase.rpc("lookup_account", { p_account_number: accountNumber }));

export const addMoney = ({ amount, requestId }) =>
    unwrap(supabase.rpc("add_money", { p_amount: amount, p_request_id: requestId }));

export const getMiniAccounts = () =>
    unwrap(
        supabase
            .from("mini_accounts")
            .select("id, name, description, budget, remaining")
            .order("created_at")
    );

export const createMiniAccount = ({ name, budget, description }) =>
    unwrap(
        supabase.rpc("create_mini_account", { p_name: name, p_budget: budget, p_description: description })
    );

export const updateMiniAccount = (id, { name, budget, description }) =>
    unwrap(
        supabase.rpc("update_mini_account", { p_id: id, p_name: name, p_budget: budget, p_description: description })
    );

export const deleteMiniAccount = (id) => unwrap(supabase.rpc("delete_mini_account", { p_id: id }));

export const makePayment = ({ kind, target, amount = null, note = null, miniId = null, requestId }) =>
    unwrap(
        supabase.rpc("make_payment", {
            p_kind: kind,
            p_target: target,
            p_amount: amount,
            p_note: note,
            p_request_id: requestId,
            p_mini_id: miniId
        })
    );
