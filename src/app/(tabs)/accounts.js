import { router } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import Button from "../../components/Button";
import CustomHeader from "../../components/CustomHeader";
import EmptyState from "../../components/EmptyState";
import LoadState from "../../components/LoadState";
import MiniAccountCard from "../../components/MiniAccountCard";
import { LockNotice } from "../../components/SourceCard";
import { useSource } from "../../hooks/useSource";
import { notify } from "../../lib/dialogs";
import { formatPKR } from "../../lib/money";
import { deleteMiniAccount } from "../../services/bankingService";
import { card, colors, tabular } from "../../theme";

function Total({ label, value }) {
    return (
        <View style={styles.total} accessible>
            <Text style={styles.totalLabel}>{label}</Text>
            <Text style={styles.totalValue}>{value}</Text>
        </View>
    );
}

export default function accounts() {
    const source = useSource();
    const { account, minis, summary, reload } = source;

    const remove = async (id) => {
        try {
            await deleteMiniAccount(id);
        } catch {
            notify("Not Deleted", "Please try again.");
        }
        reload();
    };

    return (
        <View style={styles.background}>
            <CustomHeader />
            <View style={styles.topRow}>
                <Text style={styles.screenName} accessibilityRole="header">Accounts</Text>
                <Button
                    label="Add Account"
                    icon="add"
                    disabled={!account}
                    onPress={() => router.push("/screens/AccountForm")}
                />
            </View>
            <View style={styles.totals}>
                <Total label="Allocated" value={account ? `PKR ${formatPKR(summary.allocated)}` : "—"} />
                <Total label="Unallocated" value={account ? `PKR ${formatPKR(summary.unallocated)}` : "—"} />
            </View>
            <LoadState loading={source.loading} error={source.error} onRetry={() => reload()} />
            {summary.locked ? <LockNotice summary={summary} /> : null}
            <FlatList
                data={minis}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    account ? (
                        <EmptyState
                            icon="wallet-outline"
                            title="No mini accounts yet"
                            hint="Tap Add Account to set money aside for a goal."
                        />
                    ) : null
                }
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <MiniAccountCard
                        accountsList={item}
                        locked={summary.locked}
                        onDelete={() => remove(item.id)}
                        onPress={() =>
                            router.push({
                                pathname: "/screens/miniAccountDetail/[id]",
                                params: { id: item.id }
                            })
                        }
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    background: { flex: 1, backgroundColor: colors.background },
    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 16
    },
    screenName: { fontSize: 26, fontWeight: "bold", color: colors.primary },
    totals: { ...card, marginHorizontal: 16, marginTop: 14, marginBottom: 6, paddingHorizontal: 16, paddingVertical: 4 },
    total: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, minHeight: 44 },
    totalLabel: { fontSize: 14, color: colors.muted },
    totalValue: { ...tabular, fontSize: 20, fontWeight: "bold", color: colors.primary },
    list: { paddingHorizontal: 10, paddingBottom: 20 }
});
