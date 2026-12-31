
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View
} from "react-native";
import LoadState from "../../components/LoadState";
import { useAuth } from "../../context/authContext";
import { useBanking } from "../../context/bankingContext";
import { notify } from "../../lib/dialogs";
import { setCardFrozen } from "../../services/bankingService";
import { card as surface, colors, radius, shadow, tabular } from "../../theme";

export default function CardScreen() {

    const [hideNumber, setHideNumber] = useState(true);
    const [hideCVC, setHideCVC] = useState(true);
    const { profile } = useAuth();
    const { card, loading, error, reload } = useBanking();

    if (!card) return <LoadState loading={loading} error={error} onRetry={() => reload()} />;

    const isFrozen = card.is_frozen;
    const cardNumber = card.card_number.replace(/(\d{4})(?=\d)/g, "$1 ");
    const cvc = card.cvc;
    const [year, month] = card.expires_on.split("-");

    const toggleFrozen = async (frozen) => {
        try {
            await setCardFrozen(card.account_id, frozen);
        } catch {
            notify("Card Not Updated", "Please try again.");
        }
        reload();
    };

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

                        <Ionicons name="wifi" size={25} color={colors.onPrimary} />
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
                            <Text style={styles.cardValue} numberOfLines={1}>
                                {profile?.full_name?.toUpperCase()}
                            </Text>
                        </View>

                        <View>
                            <Text style={styles.cardLabel}>EXPIRES</Text>
                            <Text style={styles.cardValue}>{month}/{year.slice(2)}</Text>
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
                            <Ionicons name="snow" size={24} color={colors.onPrimary} />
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
                                    ? colors.danger
                                    : colors.success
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
                                color={colors.primary}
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
                            accessibilityLabel="Hide card number"
                            onValueChange={setHideNumber}
                            trackColor={{
                                false: colors.switchOff,
                                true: colors.primary
                            }}
                            thumbColor={colors.onPrimary}
                        />
                    </View>

                    {/* Hide CVC */}
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <Ionicons
                                name="lock-closed-outline"
                                size={22}
                                color={colors.primary}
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
                            accessibilityLabel="Hide CVC"
                            onValueChange={setHideCVC}
                            trackColor={{
                                false: colors.switchOff,
                                true: colors.primary
                            }}
                            thumbColor={colors.onPrimary}
                        />
                    </View>

                    {/* Freeze Card */}
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <Ionicons
                                name="snow-outline"
                                size={22}
                                color={colors.primary}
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
                            accessibilityLabel="Freeze card"
                            onValueChange={toggleFrozen}
                            trackColor={{
                                false: colors.switchOff,
                                true: colors.primary
                            }}
                            thumbColor={colors.onPrimary}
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
        backgroundColor: colors.background
    },

    container: {
        padding: 18,
        paddingBottom: 30
    },

    heading: {
        fontSize: 25,
        fontWeight: "bold",
        color: colors.primary
    },

    subtitle: {
        fontSize: 14,
        color: colors.muted,
        marginTop: 5,
        marginBottom: 22
    },

    bankCard: {
        ...shadow,
        width: "100%",
        maxWidth: 360,
        aspectRatio: 1.586,
        alignSelf: "center",
        backgroundColor: colors.primary,
        borderRadius: radius.lg,
        padding: 18,
        justifyContent: "space-between",
        overflow: "hidden"
    },

    frozenCard: {
        backgroundColor: colors.frozen
    },

    cardTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },

    bankName: {
        fontSize: 18,
        fontWeight: "bold",
        color: colors.onPrimary,
        letterSpacing: 2
    },

    chip: {
        width: 38,
        height: 27,
        backgroundColor: colors.chip,
        borderRadius: 5,
        justifyContent: "center",
        overflow: "hidden"
    },

    chipLine: {
        height: 1,
        backgroundColor: colors.chipLine,
        marginVertical: 4
    },

    cardNumber: { ...tabular, color: colors.onPrimary, fontSize: 20, letterSpacing: 1, fontWeight: "600" },

    cardBottom: {
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between"
    },

    cardHolder: {
        flex: 1
    },

    cardLabel: { fontSize: 12, color: colors.onPrimarySoft, marginHorizontal: 4, marginBottom: 2 },

    cardValue: { ...tabular, color: colors.onPrimary, fontSize: 14, fontWeight: "600", marginHorizontal: 4 },

    visa: {
        fontSize: 21,
        fontWeight: "bold",
        color: colors.onPrimary,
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
        color: colors.onPrimary,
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
        color: colors.text
    },

    cardType: { color: colors.muted, fontSize: 13 },

    section: { ...surface, padding: 18, marginBottom: 17 },

    sectionHeading: {
        fontSize: 17,
        fontWeight: "bold",
        color: colors.primary,
        marginBottom: 10
    },

    settingRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: colors.divider
    },

    settingInfo: {
        flexDirection: "row",
        alignItems: "center",
        gap: 13,
        flex: 1
    },

    settingTitle: { fontSize: 15, fontWeight: "600", color: colors.text },

    settingDescription: { fontSize: 13, color: colors.muted, marginTop: 4 },

    warning: { color: colors.danger, fontSize: 13, marginTop: 15, lineHeight: 19 },

});
