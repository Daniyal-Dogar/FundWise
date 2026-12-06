
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View
} from "react-native";

export default function CardScreen() {

    const [hideNumber, setHideNumber] = useState(true);
    const [hideCVC, setHideCVC] = useState(true);
    const [isFrozen, setIsFrozen] = useState(false);

    const cardNumber = "4532 1234 5678 9012";
    const cvc = "123";

    return (
        <ScrollView style={styles.background}>
            <View style={styles.container}>

                {/* Page Heading */}
                <Text style={styles.heading}>My Card</Text>
                <Text style={styles.subtitle}>
                    Manage your debit card
                </Text>

                {/* Bank Card */}
                <View style={[
                    styles.bankCard,
                    isFrozen && styles.frozenCard
                ]}>

                    <View style={styles.cardTop}>
                        <Text style={styles.bankName}>FUNDWISE</Text>

                        <Ionicons name="wifi" size={25} color="#ffffff" />
                    </View>

                    {/* Card Chip */}
                    <View style={styles.chip}>
                        <View style={styles.chipLine} />
                        <View style={styles.chipLine} />
                    </View>

                    {/* Card Number */}
                    <Text style={styles.cardNumber}>
                        {hideNumber
                            ? "••••  ••••  ••••  " + cardNumber.slice(-4)
                            : cardNumber}
                    </Text>

                    {/* Card Information */}
                    <View style={styles.cardBottom}>

                        <View style={styles.cardHolder}>
                            <Text style={styles.cardLabel}>CARD HOLDER</Text>
                            <Text style={styles.cardValue}>
                                DANIYAL MUSHTAQ
                            </Text>
                        </View>

                        <View>
                            <Text style={styles.cardLabel}>EXPIRES</Text>
                            <Text style={styles.cardValue}>12/29</Text>
                        </View>

                        <View>
                            <Text style={styles.cardLabel}>CVC</Text>
                            <Text style={styles.cardValue}>
                                {hideCVC ? "•••" : cvc}
                            </Text>
                        </View>

                        <Text style={styles.visa}>VISA</Text>

                    </View>

                    {/* Frozen Overlay */}
                    {isFrozen && (
                        <View style={styles.frozenOverlay}>
                            <Ionicons name="snow" size={24} color="#ffffff" />
                            <Text style={styles.frozenText}>
                                CARD FROZEN
                            </Text>
                        </View>
                    )}

                </View>

                {/* Card Status */}
                <View style={styles.statusRow}>
                    <View style={styles.statusLeft}>
                        <View style={[
                            styles.statusDot,
                            {
                                backgroundColor: isFrozen
                                    ? "#dc3545"
                                    : "#28a745"
                            }
                        ]} />

                        <Text style={styles.statusText}>
                            {isFrozen ? "Frozen" : "Active"}
                        </Text>
                    </View>

                    <Text style={styles.cardType}>Debit Card</Text>
                </View>

                {/* Card Security Settings */}
                <View style={styles.section}>

                    <Text style={styles.sectionHeading}>
                        Card Security
                    </Text>

                    {/* Hide Card Number */}
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <Ionicons
                                name="card-outline"
                                size={22}
                                color="#01555b"
                            />

                            <View>
                                <Text style={styles.settingTitle}>
                                    Hide Card Number
                                </Text>
                                <Text style={styles.settingDescription}>
                                    Mask your card number
                                </Text>
                            </View>
                        </View>

                        <Switch
                            value={hideNumber}
                            onValueChange={setHideNumber}
                            trackColor={{
                                false: "#cccccc",
                                true: "#01555b"
                            }}
                            thumbColor="#ffffff"
                        />
                    </View>

                    {/* Hide CVC */}
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <Ionicons
                                name="lock-closed-outline"
                                size={22}
                                color="#01555b"
                            />

                            <View>
                                <Text style={styles.settingTitle}>
                                    Hide CVC
                                </Text>
                                <Text style={styles.settingDescription}>
                                    Hide your security code
                                </Text>
                            </View>
                        </View>

                        <Switch
                            value={hideCVC}
                            onValueChange={setHideCVC}
                            trackColor={{
                                false: "#cccccc",
                                true: "#01555b"
                            }}
                            thumbColor="#ffffff"
                        />
                    </View>

                    {/* Freeze Card */}
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <Ionicons
                                name="snow-outline"
                                size={22}
                                color="#01555b"
                            />

                            <View>
                                <Text style={styles.settingTitle}>
                                    Freeze Card
                                </Text>
                                <Text style={styles.settingDescription}>
                                    Temporarily disable card transactions
                                </Text>
                            </View>
                        </View>

                        <Switch
                            value={isFrozen}
                            onValueChange={setIsFrozen}
                            trackColor={{
                                false: "#cccccc",
                                true: "#01555b"
                            }}
                            thumbColor="#ffffff"
                        />
                    </View>

                    {isFrozen && (
                        <Text style={styles.warning}>
                            Your card is frozen. Unfreeze it to restore transactions.
                        </Text>
                    )}

                </View>

            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({

    background: {
        flex: 1,
        backgroundColor: "#f7f7f7"
    },

    container: {
        padding: 18,
        paddingBottom: 30
    },

    heading: {
        fontSize: 25,
        fontWeight: "bold",
        color: "#01555b"
    },

    subtitle: {
        fontSize: 14,
        color: "#777777",
        marginTop: 5,
        marginBottom: 22
    },

    bankCard: {
        width: "100%",
        maxWidth: 350,
        aspectRatio: 1.586,
        alignSelf: "center",
        backgroundColor: "#01555b",
        borderRadius: 18,
        padding: 18,
        justifyContent: "space-between",
        elevation: 6,
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        overflow: "hidden"
    },

    frozenCard: {
        backgroundColor: "#52696a"
    },

    cardTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },

    bankName: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#ffffff",
        letterSpacing: 2
    },

    chip: {
        width: 38,
        height: 27,
        backgroundColor: "#d6c28a",
        borderRadius: 5,
        justifyContent: "center",
        overflow: "hidden"
    },

    chipLine: {
        height: 1,
        backgroundColor: "#8e805b",
        marginVertical: 4
    },

    cardNumber: {
        color: "#ffffff",
        fontSize: 16,
        letterSpacing: 1.5,
        fontWeight: "600"
    },

    cardBottom: {
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between"
    },

    cardHolder: {
        flex: 1
    },

    cardLabel: {
        fontSize: 8,
        color: "#c7e0df",
        marginBottom: 4,
        margin:3,
    },

    cardValue: {
        color: "#ffffff",
        fontSize: 10,
        fontWeight: "600",
        margin:3,
    },

    visa: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#ffffff",
        fontStyle: "italic"
    },

    frozenOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.55)",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        gap: 10
    },

    frozenText: {
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: 17,
        letterSpacing: 2
    },

    statusRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 20
    },

    statusLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },

    statusDot: {
        width: 9,
        height: 9,
        borderRadius: 10
    },

    statusText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#333333"
    },

    cardType: {
        color: "#777777",
        fontSize: 13
    },

    section: {
        backgroundColor: "#ffffff",
        borderRadius: 15,
        padding: 18,
        marginBottom: 17,
        elevation: 2,
        shadowColor: "#000000",
        shadowOpacity: 0.08,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 }
    },

    sectionHeading: {
        fontSize: 17,
        fontWeight: "bold",
        color: "#01555b",
        marginBottom: 10
    },

    settingRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: "#eeeeee"
    },

    settingInfo: {
        flexDirection: "row",
        alignItems: "center",
        gap: 13,
        flex: 1
    },

    settingTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: "#333333"
    },

    settingDescription: {
        fontSize: 11,
        color: "#888888",
        marginTop: 4
    },

    warning: {
        color: "#dc3545",
        fontSize: 12,
        marginTop: 15,
        lineHeight: 18
    }

});
