import { Pressable, StyleSheet } from "react-native";
import { card, colors } from "../theme";

// Round 44pt button that shows only an icon, so it needs a spoken label
export default function IconButton({ label, onPress, children }) {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={label}
        >
            {children}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        ...card,
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: "center",
        alignItems: "center"
    },
    pressed: { backgroundColor: colors.primaryTint }
});
