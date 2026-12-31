import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";
import { colors, radius } from "../theme";

export default function StatementCard({ miniId }) {
    return (
        <Pressable
            onPress={() => router.push(miniId ? { pathname: "/Statement", params: { mini: miniId } } : "/Statement")}
            style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
            accessibilityRole="button"
        >
            <Ionicons name="stats-chart" size={18} color={colors.primary} />
            <Text style={styles.label}>Statement</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    pressable: {
        flexDirection: "row",
        gap: 8,
        backgroundColor: colors.card,
        borderRadius: radius.sm,
        minHeight: 44,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 16
    },
    pressed: { opacity: 0.8 },
    label: { fontSize: 16, fontWeight: "600", color: colors.primary }
});
