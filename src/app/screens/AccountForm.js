import { router, Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Button from "../../components/Button";
import FormField from "../../components/FormField";
import { useBanking } from "../../context/bankingContext";
import { amount as onlyAmount, accountName as onlyName } from "../../lib/input";
import { budgetError, formatPKR, summarize } from "../../lib/money";
import { card, colors } from "../../theme";

// Creates a mini account, or edits the one named by the `id` route param
export default function AccountForm() {
    const { id } = useLocalSearchParams();
    const { account: main, minis, saveMini } = useBanking();
    const account = minis.find((mini) => mini.id === id);
    const { unallocated } = summarize(main?.balance ?? 0, minis);

    const [accountName, setAccountName] = useState(account?.name ?? "");
    const [balance, setBalance] = useState(account ? String(account.budget) : "");
    const [description, setDescription] = useState(account?.description ?? "");
    const [touched, setTouched] = useState({});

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
                return budgetError(value, unallocated, account);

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

    const handleSubmit = () => {
        setTouched({ accountName: true, balance: true, description: true });
        if (Object.values(errors).some((error) => error !== "")) return;

        // Not awaited: the provider shows the account at once and saves it behind
        saveMini(
            { name: accountName.trim(), budget: Number(balance), description: description.trim() },
            account?.id
        );
        router.back();
    };

    return (
        <ScrollView
            style={styles.background}
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
        >
            <Stack.Screen options={{ headerTitle: account ? "Edit Account" : "Create Account" }} />

            <View style={styles.card}>
                {/* Account Name */}
                <FormField
                    label="Account Name"
                    placeholder="e.g. Monthly Savings"
                    value={accountName}
                    maxLength={51}
                    onChangeText={(value) => setAccountName(onlyName(value))}
                    onBlur={() => handleBlur("accountName")}
                    error={showError("accountName") && errors.accountName}
                />

                {/* Initial Balance */}
                <FormField
                    label="Budget (PKR)"
                    placeholder="Enter budget"
                    keyboardType="decimal-pad"
                    value={balance}
                    onChangeText={(value) => setBalance(onlyAmount(value))}
                    onBlur={() => handleBlur("balance")}
                    error={showError("balance") && errors.balance}
                    helper={<>Unallocated Balance: PKR {formatPKR(unallocated)}</>}
                />

                {/* Description */}
                <FormField
                    label="Description (Optional)"
                    placeholder="What is this account for?"
                    multiline={true}
                    maxLength={101}
                    value={description}
                    onChangeText={setDescription}
                    onBlur={() => handleBlur("description")}
                    error={showError("description") && errors.description}
                />

                <Button
                    label={account ? "Save Changes" : "Create Account"}
                    icon={account ? "checkmark" : "add"}
                    onPress={handleSubmit}
                    disabled={!main}
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    background: { flex: 1, backgroundColor: colors.background },
    container: { padding: 15, paddingBottom: 30 },
    card: { ...card, padding: 18 }
});
