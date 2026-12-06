import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from "expo-router";


export default function tabLayout(){
    return (
        <Tabs screenOptions={{headerShown:false}}>
            <Tabs.Screen name={"index"} options={{tabBarLabel:"Home",tabBarLabelStyle:{color:"#01555b"},tabBarIcon:({focused})=>{if(focused){return (<Ionicons name="home" size={20} color="#01555b" />);} else {return (<Ionicons name="home-outline" size={20} color="#01555b" />);}}}}></Tabs.Screen>
            <Tabs.Screen name={"accounts"} options={{tabBarLabel:"Accounts",tabBarLabelStyle:{color:"#01555b"},tabBarIcon:({focused})=>{if(focused){return (<Ionicons name="wallet" size={20} color="#01555b" />);} else {return (<Ionicons name="wallet-outline" size={20} color="#01555b" />);}}}}></Tabs.Screen>
        </Tabs>
    );
    
}