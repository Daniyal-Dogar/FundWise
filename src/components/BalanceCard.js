
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import StatementCard from "./StatementCard";

export default function BalanceCard({type,name,balance,accNumber,statementOption}){
    const [isHidden, setIsHidden] = useState(true);

    return (
        <View style={styles.view}>
            <Text style={[styles.AllText,styles.type,]}>{type}</Text>
            <Text style={[styles.AllText,styles.name]}>{name}</Text>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={[styles.AllText,styles.balance]}>
                    {isHidden ? "PKR ****" : `PKR ${balance}`}
                </Text>

                <Pressable onPress={() => setIsHidden(!isHidden)}>
                    <Ionicons
                        name={isHidden ? "eye-off" : "eye"}
                        size={22}
                        color="#ffffff"
                    />
                </Pressable>
            </View>

            <Text style={[styles.AllText,styles.accNumber]}>
                {isHidden ? "******"+accNumber.toString().slice(-4) : accNumber}
            </Text>

            {statementOption && <StatementCard />}
        </View>
    );
}

const styles=StyleSheet.create({
    view:{
        margin:10,
        paddingTop:4,
        backgroundColor:"#01555b",
        borderRadius:20,
    },
    type:{
        fontSize:20,
        marginTop:15,
        color:"#ffffffbd",
    },
    name:{
        fontSize:20,
    },
    balance:{
        fontSize:30,
    },
    accNumber:{
        fontSize:20,
        color:"#ffffff7a",
        marginBottom:15,
    },
    AllText:{
        color:"#ffffff",
        marginHorizontal:15,
        marginVertical:2,
    }
});
