
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import DialogHost from "../components/DialogHost";
import { BankingProvider } from "../context/bankingContext";
import { AuthProvider, useAuth } from "../context/authContext";
import { colors } from "../theme";
import { StatusBar } from "expo-status-bar";

function RootNavigator() {

    const {
        isLoggedIn,
        loading,
        touch
    } = useAuth();

    const segments = useSegments();

    const router = useRouter();

    const inAuthGroup = segments[0] === "(auth)";

    useEffect(() => {

        if (loading) return;

        if (!isLoggedIn && !inAuthGroup) {

            router.replace("/(auth)/Login");

        }

        if (isLoggedIn && inAuthGroup) {

            router.replace("/(tabs)");

        }

    }, [
        loading,
        isLoggedIn,
        inAuthGroup,
        router
    ]);

    if (
        loading ||
        (!isLoggedIn && !inAuthGroup) ||
        (isLoggedIn && inAuthGroup)
    ) {

        return null;

    }

    return (
        // Sees every touch without claiming it, to reset the idle timer
        <View
            style={styles.background}
            onStartShouldSetResponderCapture={() => {
                touch();
                return false;
            }}
        >
            <Stack
                screenOptions={{
                    headerStyle: {
                        backgroundColor: colors.background
                    },
                    headerTintColor: colors.primary,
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
                    name="screens/ReceiveMoney"
                    options={{ headerTitle: "Receive Money" }}
                />

                <Stack.Screen
                    name="screens/AccountForm"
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
            <BankingProvider>
                <RootNavigator />
            </BankingProvider>
            <DialogHost />
            <StatusBar style="dark" />
        </AuthProvider>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: colors.background
    }
});


