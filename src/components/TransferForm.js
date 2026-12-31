
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    View
} from "react-native";
import { usePayment } from "../hooks/usePayment";
import { useSource } from "../hooks/useSource";
import { notify } from "../lib/dialogs";
import { digits, amount as onlyAmount } from "../lib/input";
import { amountError, formatPKR } from "../lib/money";
import { lookupAccount } from "../services/bankingService";
import { card, colors } from "../theme";
import Button from "./Button";
import FormField from "./FormField";
import SourceCard from "./SourceCard";

export default function TransferForm({ kind, buttonLabel }) {
    const source = useSource();
    const { pay, submitting } = usePayment();

    const [recipientAccount, setRecipientAccount] = useState("");
    const [amount, setAmount] = useState("");
    const [note, setNote] = useState("");

    const [touched, setTouched] = useState({});

    const availableBalance = source.balance;

    // Validation rules
    const validate = (field, value) => {

        switch (field) {

            case "recipientAccount":
                if (!value.trim()) {
                    return "Recipient account number is required.";
                }
                if (!/^\d{13}$/.test(value)) {
                    return "Account number must be exactly 13 digits.";
                }
                return "";

            case "amount":
                return amountError(value, availableBalance);

            case "note":
                if (value.length > 100) {
                    return "Note cannot exceed 100 characters.";
                }
                return "";

            default:
                return "";
        }
    };

    // Get validation error for each field
    const errors = {
        recipientAccount: validate("recipientAccount", recipientAccount),
        amount: validate("amount", amount),
        note: validate("note", note)
    };

    // Mark field as touched when it loses focus
    const handleBlur = (field) => {
        setTouched(previous => ({
            ...previous,
            [field]: true
        }));
    };

    // Display error only after blur or submit
    const showError = (field) => {
        return touched[field] && errors[field];
    };

    // Submit button
    const handleSendMoney = () => {

        setTouched({
            recipientAccount: true,
            amount: true,
            note: true
        });

        const hasErrors = Object.values(errors).some(
            error => error !== ""
        );

        if (hasErrors) return;
        pay(
            { kind, target: recipientAccount, amount: Number(amount), note, miniId: source.miniId },
            async () => {
                // Show the real account holder before any money moves
                const holder = await lookupAccount(recipientAccount);
                if (!holder) {
                    notify("Account Not Found", "No FundWise account has this number.");
                    return null;
                }
                return {
                    title: "Review transfer",
                    amount: `PKR ${formatPKR(amount)}`,
                    rows: [
                        ["To", holder],
                        ["From", source.mini?.name ?? "Main Account"],
                        ...(note.trim() ? [["Note", note.trim()]] : [])
                    ],
                    confirmLabel: `Send PKR ${formatPKR(amount)}`,
                    done: `PKR ${formatPKR(amount)} sent to ${holder}.`
                };
            }
        );
    };

    return (
        <ScrollView
            style={styles.background}
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
        >

            {/* Available Balance */}
            <SourceCard source={source} />

            {/* Send Money Form */}
            <View style={styles.formCard}>

                {/* Recipient Account */}
                <FormField
                    label="Recipient Account Number"
                    placeholder="Enter 13-digit account number"
                    keyboardType="number-pad"
                    maxLength={13}
                    value={recipientAccount}
                    onChangeText={(value) =>
                        setRecipientAccount(digits(value))
                    }
                    onBlur={() => handleBlur("recipientAccount")}
                    error={showError("recipientAccount") && errors.recipientAccount}
                />

                {/* Amount */}
                <FormField
                    label="Amount"
                    placeholder="Enter amount"
                    keyboardType="decimal-pad"
                    value={amount}
                    onChangeText={(value) => setAmount(onlyAmount(value))}
                    onBlur={() => handleBlur("amount")}
                    error={showError("amount") && errors.amount}
                />

                {/* Note */}
                <FormField
                    label="Transaction Note"
                    placeholder="Enter a transaction description"
                    multiline={true}
                    maxLength={101}
                    value={note}
                    onChangeText={setNote}
                    onBlur={() => handleBlur("note")}
                    error={showError("note") && errors.note}
                />

                {/* Send Money Button */}
                <Button
                    label={buttonLabel}
                    icon="send"
                    onPress={handleSendMoney}
                    loading={submitting}
                    disabled={!source.ready}
                />

            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    background: {
        flex: 1,
        backgroundColor: colors.background,
    },

    container: { paddingBottom: 30 },

    formCard: { ...card, margin: 10, padding: 18 },

});
