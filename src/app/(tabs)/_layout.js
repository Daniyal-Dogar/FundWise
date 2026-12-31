import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { colors } from "../../theme";

const icon = (name) => ({ focused, color }) => (
    <Ionicons name={focused ? name : `${name}-outline`} size={20} color={color} />
);

export default function tabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.muted,
                tabBarLabelStyle: { fontWeight: "600" }
            }}
        >
            <Tabs.Screen name={"index"} options={{ tabBarLabel: "Home", tabBarIcon: icon("home") }} />
            <Tabs.Screen name={"accounts"} options={{ tabBarLabel: "Accounts", tabBarIcon: icon("wallet") }} />
        </Tabs>
    );
}
