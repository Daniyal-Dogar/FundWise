import { useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";

import CustomHeader from "../../../components/CustomHeader";
import IconCard from "../../../components/IconCard";
import SourceCard from "../../../components/SourceCard";
import { useSource } from "../../../hooks/useSource";
import { colors } from "../../../theme";

const actions = [
    [["money-bill-wave", "Send Money", "SendMoney"], ["mobile-screen", "Top Up", "TopUp"]],
    [["file-lines", "Pay Bills", "PayBills"], ["money-bill-transfer", "Payments", "Payments"]]
];

export default function MiniAccountDetail() {
    const { id } = useLocalSearchParams();
    const source = useSource(id);

    return (
        <View style={styles.background}>
            <CustomHeader />
            <SourceCard source={source} statementOption={true} large />

            {source.ready && (
                <View style={styles.buttonPanelView}>
                    {actions.map((row) => (
                        <View key={row[0][1]} style={styles.buttonPanelColumnView}>
                            {row.map(([icon, tag, route]) => (
                                <View key={tag} style={styles.buttonPanelRowView}>
                                    <IconCard
                                        compact
                                        name={icon}
                                        tag={tag}
                                        screen={{ pathname: `/screens/${route}`, params: { mini: id } }}
                                    />
                                </View>
                            ))}
                        </View>
                    ))}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: colors.background
    },

    buttonPanelView: {
        paddingVertical: 14,
        paddingHorizontal: 4
    },

    buttonPanelColumnView: {
        flexDirection: "row"
    },

    buttonPanelRowView: {
        flex: 1,
        flexDirection: "row"
    }
});
