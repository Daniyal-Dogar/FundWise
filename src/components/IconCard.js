import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";
import { card, colors, radius } from "../theme";

export default function IconCard({ name, tag, screen, compact }) {
    return (
        <Pressable
            onPress={() => router.push(screen)}
            style={({ pressed }) => [styles.pressable, compact && styles.compact, pressed && styles.pressed]}
            accessibilityRole="button"
        >
            <FontAwesome6 name={name} size={compact ? 22 : 28} color={colors.primary} />
            <Text style={styles.text}>{tag}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    pressable: {
        ...card,
        flex: 1,
        height: 104,
        margin: 6,
        gap: 10,
        justifyContent: "center",
        alignItems: "center"
    },
    compact: { height: 80, gap: 6, borderRadius: radius.md },
    pressed: { backgroundColor: colors.primaryTint },
    text: { fontSize: 14, fontWeight: "600", color: colors.primary }
});
