import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../context/authContext";
import { confirm } from "../lib/dialogs";
import IconButton from "./IconButton";
import ProfileModal from "./ProfileModal";
import { colors } from "../theme";

export default function CustomHeader() {
    const [profileVisible, setProfileVisible] = useState(false);
    const { logout } = useAuth();

    const askLogout = async () => {
        const ok = await confirm({
            title: "Log out",
            message: "Are you sure you want to log out?",
            confirmLabel: "Log out"
        });
        if (ok) logout();
    };

    return (
        <SafeAreaView style={styles.topView} edges={["top", "left", "right"]}>
            <IconButton label="Profile" onPress={() => setProfileVisible(true)}>
                <FontAwesome name="user-o" size={22} color={colors.primary} />
            </IconButton>
            <View style={styles.right}>
                <IconButton label="About FundWise" onPress={() => router.push("/About")}>
                    <AntDesign name="info" size={22} color={colors.primary} />
                </IconButton>
                <IconButton label="Log out" onPress={askLogout}>
                    <AntDesign name="poweroff" size={22} color={colors.primary} />
                </IconButton>
            </View>
            <ProfileModal visible={profileVisible} onClose={() => setProfileVisible(false)} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    topView: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        paddingHorizontal: 10,
        paddingVertical: 8
    },
    right: { flexDirection: "row", gap: 10 }
});
