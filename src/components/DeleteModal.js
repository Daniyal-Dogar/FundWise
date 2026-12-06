
import Ionicons from "@expo/vector-icons/Ionicons";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

export default function DeleteConfirmationModal({ visible, onClose, onDelete }) {
    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            <Pressable style={styles.overlay} onPress={onClose}>
                <Pressable
                    style={styles.modal}
                    onPress={(e) => e.stopPropagation()}
                >
                    <View style={styles.iconContainer}>
                        <Ionicons name="trash-outline" size={35} color="#01555b" />
                    </View>

                    <Text style={styles.title}>Delete Account</Text>

                    <Text style={styles.message}>
                        Are you sure you want to delete this account? This action cannot be undone.
                    </Text>

                    <View style={styles.buttonContainer}>

                        <Pressable
                            style={styles.cancelButton}
                            onPress={onClose}
                        >
                            <Text style={styles.cancelText}>Cancel</Text>
                        </Pressable>

                        <Pressable
                            style={styles.deleteButton}
                            onPress={() => {
                                onDelete();
                                onClose();
                            }}
                        >
                            <Text style={styles.deleteText}>Confirm</Text>
                        </Pressable>

                    </View>

                </Pressable>
            </Pressable>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },

    modal: {
        width: "85%",
        backgroundColor: "#ffffff",
        borderRadius: 20,
        padding: 25,
        alignItems: "center",
        elevation: 10,
    },

    iconContainer: {
        width: 70,
        height: 70,
        borderRadius: 50,
        backgroundColor: "#e0f2f1",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },

    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#01555b",
        marginBottom: 10,
    },

    message: {
        fontSize: 14,
        color: "#666666",
        textAlign: "center",
        lineHeight: 22,
    },

    buttonContainer: {
        flexDirection: "row",
        width: "100%",
        gap: 12,
        marginTop: 25,
    },

    cancelButton: {
        flex: 1,
        padding: 13,
        borderRadius: 10,
        backgroundColor: "#eeeeee",
        alignItems: "center",
    },

    cancelText: {
        color: "#333333",
        fontWeight: "bold",
    },

    deleteButton: {
        flex: 1,
        padding: 13,
        borderRadius: 10,
        backgroundColor: "#01555b",
        alignItems: "center",
    },

    deleteText: {
        color: "#ffffff",
        fontWeight: "bold",
    },
});
