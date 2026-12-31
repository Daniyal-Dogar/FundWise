import { ScrollView, StyleSheet, Text, View } from "react-native";
import CustomHeader from "../../components/CustomHeader";
import IconCard from "../../components/IconCard";
import LoadState from "../../components/LoadState";
import MainBalanceCard from "../../components/MainBalanceCard";
import { useBanking } from "../../context/bankingContext";
import { colors } from "../../theme";

const actions = [
    [["money-bill-wave", "Send Money", "SendMoney"], ["money-bill-trend-up", "Receive Money", "ReceiveMoney"]],
    [["file-lines", "Pay Bills", "PayBills"], ["money-bill-transfer", "Payments", "Payments"]],
    [["credit-card", "Card", "Card"], ["mobile-screen", "Top Up", "TopUp"]]
];

export default function mainAccount() {
    const { account, loading, error, reload } = useBanking();

    return (
        <View style={styles.background}>
            <CustomHeader />
            <ScrollView contentContainerStyle={styles.content}>
                <MainBalanceCard account={account} statementOption={true} />
                <LoadState loading={loading} error={error} onRetry={() => reload()} />

                <Text style={styles.heading} accessibilityRole="header">Quick actions</Text>
                {actions.map((row) => (
                    <View key={row[0][1]} style={styles.row}>
                        {row.map(([icon, tag, route]) => (
                            <IconCard key={tag} name={icon} tag={tag} screen={`/screens/${route}`} />
                        ))}
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    background: { flex: 1, backgroundColor: colors.background },
    content: { paddingBottom: 20 },
    heading: { fontSize: 16, fontWeight: "bold", color: colors.text, marginHorizontal: 16, marginTop: 12, marginBottom: 4 },
    row: { flexDirection: "row", paddingHorizontal: 4 }
});
