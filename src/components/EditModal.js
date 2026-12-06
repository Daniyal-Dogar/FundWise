
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

export default function EditModal({
    visible,
    onClose,
    onEditAccount,
    availableBalance,
}) {

    const [accountName, setAccountName] = useState("");
    const [balance, setBalance] = useState("");
    const [description, setDescription] = useState("");
    const [touched, setTouched] = useState({});

    // Convert available main balance into a number
    const available = availableBalance === undefined
        ? null
        : Number(String(availableBalance).replace(/,/g, ""));

    // Validation
    const validate = (field, value) => {

        switch (field) {

            case "accountName":

                if (!value.trim()) {
                    return "Account name is required.";
                }

                if (value.trim().length < 2 || value.trim().length > 50) {
                    return "Name must be between 2 and 50 characters.";
                }

                if (!/^[a-zA-Z][a-zA-Z0-9\s'-]*$/.test(value.trim())) {
                    return "Name can only contain letters, numbers, spaces, hyphens and apostrophes.";
                }

                return "";

            case "balance":

                if (!value.trim()) {
                    return "Initial balance is required.";
                }

                if (!/^\d+(\.\d{1,2})?$/.test(value)) {
                    return "Enter a valid amount (up to 2 decimal places).";
                }

                const numericBalance = Number(value);

                if (numericBalance <= 0) {
                    return "Balance must be greater than PKR 0.";
                }

                if (
                    available !== null &&
                    (!Number.isFinite(available) ||
                    numericBalance > available)
                ) {
                    return "Insufficient balance in your Main Account.";
                }

                return "";

            case "description":

                if (value.length > 100) {
                    return "Description cannot exceed 100 characters.";
                }

                return "";

            default:
                return "";
        }
    };

    // Errors
    const errors = {
        accountName: validate("accountName", accountName),
        balance: validate("balance", balance),
        description: validate("description", description)
    };

    // Mark field as touched
    const handleBlur = (field) => {
        setTouched(previous => ({
            ...previous,
            [field]: true
        }));
    };

    // Display error
    const showError = (field) => {
        return touched[field] && errors[field];
    };

    // Reset form
    const resetForm = () => {
        setAccountName("");
        setBalance("");
        setDescription("");
        setTouched({});
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    // Submit form
    const handleEditAccount = () => {

        setTouched({
            accountName: true,
            balance: true,
            description: true
        });

        const hasErrors = Object.values(errors).some(
            error => error !== ""
        );

        if (hasErrors) return;

        const newAccount = {
            name: accountName.trim(),
            balance: Number(balance),
            description: description.trim()
        };

        // Pass account data to parent component
        if (onEditAccount) {
            onEditAccount(newAccount);
        }

        Alert.alert(
            "Account Edited",
            `${newAccount.name} has been successfully edited.`
        );

        handleClose();
    };

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={handleClose}
        >

            <KeyboardAvoidingView
                style={styles.overlay}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >

                <Pressable
                    style={StyleSheet.absoluteFill}
                    onPress={handleClose}
                />

                <View style={styles.modal}>

                    {/* Header */}
                    <View style={styles.header}>

                        <View>
                            <Text style={styles.title}>
                                Edit Account
                            </Text>

                            <Text style={styles.subtitle}>
                                Edit the details of your virtual budget account.
                            </Text>
                        </View>

                        <Pressable
                            onPress={handleClose}
                            style={styles.closeButton}
                        >
                            <Ionicons name="close" size={23} color="#333333" />
                        </Pressable>

                    </View>

                    <ScrollView
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >

                        {/* Account Name */}
                        <View style={styles.inputGroup}>

                            <Text style={styles.label}>
                                Account Name *
                            </Text>

                            <TextInput
                                style={[
                                    styles.input,
                                    showError("accountName") && styles.inputError
                                ]}
                                placeholder="e.g. Monthly Savings"
                                placeholderTextColor="#999999"
                                value={accountName}
                                maxLength={51}
                                onChangeText={setAccountName}
                                onBlur={() => handleBlur("accountName")}
                            />

                            {showError("accountName") ? (
                                <Text style={styles.errorText}>
                                    {errors.accountName}
                                </Text>
                            ) : null}

                            <Text style={styles.helperText}>
                                2–50 characters
                            </Text>

                        </View>

                        {/* Initial Balance */}
                        <View style={styles.inputGroup}>

                            <Text style={styles.label}>
                                Initial Balance (PKR) *
                            </Text>

                            <TextInput
                                style={[
                                    styles.input,
                                    showError("balance") && styles.inputError
                                ]}
                                placeholder="Enter initial balance"
                                placeholderTextColor="#999999"
                                keyboardType="decimal-pad"
                                value={balance}
                                onChangeText={setBalance}
                                onBlur={() => handleBlur("balance")}
                            />

                            {showError("balance") ? (
                                <Text style={styles.errorText}>
                                    {errors.balance}
                                </Text>
                            ) : null}

                            <Text style={styles.helperText}>
                                {availableBalance !== undefined
                                    ? `Available Main Account Balance: PKR ${available.toLocaleString("en-PK")}`
                                    : "Enter an amount up to 2 decimal places."
                                }
                            </Text>

                        </View>

                        {/* Description */}
                        <View style={styles.inputGroup}>

                            <Text style={styles.label}>
                                Description (Optional)
                            </Text>

                            <TextInput
                                style={[
                                    styles.input,
                                    styles.descriptionInput,
                                    showError("description") && styles.inputError
                                ]}
                                placeholder="What is this account for?"
                                placeholderTextColor="#999999"
                                multiline={true}
                                maxLength={101}
                                value={description}
                                onChangeText={setDescription}
                                onBlur={() => handleBlur("description")}
                            />

                            {showError("description") ? (
                                <Text style={styles.errorText}>
                                    {errors.description}
                                </Text>
                            ) : null}

                            <Text style={styles.helperText}>
                                {description.length}/100 characters
                            </Text>

                        </View>

                        {/* Buttons */}
                        <View style={styles.buttonRow}>

                            <Pressable
                                style={styles.cancelButton}
                                onPress={handleClose}
                            >
                                <Text style={styles.cancelText}>
                                    Cancel
                                </Text>
                            </Pressable>

                            <Pressable
                                style={styles.addButton}
                                onPress={handleEditAccount}
                            >
                                <Ionicons
                                    name="add"
                                    size={20}
                                    color="#ffffff"
                                />

                                <Text style={styles.addText}>
                                    Edit Account
                                </Text>
                            </Pressable>

                        </View>

                    </ScrollView>

                </View>

            </KeyboardAvoidingView>

        </Modal>
    );
}

const styles = StyleSheet.create({

    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.45)",
        justifyContent: "center",
        alignItems: "center",
        padding: 15,
    },

    modal: {
        width: "100%",
        maxWidth: 450,
        maxHeight: "90%",
        backgroundColor: "#ffffff",
        borderRadius: 18,
        padding: 22,
        elevation: 10,
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 25,
    },

    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#01555b",
    },

    subtitle: {
        fontSize: 13,
        color: "#777777",
        marginTop: 5,
    },

    closeButton: {
        padding: 5,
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

    descriptionInput: {
        height: 85,
        textAlignVertical: "top",
    },

    buttonRow: {
        flexDirection: "row",
        gap: 10,
        marginTop: 5,
        marginBottom: 5,
    },

    cancelButton: {
        flex: 1,
        padding: 14,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#dddddd",
        alignItems: "center",
        justifyContent: "center",
    },

    cancelText: {
        color: "#555555",
        fontWeight: "600",
    },

    addButton: {
        flex: 1.5,
        backgroundColor: "#01555b",
        padding: 14,
        borderRadius: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
    },

    addText: {
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: 14,
    },

});
