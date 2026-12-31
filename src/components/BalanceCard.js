import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import StatementCard from "./StatementCard";
import { colors, radius, shadow, tabular } from "../theme";

export default function BalanceCard({ type, name, balance, accNumber, statementOption, miniId, large }) {
    const [isHidden, setIsHidden] = useState(true);
    const amount = isHidden ? "PKR ••••" : `PKR ${balance}`;

    return (
        <View style={[styles.view, large && styles.largeView]}>
            <Text style={styles.type}>{type}</Text>
            {name ? <Text style={[styles.name, large && styles.largeName]}>{name}</Text> : null}

            <View style={styles.balanceRow}>
                <Text
                    style={[styles.balance, large && styles.largeBalance]}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    accessibilityLabel={isHidden ? "Balance hidden" : `Balance ${amount}`}
                >
                    {amount}
                </Text>

                <Pressable
                    style={styles.eye}
                    onPress={() => setIsHidden(!isHidden)}
                    accessibilityRole="button"
                    accessibilityLabel={isHidden ? "Show balance" : "Hide balance"}
                >
                    <Ionicons name={isHidden ? "eye-off" : "eye"} size={24} color={colors.onPrimary} />
                </Pressable>
            </View>

            {accNumber ? (
                <Text style={styles.accNumber} selectable={!isHidden}>
                    {isHidden ? `•••• ${accNumber.toString().slice(-4)}` : accNumber}
                </Text>
            ) : null}

            {statementOption && <StatementCard miniId={miniId} />}
        </View>
    );
}

const styles = StyleSheet.create({
    view: {
        ...shadow,
        margin: 10,
        padding: 18,
        backgroundColor: colors.primary,
        borderRadius: radius.lg
    },
    largeView: { padding: 22 },
    type: { fontSize: 14, color: colors.onPrimarySoft },
    name: { fontSize: 18, fontWeight: "600", color: colors.onPrimary, marginTop: 4 },
    largeName: { fontSize: 24, marginTop: 8 },
    balanceRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
    balance: { ...tabular, flexShrink: 1, fontSize: 30, fontWeight: "bold", color: colors.onPrimary },
    largeBalance: { fontSize: 42, marginVertical: 10 },
    eye: { width: 44, height: 44, alignItems: "center", justifyContent: "center", marginLeft: 6 },
    accNumber: { ...tabular, fontSize: 16, letterSpacing: 1, color: colors.onPrimarySoft, marginTop: 4 }
});
