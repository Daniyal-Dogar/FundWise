import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { colors, radius } from "../theme";

// Label, input, error and hint. Any other prop goes to the TextInput; `right` sits inside the box.
export default function FormField({ label, error, helper, right, secureTextEntry, ...input }) {
    const [shown, setShown] = useState(false);
    const [focused, setFocused] = useState(false);

    return (
        <View style={styles.group}>
            <Text style={styles.label}>{label}</Text>
            <View style={[styles.box, focused && styles.boxFocused, error && styles.boxError]}>
                <TextInput
                    placeholderTextColor={colors.placeholder}
                    accessibilityLabel={label}
                    secureTextEntry={secureTextEntry && !shown}
                    {...input}
                    style={[styles.input, input.multiline && styles.multiline]}
                    onFocus={(event) => {
                        setFocused(true);
                        input.onFocus?.(event);
                    }}
                    onBlur={(event) => {
                        setFocused(false);
                        input.onBlur?.(event);
                    }}
                />
                {secureTextEntry ? (
                    <Pressable
                        style={styles.reveal}
                        onPress={() => setShown((value) => !value)}
                        accessibilityRole="button"
                        accessibilityLabel={shown ? "Hide password" : "Show password"}
                    >
                        <Ionicons name={shown ? "eye" : "eye-off"} size={22} color={colors.muted} />
                    </Pressable>
                ) : null}
                {right}
            </View>
            {error ? (
                <Text style={styles.error} accessibilityLiveRegion="polite">{error}</Text>
            ) : null}
            {helper ? <Text style={styles.helper}>{helper}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    group: { marginBottom: 16 },
    label: { fontSize: 14, fontWeight: "600", color: colors.text, marginBottom: 8 },
    box: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.sm,
        backgroundColor: colors.card
    },
    boxFocused: { borderColor: colors.primary },
    boxError: { borderColor: colors.danger },
    input: { flex: 1, minHeight: 48, paddingHorizontal: 13, fontSize: 16, color: colors.text },
    multiline: { height: 90, paddingTop: 12, textAlignVertical: "top" },
    reveal: { width: 48, height: 48, alignItems: "center", justifyContent: "center" },
    error: { color: colors.danger, fontSize: 13, marginTop: 6 },
    helper: { color: colors.muted, fontSize: 12, marginTop: 6 }
});
