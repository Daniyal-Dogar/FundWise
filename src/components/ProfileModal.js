
import Ionicons from "@expo/vector-icons/Ionicons";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../context/authContext";
import { useBanking } from "../context/bankingContext";
import { card, colors } from "../theme";
export default function ProfileModal({ visible, onClose }) {
    const { profile, user } = useAuth();
    const { account } = useBanking();

    return (
        <Modal
            visible={visible}
            transparent={true}
            statusBarTranslucent
            navigationBarTranslucent
            animationType="fade"
            onRequestClose={onClose}
        >
            <Pressable style={styles.overlay} onPress={onClose}>
                <Pressable style={styles.modal} onPress={(e) => e.stopPropagation()}>
                    <Pressable
                        style={styles.closeButton}
                        onPress={onClose}
                        accessibilityRole="button"
                        accessibilityLabel="Close profile"
                    >
                        <Ionicons name="close" size={24} color={colors.text} />
                    </Pressable>

                    <View style={styles.profileIcon}>
                        <Ionicons name="person" size={40} color={colors.primary} />
                    </View>

                    <Text style={styles.name}>{profile?.full_name}</Text>
                    <Text style={styles.email}>{user?.email}</Text>

                    <View style={styles.divider} />

                    <Text style={styles.sectionTitle} accessibilityRole="header">Personal Information</Text>

                    <View style={styles.detailRow}>
                        <Ionicons name="call-outline" size={20} color={colors.primary} />
                        <Text style={styles.detailText}>{profile?.phone}</Text>
                    </View>

                    <View style={styles.detailRow}>
                        <Ionicons name="card-outline" size={20} color={colors.primary} />
                        <Text style={styles.detailText}>{account?.account_number}</Text>
                    </View>

                </Pressable>
            </Pressable>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: { flex: 1, backgroundColor: colors.overlay, padding: 24, justifyContent: "center" },
    modal: { ...card, padding: 22, alignItems: "center", width: "100%", maxWidth: 420, alignSelf: "center" },
    closeButton: { alignSelf: "flex-end", width: 44, height: 44, alignItems: "center", justifyContent: "center", marginRight: -10, marginTop: -10 },
    profileIcon: {
        width: 85,
        height: 85,
        borderRadius: 50,
        backgroundColor: colors.primaryTint,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },
    name: {
        fontSize: 22,
        fontWeight: "bold",
        color: colors.primary,
    },
    email: {
        color: colors.muted,
        marginTop: 5,
    },
    divider: {
        height: 1,
        backgroundColor: colors.divider,
        width: "100%",
        marginVertical: 20,
    },
    sectionTitle: { alignSelf: "flex-start", fontSize: 13, fontWeight: "bold", color: colors.muted, marginBottom: 4 },
    detailRow: {
        flexDirection: "row",
        alignItems: "center",
        width: "100%",
        marginVertical: 10,
        gap: 12,
    },
    detailText: {
        fontSize: 15,
        color: colors.text,
    },
});
