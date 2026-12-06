import Feather from '@expo/vector-icons/Feather';
import { router } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text } from "react-native";
export default function StatementCard({}){
    return (
            <Pressable onPress={()=>{return router.push("/Statement")}} style={styles.pressable}>
            <Feather name="bar-chart" size={24} color="#01555b" style={{borderLeftWidth:2,borderBottomWidth:2,borderColor:"#01555b"}} />
            <Text style={styles.statementCard}> Statement</Text>
            </Pressable>
    );
}
const styles=StyleSheet.create({
    pressable:{
        flexDirection:"row",
        backgroundColor:"#ffffff",
        borderRadius:10,
        height:40,
        justifyContent:"center",
        alignItems:"center",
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
    statementCard:{
        fontSize:20,
        color:"#01555b",
    },
});