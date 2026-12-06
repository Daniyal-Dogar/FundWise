import { StyleSheet, View } from "react-native";
import BalanceCard from "../../components/BalanceCard";
import CustomHeader from "../../components/CustomHeader";
import IconCard from "../../components/IconCard";

export default function mainAccount(){
    return (
        <View style={styles.background}>
            <CustomHeader/>
            <View>
                <BalanceCard type={"Main Account"} name={"Daniyal Mushtaq"} balance={"100,000"} accNumber={"1234567"} statementOption={true}></BalanceCard>
            </View>
            <View style={styles.buttonPanelView}>
                <View style={styles.buttonPanelColumnView}>
                    <View style={styles.buttonPanelRowView}>
                        <IconCard name={"money-bill-wave"} tag={"Send Money"} screen={"/screens/SendMoney"}></IconCard>
                    </View>
                    <View style={styles.buttonPanelRowView}>
                        <IconCard name={"mobile-screen"} tag={"Top Up"} screen={"/screens/TopUp"}></IconCard>
                    </View>
                </View>
                <View style={styles.buttonPanelColumnView}>
                    <View style={styles.buttonPanelRowView}>
                        <IconCard name={"file-lines"} tag={"Pay Bills"} screen={"/screens/PayBills"}></IconCard>
                    </View>
                    <View style={styles.buttonPanelRowView}>
                        <IconCard name={"money-bill-transfer"} tag={"Payments"} screen={"/screens/Payments"}></IconCard>
                    </View>
                </View>
                <View style={styles.buttonPanelColumnView}>
                    <View style={styles.buttonPanelRowView}>
                        <IconCard name={"credit-card"} tag={"Card"} screen={"/screens/Card"}></IconCard>
                    </View>
                    <View style={styles.buttonPanelRowView}>
                        <IconCard name={"donate"} tag={"Donate"} screen={"/screens/Donate"}></IconCard>
                    </View>
                </View>
            </View>
        </View>
    );
}
const styles=StyleSheet.create({
    background:{
        flex:1,
        backgroundColor:"#f7f7f7"
    },
    buttonPanelView:{
        flex:1,
        paddingVertical:20,
    },
    buttonPanelColumnView:{
        flex:1,
        flexDirection:"row"
    },
    buttonPanelRowView:{
        flex:1,
        flexDirection:"row"
    }

    
});