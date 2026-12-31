import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme";

export default function EmptyState({ icon, title, hint }) {
    return (
        <View style={styles.box}>
            <View style={styles.circle}>
                <Ionicons name={icon} size={30} color={colors.primary} />
            </View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.hint}>{hint}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    box: { alignItems: "center", padding: 32, gap: 8 },
    circle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: colors.primaryTint,
        alignItems: "center",
        justifyContent: "center"
    },
    title: { fontSize: 16, fontWeight: "600", color: colors.text, textAlign: "center" },
    hint: { fontSize: 14, color: colors.muted, textAlign: "center" }
});
