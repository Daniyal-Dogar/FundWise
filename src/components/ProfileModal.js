
import Ionicons from "@expo/vector-icons/Ionicons";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
export default function ProfileModal({ visible, onClose }) {
    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            <Pressable style={styles.overlay} onPress={onClose}>
                <Pressable style={styles.modal} onPress={(e) => e.stopPropagation()}>
                    <Pressable style={styles.closeButton} onPress={onClose}>
                        <Ionicons name="close" size={24} color="#333" />
                    </Pressable>

                    <View style={styles.profileIcon}>
                        <Ionicons name="person" size={40} color="#01555b" />
                    </View>

                    <Text style={styles.name}>Daniyal Mushtaq</Text>
                    <Text style={styles.email}>daniyal@gmail.com</Text>

                    <View style={styles.divider} />

                    <View style={styles.detailRow}>
                        <Ionicons name="person-outline" size={20} color="#01555b" />
                        <Text style={styles.detailText}>Personal Information</Text>
                    </View>

                    <View style={styles.detailRow}>
                        <Ionicons name="call-outline" size={20} color="#01555b" />
                        <Text style={styles.detailText}>0300-1234567</Text>
                    </View>

                    <View style={styles.detailRow}>
                        <Ionicons name="card-outline" size={20} color="#01555b" />
                        <Text style={styles.detailText}>1234567</Text>
                    </View>



                </Pressable>
            </Pressable>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.05)",
        padding:40,
        //justifyContent: "center",
        //alignItems: "center",
    },
    modal: {        
        backgroundColor: "#ffffff",
        borderRadius: 20,
        padding: 25,
        alignItems: "center",
        elevation: 10,
    },
    closeButton: {
        alignSelf: "flex-end",
    },
    profileIcon: {
        width: 85,
        height: 85,
        borderRadius: 50,
        backgroundColor: "#e0f2f1",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },
    name: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#01555b",
    },
    email: {
        color: "#777",
        marginTop: 5,
    },
    divider: {
        height: 1,
        backgroundColor: "#ddd",
        width: "100%",
        marginVertical: 20,
    },
    detailRow: {
        flexDirection: "row",
        alignItems: "center",
        width: "100%",
        marginVertical: 10,
        gap: 12,
    },
    detailText: {
        fontSize: 15,
        color: "#333",
    },
    editButton: {
        backgroundColor: "#01555b",
        padding: 13,
        borderRadius: 10,
        width: "100%",
        alignItems: "center",
        marginTop: 20,
    },
    editText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 15,
    },
});
