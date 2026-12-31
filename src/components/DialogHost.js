import { useEffect, useState } from "react";
import { Modal, ScrollView, StyleSheet, Text, View } from "react-native";
import { connectDialogs } from "../lib/dialogs";
import Button from "./Button";
import { colors, radius, shadow, tabular } from "../theme";

export default function DialogHost() {
    const [queue, setQueue] = useState([]);
    useEffect(() => connectDialogs((dialog) => setQueue((items) => [...items, dialog])), []);

    const dialog = queue[0];
    // Mounted only while needed, so it opens above any modal already on screen
    if (!dialog) return null;

    const close = (accepted) => {
        setQueue((items) => items.slice(1));
        dialog.onClose(accepted);
    };

    return (
        <Modal
            visible
            transparent
            statusBarTranslucent
            navigationBarTranslucent
            animationType="fade"
            onRequestClose={() => close(false)}
        >
            <View style={styles.overlay}>
                <View style={styles.box} accessibilityViewIsModal>
                    <ScrollView bounces={false}>
                        <Text style={styles.title} accessibilityRole="header">{dialog.title}</Text>
                        {dialog.amount ? (
                            <Text style={styles.amount} numberOfLines={1} adjustsFontSizeToFit>
                                {dialog.amount}
                            </Text>
                        ) : null}
                        {dialog.rows?.map(([label, value]) => (
                            <View key={label} style={styles.row}>
                                <Text style={styles.rowLabel}>{label}</Text>
                                <Text style={styles.rowValue}>{value}</Text>
                            </View>
                        ))}
                        {dialog.message ? <Text style={styles.message}>{dialog.message}</Text> : null}
                    </ScrollView>
                    <View style={styles.buttons}>
                        {dialog.cancelable && (
                            <Button label="Cancel" variant="secondary" onPress={() => close(false)} />
                        )}
                        <Button
                            label={dialog.cancelable ? dialog.confirmLabel ?? "Confirm" : "OK"}
                            variant={dialog.danger ? "danger" : "primary"}
                            onPress={() => close(true)}
                           
                        />
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: colors.overlay, padding: 24 },
    box: { ...shadow, width: "100%", maxWidth: 360, maxHeight: "90%", backgroundColor: colors.card, borderRadius: radius.lg, padding: 22 },
    title: { fontSize: 19, fontWeight: "bold", color: colors.primary },
    amount: { ...tabular, fontSize: 34, fontWeight: "bold", color: colors.text, textAlign: "center", marginVertical: 16 },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 12,
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: colors.divider
    },
    rowLabel: { fontSize: 14, color: colors.muted },
    rowValue: { flex: 1, fontSize: 14, fontWeight: "600", color: colors.text, textAlign: "right" },
    message: { fontSize: 15, color: colors.text, marginTop: 10, lineHeight: 22 },
    buttons: { flexDirection: "column-reverse", gap: 10, marginTop: 20 },
});
