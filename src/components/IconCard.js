import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { router } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text } from "react-native";
export default function IconCard({name,tag,screen}){
        if (name==="donate") {
            return(
                <Pressable onPress={()=>router.push(screen)} style={styles.pressable}>
                <FontAwesome5 name={name} size={24} style={styles.icon}/>
                <Text style={styles.text}>{tag}</Text>
                </Pressable>
            );
        }
        else{
            return (
                <Pressable onPress={()=>router.push(screen)} style={styles.pressable}>
                <FontAwesome6 name={name} size={24} style={styles.icon}/>
                <Text style={styles.text}>{tag}</Text>
                </Pressable>
            );
        }
}
const styles=StyleSheet.create({
    pressable:{
        flex:1,
        backgroundColor:"#ffffff",
        justifyContent:"center",
        alignItems:"center",
        borderRadius:20,
        margin:10,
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
    icon:{
        fontSize:40,
        color:"#01555b",
    },
    text:{
        color:"#01555b",
    }
});