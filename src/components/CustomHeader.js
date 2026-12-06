import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from "expo-router";
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/authContext';
import LogoutConfirmationModal from './LogoutConfirmationModal';
import ProfileModal from './ProfileModal';
export default function CustomHeader(){
    const [profileVisible, setProfileVisible] = useState(false);
    const [logoutConfirmationVisible,setLogoutConfirmationVisible]=useState(false);
    const {logout}=useAuth();
    return (
            <SafeAreaView style={styles.topView}>
                <View style={styles.topLeftIcon}>
                <Pressable onPress={()=>setProfileVisible(true)} style={styles.icons}>
                    <FontAwesome name="user-o" size={24} color="#01555b"/>
                </Pressable>
                </View>
                <View style={styles.topRightIcon}>
                <Pressable onPress={()=>router.push("/About")} style={styles.icons}>
                    <AntDesign name="info" size={24} color="#01555b" />
                </Pressable>
                <Pressable onPress={()=>setLogoutConfirmationVisible(true)} style={styles.icons}>
                    <AntDesign name="poweroff" size={24} color="#01555b" />
                </Pressable>
                </View>
                <ProfileModal visible={profileVisible} onClose={() => setProfileVisible(false)}/>
                <LogoutConfirmationModal visible={logoutConfirmationVisible} onClose={() => setLogoutConfirmationVisible(false)} onLogout={()=>logout()}/>
            </SafeAreaView>
    );
}
const styles=StyleSheet.create({
    topView:{
        flexDirection:"row",
        justifyContent:"space-between",
        width:"100%",
    },
    topLeftIcon:{
        flexDirection:"row",
        justifyContent:"flex-start",
        margin:10,
    },
    topRightIcon:{
        flexDirection:"row",
        justifyContent:"flex-end",
        margin:10,
    },
    icons:{
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:"#ffffff",
        width:35,
        height:35,
        borderRadius:999,
        margin:3,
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
    }
});