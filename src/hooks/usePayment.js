import { router } from "expo-router";
import { useRef, useState } from "react";
import { useBanking } from "../context/bankingContext";
import { confirm, notify } from "../lib/dialogs";
import { newRequestId } from "../lib/money";
import { addMoney, makePayment } from "../services/bankingService";

// Confirm, then pay. One request id per distinct payment, so a retry cannot charge twice.
export function usePayment() {
    const { reload } = useBanking();
    const [submitting, setSubmitting] = useState(false);
    const busy = useRef(false);
    const request = useRef({});

    const pay = async (payment, describe) => {
        if (busy.current) return;
        busy.current = true;
        setSubmitting(true);

        try {
            const review = await describe();
            if (!review || !(await confirm(review))) return;

            const signature = JSON.stringify(payment);
            if (request.current.signature !== signature) {
                request.current = { signature, id: newRequestId() };
            }

            const send = payment.kind === "deposit" ? addMoney : makePayment;
            await send({ ...payment, requestId: request.current.id });
            request.current = {};
            reload();
            notify(
                payment.kind === "deposit" ? "Money Added" : "Payment Successful",
                review.done,
                () => router.back()
            );
        } catch (error) {
            // P0001 = a message written for the user by the database function
            notify(
                "Transaction Failed",
                error.code === "P0001" ? error.message : "Something went wrong. Please try again."
            );
        } finally {
            busy.current = false;
            setSubmitting(false);
        }
    };

    return { pay, submitting };
}
