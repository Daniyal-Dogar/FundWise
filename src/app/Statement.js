import { FlatList, StyleSheet, Text, View } from "react-native";
import BalanceCard from "../components/BalanceCard";

export default function Statement(){
    return (
        <View style={styles.background}>
            <View>
                <BalanceCard type={"Main Account"} name={"Daniyal Mushtaq"} balance={"100,000"} accNumber={"1234567"} statementOption={false}></BalanceCard>
            </View>
            <FlatList data={[]} renderItem={({ item }) => <Text>{item}</Text>} ListEmptyComponent={()=>{return (<View style={{flex:1, alignItems:"center"}}><Text>No transactions to display</Text></View>);}}/>
        </View>
    );
}
const styles=StyleSheet.create({
    background:{
        flex:1,
        backgroundColor:"#f7f7f7"
    },    
});