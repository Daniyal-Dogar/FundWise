import { router } from "expo-router";
import { useState } from "react";
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import AddAccountModal from "../../components/AddAccountModal";
import CustomHeader from "../../components/CustomHeader";
import MiniAccountCard from "../../components/miniAccountCard";
import { accountList } from "../../data/accountList";

export default function accounts(){
    const [addAccountVisible,setAddAccountVisible]=useState(false);
    return (
        <View style={styles.background}>
            <CustomHeader/>
            <View style={styles.topRow}>
                <Text style={styles.screenName}>Accounts</Text>
                <Pressable onPress={()=>setAddAccountVisible(true)} style={styles.createButton}><Text style={styles.buttonFont}>+ Add Account</Text></Pressable>
            </View>
            <View style={styles.balanceView}>
                <View style={styles.balanceSplit}>
                    <Text  style={styles.balanceText}>Allocated</Text>
                    <Text  style={styles.balance}>Rs 5000</Text>
                </View>
                <View style={styles.balanceSplit}>
                    <Text style={styles.balanceText}>Unallocated</Text>
                    <Text style={styles.balance}>Rs 1000000</Text>
                </View>
            </View>
            <FlatList
    data={accountList}
    numColumns={2}
    keyExtractor={(item) => item.accNumber}
    renderItem={({ item }) => (
        <MiniAccountCard
            accountsList={item}
            onPress={() =>
                router.push({
                    pathname: "/screens/miniAccountDetail/[id]",
                    params: { id: item.accNumber }
                })
            }
        />
    )}
/>
            <AddAccountModal visible={addAccountVisible} onClose={()=>{setAddAccountVisible(false)}} onAddAccount={(account)=>{console.log("Account Added",account)}}/>
        </View>
    );
}

const styles=StyleSheet.create({
    background:{
        flex:1,
        backgroundColor:"#f7f7f7",
        padding:10,
    },
    topRow:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
    },
    screenName:{
        fontSize:25,
        color:"#01555b",
        fontWeight:"bold"
    },
    createButton:{
        backgroundColor:"#01555b",
        margin:3,
        paddingHorizontal:11,
        paddingVertical:5,
        borderRadius:10,
    },
    buttonFont:{
        color:"#ffffff",
        fontSize:17,
    },
    balanceView:{
        flexDirection:"row",
    },
    balanceSplit:{
        flex:1,
        justifyContent:"center",
        padding:7,
        marginVertical:20,
        margin:7,
        backgroundColor:"#ffffff",
        borderRadius:10,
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
    balanceText:{
        color:"#01555b"
    },
    balance:{
        fontSize:25,
        fontWeight:"bold",
        color:"#01555b"
    },
});
