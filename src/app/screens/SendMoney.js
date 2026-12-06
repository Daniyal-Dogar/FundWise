
import Ionicons from "@expo/vector-icons/Ionicons";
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

    const [recipientAccount, setRecipientAccount] = useState("");
    const [recipientName, setRecipientName] = useState("");
    const [amount, setAmount] = useState("");
    const [note, setNote] = useState("");

    const [touched, setTouched] = useState({});

    // Convert balance into a number
    const availableBalance = Number(
        String(balance).replace(/,/g, "")
    ) || 0;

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

            case "recipientName":
                if (value.trim() === "") return "";

                if (value.trim().length < 2 || value.trim().length > 50) {
                    return "Name must be between 2 and 50 characters.";
                }

                if (!/^[a-zA-Z][a-zA-Z\s'-]*$/.test(value.trim())) {
                    return "Name can only contain letters, spaces, hyphens and apostrophes.";
                }

                return "";

            case "amount":
                if (!value.trim()) {
                    return "Amount is required.";
                }

                if (!/^\d+(\.\d{1,2})?$/.test(value)) {
                    return "Enter a valid amount (up to 2 decimal places).";
                }

                const numericAmount = Number(value);

                if (numericAmount <= 0) {
                    return "Amount must be greater than PKR 0.";
                }

                if (numericAmount > 2000000) {
                    return "Maximum transfer amount is PKR 2,000,000.";
                }

                if (numericAmount > availableBalance) {
                    return "Insufficient available balance.";
                }

                return "";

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
        recipientName: validate("recipientName", recipientName),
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
            recipientName: true,
            amount: true,
            note: true
        });

        const hasErrors = Object.values(errors).some(
            error => error !== ""
        );

        if (hasErrors) return;
        console.log("Alert");
        Alert.alert(
            "Validation Successful",
            `PKR ${Number(amount).toLocaleString("en-PK")} is ready to be sent.`
        );
                console.log("Alert");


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
                        Recipient Account Number *
                    </Text>

                    <TextInput
                        style={[
                            styles.input,
                            showError("recipientAccount") && styles.inputError
                        ]}
                        placeholder="Enter 13-digit account number"
                        placeholderTextColor="#999999"
                        keyboardType="number-pad"
                        maxLength={13}
                        value={recipientAccount}
                        onChangeText={(value) =>
                            setRecipientAccount(value.replace(/[^0-9]/g, ""))
                        }
                        onBlur={() => handleBlur("recipientAccount")}
                    />

                    {showError("recipientAccount") ? (
                        <Text style={styles.errorText}>
                            {errors.recipientAccount}
                        </Text>
                    ) : null}

                </View>

                {/* Recipient Name */}
                <View style={styles.inputGroup}>

                    <Text style={styles.label}>
                        Recipient Name (Optional)
                    </Text>

                    <TextInput
                        style={[
                            styles.input,
                            showError("recipientName") && styles.inputError
                        ]}
                        placeholder="Enter recipient name"
                        placeholderTextColor="#999999"
                        keyboardType="default"
                        value={recipientName}
                        onChangeText={setRecipientName}
                        onBlur={() => handleBlur("recipientName")}
                    />

                    {showError("recipientName") ? (
                        <Text style={styles.errorText}>
                            {errors.recipientName}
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
                        keyboardType="decimal-pad"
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
                        Minimum: PKR 0.01 | Maximum: PKR 2,000,000
                    </Text>

                </View>

                {/* Note */}
                <View style={styles.inputGroup}>

                    <Text style={styles.label}>
                        Transaction Note (Optional)
                    </Text>

                    <TextInput
                        style={[
                            styles.input,
                            styles.noteInput,
                            showError("note") && styles.inputError
                        ]}
                        placeholder="Enter a transaction description"
                        placeholderTextColor="#999999"
                        multiline={true}
                        maxLength={101}
                        value={note}
                        onChangeText={setNote}
                        onBlur={() => handleBlur("note")}
                    />

                    {showError("note") ? (
                        <Text style={styles.errorText}>
                            {errors.note}
                        </Text>
                    ) : null}

                    <Text style={styles.helperText}>
                        {note.length}/100 characters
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
