
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import DeleteConfirmationModal from "./DeleteModal";
import EditModal from "./EditModal";

export default function MiniAccountCard({
    accountsList,
    onPress
}) {
    const [expandVisible, setExpandVisible] = useState(false);
    const [editVisible, setEditVisible] = useState(false);
    const [deleteVisible, setDeleteVisible] = useState(false);
    const remaining = Number(accountsList.balance) || 0;
    const total = Number(accountsList.totalBudget) || 0;

    const spent = Math.max(0, total - remaining);

    const progress = total > 0
        ? Math.min(100, Math.max(0, (spent / total) * 100))
        : 0;

    function ExpandView({ onClose }) {
        return (
            <View style={styles.menuContainer}>
                <Pressable
                    style={StyleSheet.absoluteFill}
                    onPress={onClose}
                />

                <View style={styles.expandView}>
                    <Pressable
                        style={styles.menuItem}
                        onPress={() => {
                            onClose();
                            setEditVisible(true);
                        }}
                    >
                        <Ionicons
                            name="create-outline"
                            size={18}
                            color="#333333"
                        />
                        <Text style={styles.menuText}>Edit Account</Text>
                    </Pressable>

                    <Pressable
                        style={styles.menuItem}
                        onPress={() => {
                            onClose();
                            setDeleteVisible(true);
                        }}
                    >
                        <Ionicons
                            name="trash-outline"
                            size={18}
                            color="#d32f2f"
                        />
                        <Text style={[styles.menuText, styles.deleteText]}>
                            Delete Account
                        </Text>
                    </Pressable>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.name} numberOfLines={1}>
                    {accountsList.name}
                </Text>

                <View>
                    <Pressable onPress={() => setExpandVisible(!expandVisible)}>
                        <Ionicons
                            name="ellipsis-vertical"
                            size={20}
                            color="#888888"
                        />
                    </Pressable>

                    {expandVisible && (
                        <ExpandView onClose={() => setExpandVisible(false)} />
                    )}
                </View>
            </View>

            <Text style={styles.balanceLabel}>
                Remaining Balance
            </Text>

            <Text style={styles.balance}>
                PKR {remaining.toLocaleString("en-PK")}
            </Text>

            <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>
                    Budget Used
                </Text>

                <Text style={styles.percentage}>
                    {progress.toFixed(0)}%
                </Text>
            </View>

            <View style={styles.progressBackground}>
                <View
                    style={[
                        styles.progressFill,
                        { width: `${progress}%` }
                    ]}
                />
            </View>

            <Pressable style={styles.footer} onPress={onPress}>
                <Text style={styles.viewAccount}>
                    View Account
                </Text>
            </Pressable>
            <EditModal visible={editVisible} onClose={() => setEditVisible(false)} onEditAccount={()=>console.log("Edited")}/>
            <DeleteConfirmationModal visible={deleteVisible} onClose={() => setDeleteVisible(false)} onDelete={()=>console.log("Deleted")}/>
        </View>
    );
}

const styles = StyleSheet.create({

    card: {
        flex: 1,
        backgroundColor: "#ffffff",
        borderRadius: 13,
        padding: 13,
        margin: 6,
        minHeight: 175,
        ...Platform.select({
            ios: {
                shadowColor: "#000000",
                shadowRadius: 5,
                shadowOpacity: 0.25,
                shadowOffset: { width: 0, height: 4 },
            },
            android: {
                elevation: 6,
            },
            web: {
                shadowColor: "#000000",
                shadowRadius: 5,
                shadowOpacity: 0.25,
                shadowOffset: { width: 0, height: 4 },
            }
        }),
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },

    menuContainer: {
        position: "absolute",
        top: 0,
        right: 0,
        zIndex: 20,
    },

    expandView: {
        position: "absolute",
        right: 20,
        width: 165,
        backgroundColor: "#ffffff",
        borderRadius: 10,
        paddingVertical: 5,
        elevation: 10,
        zIndex: 20,
        ...Platform.select({
            ios:{
                shadowColor:"#000000",
                shadowRadius:5,
                shadowOpacity:0.25,
                shadowOffset:{width:0,height:4},
            },
            android:{
                elevation:6,    
            },
            web:{
                shadowColor:"#000000",
                shadowRadius:5,
                shadowOpacity:0.25,
                shadowOffset:{width:0,height:4}, 
            }
        }),
    },

    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        padding: 12,
        gap: 10,
    },

    menuText: {
        fontSize: 13,
        color: "#333333",
    },

    deleteText: {
        color: "#d32f2f",
    },

    type: {
        fontSize: 11,
        color: "#888888",
        marginBottom: 3,
    },

    name: {
        fontSize: 30,
        fontWeight: "bold",
        color: "#01555b",
        flex: 1,
    },

    balanceLabel: {
        fontSize: 12,
        color: "#888888",
        marginTop: 7,
    },

    balance: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#222222",
        marginTop: 4,
    },

    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        justifyContent: "center",
        borderTopWidth: 1,
        backgroundColor: "#01555b",
        marginTop: 30,
        padding: 9,
        borderRadius: 10,
    },

    viewAccount: {
        fontSize: 20,
        color: "#ffffff",
    },

    progressHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 13,
        marginBottom: 7,
    },

    progressLabel: {
        fontSize: 11,
        color: "#777777",
    },

    percentage: {
        fontSize: 11,
        fontWeight: "bold",
        color: "#01555b",
    },

    progressBackground: {
        height: 7,
        backgroundColor: "#e5eeee",
        borderRadius: 10,
        overflow: "hidden",
    },

    progressFill: {
        height: "100%",
        backgroundColor: "#01949b",
        borderRadius: 10,
    },
});
