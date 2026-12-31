// App-wide dialogs. <DialogHost /> in the root layout draws them.
const waiting = [];
let show = (dialog) => waiting.push(dialog);

export function connectDialogs(listener) {
    show = listener;
    waiting.splice(0).forEach(listener);
    return () => {
        show = (dialog) => waiting.push(dialog);
    };
}

export const notify = (title, message, onOk) => show({ title, message, onClose: () => onOk?.() });

// Resolves true or false. Options: title, message, amount, rows ([label, value]), confirmLabel, danger.
export const confirm = (options) =>
    new Promise((resolve) => {
        const dialog = typeof options === "string" ? { message: options } : options;
        show({ title: "Confirm", ...dialog, cancelable: true, onClose: resolve });
    });
