
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { AuthProvider, useAuth } from "../context/authContext";

function RootNavigator() {
    const { isLoggedIn } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    const inAuthGroup = segments[0] === "(auth)";

    useEffect(() => {
        if (!isLoggedIn && !inAuthGroup) {
            router.replace("/(auth)/Login");
        }
    }, [isLoggedIn, inAuthGroup, router]);

    // Prevent protected screens from appearing before redirect
    if (!isLoggedIn && !inAuthGroup) {
        return null;
    }

    return (
        <View style={styles.background}>
            <Stack
                screenOptions={{
                    headerStyle: {
                        backgroundColor: "#f7f7f7"
                    },
                    headerTintColor: "#01555b",
                    headerTitleStyle: {
                        fontSize: 20,
                        fontWeight: "bold"
                    }
                }}
            >
                <Stack.Screen
                    name="(auth)"
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="(tabs)"
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="About"
                />

                <Stack.Screen
                    name="Statement"
                    options={{ headerTitle: "Account Statement" }}
                />

                <Stack.Screen
                    name="screens/SendMoney"
                    options={{ headerTitle: "Send Money" }}
                />

                <Stack.Screen
                    name="screens/TopUp"
                    options={{ headerTitle: "Top Up" }}
                />

                <Stack.Screen
                    name="screens/PayBills"
                    options={{ headerTitle: "Pay Bills" }}
                />

                <Stack.Screen
                    name="screens/Payments"
                    options={{ headerTitle: "Payments" }}
                />

                <Stack.Screen
                    name="screens/Card"
                    options={{ headerTitle: "Card" }}
                />

                <Stack.Screen
                    name="screens/Donate"
                    options={{ headerTitle: "Donate" }}
                />

                <Stack.Screen
                    name="screens/miniAccountDetail/[id]"
                    options={{ headerShown: false }}
                />
            </Stack>
        </View>
    );
}

export default function RootLayout() {
    return (
        <AuthProvider>
            <RootNavigator />
        </AuthProvider>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: "#f7f7f7"
    }
});
