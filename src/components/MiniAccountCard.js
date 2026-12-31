import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { confirm } from "../lib/dialogs";
import { formatPKR } from "../lib/money";
import { card, colors, radius, shadow, tabular } from "../theme";
import Button from "./Button";

export default function MiniAccountCard({ accountsList, onPress, locked, onDelete }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const remaining = Number(accountsList.remaining) || 0;
    const total = Number(accountsList.budget) || 0;
    const spent = Math.max(0, total - remaining);
    const progress = total > 0 ? Math.min(100, (spent / total) * 100) : 0;

    const askDelete = async () => {
        setMenuOpen(false);
        const ok = await confirm({
            title: "Delete account",
            message: `Delete "${accountsList.name}"? This cannot be undone.`,
            confirmLabel: "Delete",
            danger: true
        });
        if (ok) onDelete();
    };

    const edit = () => {
        setMenuOpen(false);
        router.push({ pathname: "/screens/AccountForm", params: { id: accountsList.id } });
    };

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.name} numberOfLines={2}>{accountsList.name}</Text>
                <Pressable
                    style={styles.menuButton}
                    disabled={accountsList.saving}
                    onPress={() => setMenuOpen(!menuOpen)}
                    accessibilityRole="button"
                    accessibilityLabel={`Options for ${accountsList.name}`}
                    accessibilityState={{ expanded: menuOpen }}
                >
                    <Ionicons name="ellipsis-vertical" size={20} color={colors.muted} />
                </Pressable>
            </View>

            {menuOpen && (
                <View style={styles.menu}>
                    <Pressable style={styles.menuItem} onPress={edit} accessibilityRole="button">
                        <Ionicons name="create-outline" size={18} color={colors.text} />
                        <Text style={styles.menuText}>Edit Account</Text>
                    </Pressable>
                    <Pressable style={styles.menuItem} onPress={askDelete} accessibilityRole="button">
                        <Ionicons name="trash-outline" size={18} color={colors.danger} />
                        <Text style={[styles.menuText, styles.deleteText]}>Delete Account</Text>
                    </Pressable>
                </View>
            )}

            <Text style={[styles.label, locked && styles.deleteText]}>
                {accountsList.saving ? "Saving..." : locked ? "Locked" : "Remaining Balance"}
            </Text>
            <Text style={styles.balance} numberOfLines={1} adjustsFontSizeToFit>
                PKR {formatPKR(remaining)}
            </Text>

            <View style={styles.progressHeader}>
                <Text style={styles.label}>
                    PKR {formatPKR(spent)} of {formatPKR(total)} used
                </Text>
                <Text style={styles.percentage}>{progress.toFixed(0)}%</Text>
            </View>
            <View
                style={styles.track}
                accessibilityRole="progressbar"
                accessibilityValue={{ min: 0, max: 100, now: Math.round(progress) }}
            >
                <View style={[styles.fill, { width: `${progress}%` }]} />
            </View>

            <Button
                label="View Account"
                variant="secondary"
                onPress={onPress}
                disabled={accountsList.saving}
                style={styles.view}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    card: { ...card, margin: 6, padding: 16 },
    header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
    name: { flex: 1, fontSize: 20, fontWeight: "bold", color: colors.primary },
    menuButton: { width: 44, height: 44, alignItems: "center", justifyContent: "center", marginRight: -10 },
    menu: {
        ...shadow,
        position: "absolute",
        top: 56,
        right: 16,
        zIndex: 20,
        elevation: 8,
        backgroundColor: colors.card,
        borderRadius: radius.sm,
        borderWidth: 1,
        borderColor: colors.divider,
        minWidth: 180
    },
    menuItem: { flexDirection: "row", alignItems: "center", gap: 10, minHeight: 46, paddingHorizontal: 14 },
    menuText: { fontSize: 15, color: colors.text },
    deleteText: { color: colors.danger },
    label: { fontSize: 13, color: colors.muted },
    balance: { ...tabular, fontSize: 26, fontWeight: "bold", color: colors.text, marginTop: 2 },
    progressHeader: { flexDirection: "row", justifyContent: "space-between", marginTop: 14, marginBottom: 8 },
    percentage: { ...tabular, fontSize: 13, fontWeight: "bold", color: colors.primary },
    track: { height: 8, backgroundColor: colors.progressTrack, borderRadius: 4, overflow: "hidden" },
    fill: { height: "100%", backgroundColor: colors.progress },
    view: { marginTop: 16, minHeight: 44 }
});
