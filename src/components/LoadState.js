import Ionicons from "@expo/vector-icons/Ionicons";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { card, colors } from "../theme";
import Button from "./Button";

// Loading and error states for data screens; renders nothing once data is there
export default function LoadState({ loading, error, onRetry }) {
    if (error) {
        return (
            <View style={styles.panel} accessibilityRole="alert">
                <Ionicons name="cloud-offline-outline" size={32} color={colors.danger} />
                <Text style={styles.title}>Could not load your banking data.</Text>
                <Text style={styles.hint}>Check your internet connection and try again.</Text>
                <Button label="Try again" icon="refresh" variant="secondary" onPress={onRetry} />
            </View>
        );
    }

    return loading ? (
        <ActivityIndicator style={styles.spinner} color={colors.primary} accessibilityLabel="Loading" />
    ) : null;
}

const styles = StyleSheet.create({
    panel: { ...card, margin: 10, padding: 18, alignItems: "center", gap: 8 },
    title: { fontSize: 16, fontWeight: "600", color: colors.text, textAlign: "center" },
    hint: { fontSize: 13, color: colors.muted, textAlign: "center", marginBottom: 4 },
    spinner: { padding: 16 }
});
