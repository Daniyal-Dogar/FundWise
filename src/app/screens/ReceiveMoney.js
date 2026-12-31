import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    View
} from "react-native";
import Button from "../../components/Button";
import FormField from "../../components/FormField";
import LoadState from "../../components/LoadState";
import MainBalanceCard from "../../components/MainBalanceCard";
import { useBanking } from "../../context/bankingContext";
import { usePayment } from "../../hooks/usePayment";
import { amount as onlyAmount } from "../../lib/input";
import { amountError, formatPKR } from "../../lib/money";
import { card, colors } from "../../theme";

export default function ReceiveMoneyScreen() {
    const { account, loading, error: loadError, reload } = useBanking();
    const { pay, submitting } = usePayment();

    const [amount, setAmount] = useState("");
    const [touched, setTouched] = useState(false);

    // No balance limit: this puts money into the account
    const error = amountError(amount, Infinity, 100);

    const handleAddMoney = () => {
        setTouched(true);
        if (error) return;

        pay(
            { kind: "deposit", amount: Number(amount) },
            () => ({
                title: "Review deposit",
                amount: `PKR ${formatPKR(amount)}`,
                rows: [["To", "Main Account"]],
                confirmLabel: "Add money",
                done: `PKR ${formatPKR(amount)} added to your account.`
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
            <MainBalanceCard account={account} />
            <LoadState loading={loading} error={loadError} onRetry={() => reload()} />

            <View style={styles.formCard}>
                {/* Amount */}
                <FormField
                    label="Amount"
                    placeholder="Enter amount"
                    keyboardType="decimal-pad"
                    value={amount}
                    onChangeText={(value) => setAmount(onlyAmount(value))}
                    onBlur={() => setTouched(true)}
                    error={touched && error && error}
                />
                

                <Button
                    label="Add Money"
                    icon="add-circle-outline"
                    onPress={handleAddMoney}
                    loading={submitting}
                    disabled={!account}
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
