import Ionicons from "@expo/vector-icons/Ionicons";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { colors, radius } from "../theme";

const looks = {
    primary: { box: colors.primary, text: colors.onPrimary },
    danger: { box: colors.danger, text: colors.onPrimary },
    secondary: { box: colors.primaryTint, text: colors.primary }
};

export default function Button({ label, onPress, icon, variant = "primary", loading = false, disabled = false, style }) {
    const look = looks[variant];
    const off = disabled || loading;

    return (
        <Pressable
            onPress={onPress}
            disabled={off}
            accessibilityRole="button"
            accessibilityState={{ disabled: off, busy: loading }}
            style={({ pressed }) => [
                styles.button,
                { backgroundColor: look.box },
                pressed && styles.pressed,
                disabled && !loading && styles.disabled,
                style
            ]}
        >
            {loading ? (
                <ActivityIndicator color={look.text} />
            ) : icon ? (
                <Ionicons name={icon} size={20} color={look.text} />
            ) : null}
            <Text style={[styles.label, { color: look.text }]}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        minHeight: 50,
        borderRadius: radius.sm,
        paddingHorizontal: 18,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8
    },
    label: { fontSize: 16, fontWeight: "bold" },
    pressed: { opacity: 0.8 },
    disabled: { opacity: 0.45 }
});
