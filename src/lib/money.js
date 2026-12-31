export const MAX_AMOUNT = 2000000;

export const formatPKR = (value) => {
    const number = Number(value);
    // Whole amounts stay short; fractions always show both decimals
    return number.toLocaleString("en-PK", {
        minimumFractionDigits: Number.isInteger(number) ? 0 : 2,
        maximumFractionDigits: 2
    });
};

// The database enforces the same rules; this only gives early feedback.
export function amountError(text, balance = Infinity, min = 0) {
    if (!text.trim()) return "Amount is required.";
    if (!/^\d+(\.\d{1,2})?$/.test(text)) return "Enter a valid amount (up to 2 decimal places).";

    const amount = Number(text);
    if (amount <= 0) return "Amount must be greater than PKR 0.";
    if (amount < min) return `Amount must be at least PKR ${min}.`;
    if (amount > MAX_AMOUNT) return "Maximum transfer amount is PKR 2,000,000.";
    if (amount > balance) return "Insufficient available balance.";
    return "";
}

// make_payment in the database computes the bill with the same formula.
export function billAmount(consumerNumber) {
    if (!/^\d{14}$/.test(consumerNumber)) return null;

    let hash = 0;
    for (const digit of consumerNumber) hash = (hash * 31 + Number(digit)) % 19901;
    return hash + 100;
}

// Idempotency key, not a secret, so Math.random is enough
export const newRequestId = () =>
    "xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g, () =>
        Math.floor(Math.random() * 16).toString(16)
    );

// Sums in paisa so decimals add up exactly. Locked: mini accounts hold more than the main balance.
export function summarize(balance, minis) {
    const paisa = (value) => Math.round(Number(value) * 100);
    const allocated = minis.reduce((sum, mini) => sum + paisa(mini.remaining), 0);
    const unallocated = paisa(balance) - allocated;
    return { allocated: allocated / 100, unallocated: unallocated / 100, locked: unallocated < 0 };
}

// Same rules as create/update_mini_account in the database
export function budgetError(text, unallocated, mini) {
    if (!text.trim()) return "Budget is required.";
    if (!/^\d+(\.\d{1,2})?$/.test(text) || Number(text) <= 0) return "Enter a budget greater than PKR 0.";

    const reserved = mini ? Number(mini.remaining) : 0;
    const spent = mini ? Math.round((mini.budget - mini.remaining) * 100) / 100 : 0;
    const next = Math.round((Number(text) - spent) * 100) / 100;

    if (next < 0) return `You have already spent PKR ${formatPKR(spent)}.`;
    if (next > reserved && next > Math.round((unallocated + reserved) * 100) / 100) {
        return "Budget is more than your unallocated balance.";
    }
    return "";
}

// Mini accounts as they will look once the saves in flight have finished
export function withPending(minis, pending) {
    return pending.reduce((list, { key, id, savedId, values }) => {
        const { name, budget, description } = values;
        if (!id) {
            // the server row has arrived, so the placeholder is no longer needed
            if (list.some((mini) => mini.id === savedId)) return list;
            return [...list, { id: key, name, budget, description, remaining: budget, saving: true }];
        }
        return list.map((mini) => {
            if (mini.id !== id) return mini;
            const spent = mini.budget - mini.remaining;
            return { ...mini, name, budget, description, remaining: Math.round((budget - spent) * 100) / 100, saving: true };
        });
    }, minis);
}

// source: "all", "main" or a mini account id. direction: "all", "in" or "out".
export const filterTransactions = (list, { source, direction }, accountId) =>
    list.filter((item) => {
        const outgoing = item.from_account === accountId;
        if (direction !== "all" && outgoing !== (direction === "out")) return false;
        if (source === "all") return true;
        // mini_name stays when a mini account is deleted, so its spending never counts as main
        return source === "main" ? !item.mini_name : item.mini_account_id === source;
    });
