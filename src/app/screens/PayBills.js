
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

    const [consumerNumber, setConsumerNumber] = useState("");
    const [touched, setTouched] = useState(false);

    // Generate a fixed bill amount from the consumer number
    const generateBillAmount = (number) => {

        if (!/^\d{14}$/.test(number)) {
            return null;
        }

        let hash = 0;

        for (let i = 0; i < number.length; i++) {
            hash = (hash * 31 + Number(number[i])) % 19901;
        }

        return hash + 100;
    };

    // Automatically generated bill amount
    const billAmount = generateBillAmount(consumerNumber);

    // Convert available balance into a number
    const availableBalance =
        Number(String(balance).replace(/,/g, "")) || 0;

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
            Alert.alert(
                "Insufficient Balance",
                "Your available balance is less than the bill amount."
            );
            return;
        }

        Alert.alert(
            "Bill Payment Successful",
            `Consumer Number: ${consumerNumber}\nBill Amount: PKR ${billAmount.toLocaleString("en-PK")}`,
            [
                {
                    text: "OK",
                    onPress: () => router.back()
                }
            ]
        );

        // Actual bill payment will be implemented later.
    };

    return (
        <ScrollView
            style={styles.background}
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
        >

            {/* Available Balance */}
            <BalanceCard
                type={accountName}
                name="Daniyal"
                balance={balance}
                accNumber={123456789}
                statementOption={false}
            />

            {/* Bill Payment Form */}
            <View style={styles.formCard}>

                <Text style={styles.formTitle}>
                    Pay Your Bill
                </Text>

                <Text style={styles.formSubtitle}>
                    Enter your 14-digit consumer number to retrieve your bill.
                </Text>

                {/* Consumer Number */}
                <View style={styles.inputGroup}>

                    <Text style={styles.label}>
                        Consumer Number *
                    </Text>

                    <TextInput
                        style={[
                            styles.input,
                            touched && consumerError && styles.inputError
                        ]}
                        placeholder="Enter 14-digit consumer number"
                        placeholderTextColor="#999999"
                        keyboardType="number-pad"
                        maxLength={14}
                        value={consumerNumber}
                        onChangeText={(value) =>
                            setConsumerNumber(value.replace(/[^0-9]/g, ""))
                        }
                        onBlur={handleBlur}
                    />

                    {touched && consumerError ? (
                        <Text style={styles.errorText}>
                            {consumerError}
                        </Text>
                    ) : null}

                </View>

                {/* Generated Bill Amount */}
                {billAmount !== null && (
                    <View style={styles.billCard}>

                        <Text style={styles.billLabel}>
                            Generated Bill Amount
                        </Text>

                        <Text style={styles.billAmount}>
                            PKR {billAmount.toLocaleString("en-PK")}
                        </Text>

                        <Text style={styles.helperText}>
                            This amount is automatically generated using your consumer number.
                        </Text>

                    </View>
                )}

                {/* Send Button */}
                <Pressable
                    style={styles.sendButton}
                    onPress={handleSendMoney}
                >
                    <Ionicons
                        name="send"
                        size={18}
                        color="#ffffff"
                    />

                    <Text style={styles.sendButtonText}>
                        Pay Bill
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

    billCard: {
        backgroundColor: "#e8f3f3",
        padding: 18,
        borderRadius: 10,
        marginBottom: 20,
    },

    billLabel: {
        color: "#555555",
        fontSize: 14,
    },

    billAmount: {
        color: "#01555b",
        fontSize: 26,
        fontWeight: "bold",
        marginTop: 8,
    },

    helperText: {
        color: "#777777",
        fontSize: 11,
        marginTop: 8,
    },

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
