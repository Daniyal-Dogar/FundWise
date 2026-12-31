
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";
import { notify } from "../../lib/dialogs";
import { billAmount as billFor, formatPKR } from "../../lib/money";

import Button from "../../components/Button";
import FormField from "../../components/FormField";
import SourceCard from "../../components/SourceCard";
import { usePayment } from "../../hooks/usePayment";
import { useSource } from "../../hooks/useSource";
import { digits } from "../../lib/input";
import { card, colors, tabular } from "../../theme";

export default function PayBillsScreen() {
    const source = useSource();
    const { pay, submitting } = usePayment();

    const [consumerNumber, setConsumerNumber] = useState("");
    const [touched, setTouched] = useState(false);

    const billAmount = billFor(consumerNumber);

    const availableBalance = source.balance;

    // Consumer number validation
    const validateConsumerNumber = () => {

        if (!consumerNumber.trim()) {
            return "Consumer number is required.";
        }

        if (!/^\d{14}$/.test(consumerNumber)) {
            return "Consumer number must be exactly 14 digits.";
        }

        return "";
    };

    const consumerError = validateConsumerNumber();

    // Mark field as touched when it loses focus
    const handleBlur = () => {
        setTouched(true);
    };

    // Submit button
    const handleSendMoney = () => {

        setTouched(true);

        if (consumerError) {
            return;
        }

        if (billAmount > availableBalance) {
            notify("Insufficient Balance", "Your available balance is less than the bill amount.");
            return;
        }

        pay(
            { kind: "bill", target: consumerNumber, miniId: source.miniId },
            () => ({
                title: "Review bill payment",
                amount: `PKR ${formatPKR(billAmount)}`,
                rows: [["Consumer", consumerNumber], ["From", source.mini?.name ?? "Main Account"]],
                confirmLabel: "Pay bill",
                done: `PKR ${formatPKR(billAmount)} bill paid for consumer ${consumerNumber}.`
            })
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

            {/* Bill Payment Form */}
            <View style={styles.formCard}>

                <Text style={styles.formTitle}>
                    Pay Your Bill
                </Text>

                <Text style={styles.formSubtitle}>
                    Enter your 14-digit consumer number to retrieve your bill.
                </Text>

                {/* Consumer Number */}
                <FormField
                    label="Consumer Number"
                    placeholder="Enter 14-digit consumer number"
                    keyboardType="number-pad"
                    maxLength={14}
                    value={consumerNumber}
                    onChangeText={(value) =>
                        setConsumerNumber(digits(value))
                    }
                    onBlur={handleBlur}
                    error={touched && consumerError && consumerError}
                />

                {/* Bill Amount */}
                {billAmount !== null && (
                    <View style={styles.billCard}>

                        <Text style={styles.billLabel}>
                            Bill Amount
                        </Text>

                        <Text style={styles.billAmount}>
                            PKR {formatPKR(billAmount)}
                        </Text>
                    </View>
                )}

                {/* Send Button */}
                <Button
                    label="Pay Bill"
                    icon="receipt-outline"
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

    formTitle: {
        fontSize: 21,
        fontWeight: "bold",
        color: colors.primary,
    },

    formSubtitle: {
        fontSize: 13,
        color: colors.muted,
        marginTop: 5,
        marginBottom: 22,
    },

    billCard: { backgroundColor: colors.primaryTint, padding: 18, borderRadius: 10, marginBottom: 20, alignItems: "center" },

    billLabel: {
        color: colors.muted,
        fontSize: 14,
    },

    billAmount: { ...tabular, color: colors.primary, fontSize: 30, fontWeight: "bold", marginTop: 8 },

});
