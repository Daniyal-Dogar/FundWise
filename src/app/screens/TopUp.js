
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    View
} from "react-native";
import Button from "../../components/Button";
import FormField from "../../components/FormField";
import SourceCard from "../../components/SourceCard";
import { usePayment } from "../../hooks/usePayment";
import { useSource } from "../../hooks/useSource";
import { amount as onlyAmount, phone, PHONE } from "../../lib/input";
import { amountError, formatPKR } from "../../lib/money";
import { card, colors } from "../../theme";

export default function TopUpScreen() {
    const source = useSource();
    const { pay, submitting } = usePayment();

    const [mobileNumber, setMobileNumber] = useState("");
    const [amount, setAmount] = useState("");

    const [touched, setTouched] = useState({});

    const availableBalance = source.balance;

    // Validation rules
    const validate = (field, value) => {

        switch (field) {

            case "mobileNumber":
                if (!value.trim()) {
                    return "Phone number is required";
                }
                if (!PHONE.test(value)) {
                    return "Enter a valid phone number";
                }
                return "";
            case "amount":
                return amountError(value, availableBalance, 100);
            default:
                return "";
        }
    };

    // Get validation error for each field
    const errors = {
        mobileNumber: validate("mobileNumber", mobileNumber),
        amount: validate("amount", amount),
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
            mobileNumber: true,
            amount: true,
        });

        const hasErrors = Object.values(errors).some(
            error => error !== ""
        );

        if (hasErrors) return;
        pay(
            { kind: "top_up", target: mobileNumber, amount: Number(amount), miniId: source.miniId },
            () => ({
                title: "Review top up",
                amount: `PKR ${formatPKR(amount)}`,
                rows: [["Mobile", mobileNumber], ["From", source.mini?.name ?? "Main Account"]],
                confirmLabel: "Top up now",
                done: `PKR ${formatPKR(amount)} added to ${mobileNumber}.`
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

            {/* Send Money Form */}
            <View style={styles.formCard}>

                {/* Recipient Account */}
                <FormField
                    label="Recipient Mobile Number"
                    placeholder="Enter mobile number"
                    keyboardType="phone-pad"
                    maxLength={16}
                    value={mobileNumber}
                    onChangeText={(value) =>
                        setMobileNumber(phone(value))
                    }
                    onBlur={() => handleBlur("mobileNumber")}
                    error={showError("mobileNumber") && errors.mobileNumber}
                />

            
                {/* Amount */}
                <FormField
                    label="Amount (PKR)"
                    placeholder="Enter amount (e.g. 5000)"
                    keyboardType="decimal-pad"
                    value={amount}
                    onChangeText={(value) => setAmount(onlyAmount(value))}
                    onBlur={() => handleBlur("amount")}
                    error={showError("amount") && errors.amount}
                />

                {/* Send Money Button */}
                <Button
                    label="Top Up"
                    icon="phone-portrait-outline"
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
