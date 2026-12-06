
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";
import BalanceCard from "../../components/BalanceCard";

export default function SendMoneyScreen({
    accountName = "Main Account",
    balance = 100000
}) {

    const [mobileNumber, setMobileNumber] = useState("");
    const [amount, setAmount] = useState("");

    const [touched, setTouched] = useState({});

    // Convert balance into a number
    const availableBalance = Number(
        String(balance).replace(/,/g, "")
    ) || 0;

    // Validation rules
    const validate = (field, value) => {

        switch (field) {

            case "mobileNumber":
                if (!value.trim()) {
                    return "Mobile number is required.";
                }
                if (!/^\d{11}$/.test(value)) {
                    return "Mobile number must be exactly 11 digits.";
                }
                return "";
            case "amount":
                if (!value.trim()) {
                    return "Amount is required.";
                }
                const numericAmount = Number(value);
                if (numericAmount < 100) {
                    return "Amount must be atleast PKR 100";
                }

                if (numericAmount > 2000000) {
                    return "Maximum transfer amount is PKR 2,000,000.";
                }

                if (numericAmount > availableBalance) {
                    return "Insufficient available balance.";
                }
                return "";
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
        Alert.alert(
            "Validation Successful",
            `PKR ${Number(amount).toLocaleString("en-PK")} is ready to be sent.`
        );
        router.back();

        // Actual money transfer will be implemented later.
    };

    return (
        <ScrollView
            style={styles.background}
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
        >

            {/* Available Balance */}
            <BalanceCard type={accountName} name={"Daniyal"} balance={balance} accNumber={123456789} statementOption={false}></BalanceCard>

            {/* Send Money Form */}
            <View style={styles.formCard}>

                {/* Recipient Account */}
                <View style={styles.inputGroup}>

                    <Text style={styles.label}>
                        Recipient Mobile Number *
                    </Text>

                    <TextInput
                        style={[
                            styles.input,
                            showError("mobileNumber") && styles.inputError
                        ]}
                        placeholder="Enter 11-digit mobile number"
                        placeholderTextColor="#999999"
                        keyboardType="number-pad"
                        maxLength={11}
                        value={mobileNumber}
                        onChangeText={(value) =>
                            setMobileNumber(value.replace(/[^0-9]/g, ""))
                        }
                        onBlur={() => handleBlur("mobileNumber")}
                    />

                    {showError("mobileNumber") ? (
                        <Text style={styles.errorText}>
                            {errors.mobileNumber}
                        </Text>
                    ) : null}

                </View>

            
                {/* Amount */}
                <View style={styles.inputGroup}>

                    <Text style={styles.label}>
                        Amount (PKR) *
                    </Text>

                    <TextInput
                        style={[
                            styles.input,
                            showError("amount") && styles.inputError
                        ]}
                        placeholder="Enter amount (e.g. 5000)"
                        placeholderTextColor="#999999"
                        keyboardType="numeric-pad"
                        value={amount}
                        onChangeText={setAmount}
                        onBlur={() => handleBlur("amount")}
                    />

                    {showError("amount") ? (
                        <Text style={styles.errorText}>
                            {errors.amount}
                        </Text>
                    ) : null}

                    <Text style={styles.helperText}>
                        Minimum: PKR 100 | Maximum: PKR 2,000,000
                    </Text>

                </View>

                {/* Send Money Button */}
                <Pressable
                    style={styles.sendButton}
                    onPress={handleSendMoney}
                >
                    <Ionicons name="send" size={18} color="#ffffff" />

                    <Text style={styles.sendButtonText}>
                        Send Money
                    </Text>
                </Pressable>

            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    background: {
        flex: 1,
        backgroundColor: "#f7f7f7",
    },

    container: {
        padding: 15,
        paddingBottom: 30,
    },

    // Balance Card
    balanceCard: {
        backgroundColor: "#01555b",
        padding: 22,
        borderRadius: 15,
        marginBottom: 20,
        elevation: 4,
    },

    balanceHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },

    balanceLabel: {
        color: "#ffffff",
        fontSize: 15,
    },

    balanceAmount: {
        color: "#ffffff",
        fontSize: 27,
        fontWeight: "bold",
        marginTop: 15,
    },

    accountName: {
        color: "#d0e8e7",
        fontSize: 13,
        marginTop: 8,
    },

    // Form Card
    formCard: {
        backgroundColor: "#ffffff",
        padding: 20,
        borderRadius: 15,
        elevation: 3,
    },

    formTitle: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#01555b",
    },

    formSubtitle: {
        fontSize: 13,
        color: "#777777",
        marginTop: 5,
        marginBottom: 22,
    },

    inputGroup: {
        marginBottom: 20,
    },

    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#333333",
        marginBottom: 9,
    },

    input: {
        borderWidth: 1,
        borderColor: "#dddddd",
        borderRadius: 10,
        paddingHorizontal: 13,
        paddingVertical: 13,
        fontSize: 14,
        color: "#333333",
        backgroundColor: "#ffffff",
    },

    inputError: {
        borderColor: "#dc3545",
    },

    errorText: {
        color: "#dc3545",
        fontSize: 12,
        marginTop: 6,
    },

    helperText: {
        color: "#888888",
        fontSize: 11,
        marginTop: 6,
    },

    noteInput: {
        height: 90,
        textAlignVertical: "top",
    },

    // Send Button
    sendButton: {
        backgroundColor: "#01555b",
        padding: 15,
        borderRadius: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        marginTop: 5,
    },

    sendButtonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "bold",
    },

});
