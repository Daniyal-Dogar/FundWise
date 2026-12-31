
import { router } from "expo-router";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../context/authContext";
import { notify } from "../../lib/dialogs";
import FormField from "../../components/FormField";
import { card as surface, colors } from "../../theme";
import Button from "../../components/Button";
export default function Login() {
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const validate = () => {
        let newErrors = {};

        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            newErrors.email = "Enter a valid email address";
        }

        if (!password.trim()) {
            newErrors.password = "Password is required";
        } else if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async () => {

    if (!validate()) return;

    try {

        setSubmitting(true);

        const { error } = await login(
            email,
            password
        );

        if (error) {

            notify(
                "Login Failed",
                "Unable to sign in. Check your email and password."
            );

            return;
        }

        router.replace("/(tabs)");

    } catch (error) {

        notify(
            "Error",
            "Something went wrong. Please try again."
        );

    } finally {

        setSubmitting(false);

    }

};

    return (
        <SafeAreaView style={styles.background}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.container}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.logoContainer}>
                        <Text style={styles.logo}>FundWise</Text>
                        <Text style={styles.subtitle}>
                            Manage your money smarter
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.heading}>Welcome Back</Text>
                        <Text style={styles.description}>
                            Login to your FundWise account
                        </Text>

                        <FormField
                            label="Email Address"
                            placeholder="Enter your email"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={(value) => {
                                setEmail(value);
                                setErrors(prev => ({ ...prev, email: "" }));
                            }}
                            error={errors.email}
                        />

                        <FormField
                            label="Password"
                            placeholder="Enter your password"
                            secureTextEntry
                            value={password}
                            onChangeText={(value) => {
                                setPassword(value);
                                setErrors(prev => ({ ...prev, password: "" }));
                            }}
                            error={errors.password}
                        />

                        <Button
                            label="Login"
                            onPress={handleLogin}
                            loading={submitting}
                            style={styles.button}
                        />

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>
                                Don't have an account?
                            </Text>

                            <Pressable
                                style={styles.linkButton}
                                accessibilityRole="link"
                                onPress={() => router.push("/(auth)/Register")}
                            >
                                <Text style={styles.link}> Register</Text>
                            </Pressable>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: colors.background
    },
    container: { flexGrow: 1, justifyContent: "center", padding: 18 },
    logoContainer: {
        alignItems: "center",
        marginBottom: 30
    },
    logo: {
        fontSize: 34,
        fontWeight: "bold",
        color: colors.primary
    },
    subtitle: {
        color: colors.muted,
        marginTop: 5,
        fontSize: 14
    },
    card: { ...surface, padding: 22 },
    heading: {
        fontSize: 25,
        fontWeight: "bold",
        color: colors.primary
    },
    description: {
        color: colors.muted,
        marginTop: 7,
        marginBottom: 25
    },
    button: { marginTop: 16 },
    footer: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 10 },
    linkButton: { minHeight: 44, justifyContent: "center", paddingHorizontal: 4 },
    footerText: {
        color: colors.muted
    },
    link: {
        color: colors.primary,
        fontWeight: "bold"
    }
});
