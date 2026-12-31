import { Stack } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import LoadState from "../components/LoadState";
import SourceCard from "../components/SourceCard";
import { useSource } from "../hooks/useSource";
import { filterTransactions, formatPKR } from "../lib/money";
import { card, colors, tabular } from "../theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import EmptyState from "../components/EmptyState";

const titles = {
    transfer: "Transfer",
    payment: "Payment",
    top_up: "Mobile Top Up",
    bill: "Bill Payment",
    deposit: "Deposit"
};

function Filters({ options, selected, onSelect }) {
    // A horizontal ScrollView shrinks when the list below is long; the View around it does not
    return (
        <View style={styles.filterRow}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {options.map(([value, label]) => (
                    <Pressable
                        key={value}
                        onPress={() => onSelect(value)}
                        style={[styles.chip, selected === value && styles.chipOn]}
                        accessibilityRole="button"
                        accessibilityState={{ selected: selected === value }}
                    >
                        <Text style={selected === value ? styles.chipTextOn : styles.chipText}>{label}</Text>
                    </Pressable>
                ))}
            </ScrollView>
        </View>
    );
}

export default function Statement() {
    // With a mini param this is that mini account's own statement
    const source = useSource();
    const [chosen, setChosen] = useState("all");
    const [direction, setDirection] = useState("all");

    const { transactions, loading, error } = source;
    const rows = filterTransactions(
        transactions,
        { source: source.miniId ?? chosen, direction },
        source.account?.id
    );

    const renderItem = ({ item }) => {
        const outgoing = item.from_account === source.account?.id;

        return (
            <View style={styles.row} accessible>
                <View style={styles.icon}>
                    <Ionicons
                        name={outgoing ? "arrow-up" : "arrow-down"}
                        size={18}
                        color={outgoing ? colors.danger : colors.success}
                    />
                </View>
                <View style={styles.info}>
                    <Text style={styles.title}>
                        {titles[item.kind]} {outgoing ? "to " + item.recipient : "from " + item.sender}
                    </Text>
                    {item.mini_name ? <Text style={styles.mini}>{item.mini_name}</Text> : null}
                    {item.note ? <Text style={styles.detail}>{item.note}</Text> : null}
                    <Text style={styles.detail}>{new Date(item.created_at).toLocaleString("en-PK")}</Text>
                </View>
                <Text style={[styles.amount, outgoing ? styles.out : styles.in]}>
                    {outgoing ? "-" : "+"} PKR {formatPKR(item.amount)}
                </Text>
            </View>
        );
    };

    return (
        <View style={styles.background}>
            <Stack.Screen options={{ headerTitle: source.miniId ? "Mini Account Statement" : "Account Statement" }} />
            <SourceCard source={source} />

            {!loading && !error && (
                <>
                    {!source.miniId && (
                        <>
                            <Filters
                                options={[["all", "All"], ["main", "Main"], ...source.minis.map((m) => [m.id, m.name])]}
                                selected={chosen}
                                onSelect={setChosen}
                            />
                            <Filters
                                options={[["all", "In & Out"], ["in", "Money In"], ["out", "Money Out"]]}
                                selected={direction}
                                onSelect={setDirection}
                            />
                        </>
                    )}
                    <FlatList
                        style={styles.transactions}
                        data={rows}
                        keyExtractor={(item) => String(item.id)}
                        renderItem={renderItem}
                        ListEmptyComponent={
                            <EmptyState
                                icon="receipt-outline"
                                title="No transactions to display"
                                hint={
                                    transactions.length
                                        ? "Nothing matches these filters."
                                        : "Money you add, send or pay will appear here."
                                }
                            />
                        }
                        contentContainerStyle={styles.list}
                    />
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    background: { flex: 1, backgroundColor: colors.background },
    filterRow: { paddingHorizontal: 10, marginBottom: 8 },
    chip: {
        minHeight: 44,
        justifyContent: "center",
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.divider,
        borderRadius: 22,
        paddingHorizontal: 16,
        marginRight: 8
    },
    chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    chipText: { color: colors.primary, fontWeight: "600" },
    chipTextOn: { color: colors.onPrimary, fontWeight: "600" },
    // the list takes the space that is left and scrolls inside it
    transactions: { flex: 1 },
    list: { paddingBottom: 20 },
    row: { ...card, flexDirection: "row", alignItems: "center", padding: 14, marginHorizontal: 10, marginBottom: 8, gap: 12 },
    icon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.primaryTint,
        alignItems: "center",
        justifyContent: "center"
    },
    info: { flex: 1 },
    title: { fontSize: 14, color: colors.text, fontWeight: "600" },
    mini: { color: colors.primary, fontSize: 12, fontWeight: "600", marginTop: 3 },
    detail: { color: colors.muted, fontSize: 12, marginTop: 3 },
    amount: { ...tabular, fontSize: 15, fontWeight: "bold" },
    in: { color: colors.success },
    out: { color: colors.danger }
});
