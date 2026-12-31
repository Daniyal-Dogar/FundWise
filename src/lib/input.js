// Filters run on every keystroke, so a field can never hold a character it would reject.

// Same rule as registration and make_payment
export const PHONE = /^\+?[0-9]{10,15}$/;

export const digits = (text) => text.replace(/\D/g, "");

// Digits with an optional leading +
export const phone = (text) => (text.startsWith("+") ? "+" : "") + digits(text);

// Digits, one decimal point, two decimal places
export function amount(text) {
    const [whole, ...rest] = text.replace(/[^0-9.]/g, "").split(".");
    if (!rest.length) return whole;
    return `${whole || "0"}.${rest.join("").slice(0, 2)}`;
}

export const personName = (text) => text.replace(/[^a-zA-Z .'-]/g, "");

export const accountName = (text) => text.replace(/[^a-zA-Z0-9 '-]/g, "").replace(/^[^a-zA-Z]+/, "");
