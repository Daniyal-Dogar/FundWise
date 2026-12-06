
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import BalanceCard from "../../../components/BalanceCard";
import CustomHeader from "../../../components/CustomHeader";
import IconCard from "../../../components/IconCard";
import { accountList } from "../../../data/accountList";
export default function MiniAccountDetail() {
    const { id } = useLocalSearchParams();

    const accountId = Array.isArray(id) ? id[0] : id;

    const account = accountList.find(
        (item) => item.accNumber === accountId
    );

    if (!account) {
        return (
            <View style={styles.background}>
                <CustomHeader />
                <Text style={styles.errorText}>
                    Account not found.
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.background}>
            <CustomHeader />

            <BalanceCard
                type={"Mini Account"}
                name={account.name}
                balance={account.balance}
                accNumber={account.accNumber}
                statementOption={true}
            />

            <View style={styles.buttonPanelView}>
                <View style={styles.buttonPanelColumnView}>
                    <View style={styles.buttonPanelRowView}>
                        <IconCard
                            name={"money-bill-wave"}
                            tag={"Send Money"}
                            screen={"/screens/SendMoney"}
                        />
                    </View>

                    <View style={styles.buttonPanelRowView}>
                        <IconCard
                            name={"mobile-screen"}
                            tag={"Top Up"}
                            screen={"/screens/TopUp"}
                        />
                    </View>
                </View>

                <View style={styles.buttonPanelColumnView}>
                    <View style={styles.buttonPanelRowView}>
                        <IconCard
                            name={"file-lines"}
                            tag={"Pay Bills"}
                            screen={"/screens/PayBills"}
                        />
                    </View>

                    <View style={styles.buttonPanelRowView}>
                        <IconCard
                            name={"money-bill-transfer"}
                            tag={"Payments"}
                            screen={"/screens/Payments"}
                        />
                    </View>
                </View>

                <View style={styles.buttonPanelColumnView}>
                    <View style={styles.buttonPanelRowView}>
                        <IconCard
                            name={"credit-card"}
                            tag={"Card"}
                            screen={"/screens/Card"}
                        />
                    </View>

                    <View style={styles.buttonPanelRowView}>
                        <IconCard
                            name={"donate"}
                            tag={"Donate"}
                            screen={"/screens/Donate"}
                        />
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: "#f7f7f7"
    },

    budgetCard: {
        backgroundColor: "#ffffff",
        marginHorizontal: 10,
        marginTop: 5,
        padding: 15,
        borderRadius: 12
    },

    budgetLabel: {
        fontSize: 15,
        color: "#01555b"
    },

    budgetAmount: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#01555b",
        marginTop: 5
    },

    buttonPanelView: {
        flex: 1,
        paddingVertical: 20
    },

    buttonPanelColumnView: {
        flex: 1,
        flexDirection: "row"
    },

    buttonPanelRowView: {
        flex: 1,
        flexDirection: "row"
    },

    errorText: {
        fontSize: 18,
        color: "#01555b",
        textAlign: "center",
        marginTop: 30
    }
});
