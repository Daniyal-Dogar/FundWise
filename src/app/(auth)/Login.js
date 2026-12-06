
import { router } from "expo-router";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../context/authContext";
export default function Login() {
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState({});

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

    const handleLogin = () => {
        if (!validate()) return;

        login();
        router.replace("/(tabs)");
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

                        <Text style={styles.label}>Email Address</Text>
                        <TextInput
                            style={[
                                styles.input,
                                errors.email && styles.inputError
                            ]}
                            placeholder="Enter your email"
                            placeholderTextColor="#999"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={(value) => {
                                setEmail(value);
                                setErrors(prev => ({ ...prev, email: "" }));
                            }}
                        />
                        {errors.email ? (
                            <Text style={styles.error}>{errors.email}</Text>
                        ) : null}

                        <Text style={styles.label}>Password</Text>
                        <TextInput
                            style={[
                                styles.input,
                                errors.password && styles.inputError
                            ]}
                            placeholder="Enter your password"
                            placeholderTextColor="#999"
                            secureTextEntry
                            value={password}
                            onChangeText={(value) => {
                                setPassword(value);
                                setErrors(prev => ({ ...prev, password: "" }));
                            }}
                        />
                        {errors.password ? (
                            <Text style={styles.error}>{errors.password}</Text>
                        ) : null}

                        <Pressable
                            style={styles.button}
                            onPress={handleLogin}
                        >
                            <Text style={styles.buttonText}>Login</Text>
                        </Pressable>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>
                                Don't have an account?
                            </Text>

                            <Pressable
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
        backgroundColor: "#f7f7f7"
    },
    container: {
        flexGrow: 1,
        justifyContent: "center",
        padding: 22
    },
    logoContainer: {
        alignItems: "center",
        marginBottom: 30
    },
    logo: {
        fontSize: 34,
        fontWeight: "bold",
        color: "#01555b"
    },
    subtitle: {
        color: "#777",
        marginTop: 5,
        fontSize: 14
    },
    card: {
        backgroundColor: "#ffffff",
        padding: 24,
        borderRadius: 18,
        elevation: 4,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 }
    },
    heading: {
        fontSize: 25,
        fontWeight: "bold",
        color: "#01555b"
    },
    description: {
        color: "#777",
        marginTop: 7,
        marginBottom: 25
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#333",
        marginBottom: 8,
        marginTop: 12
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        paddingHorizontal: 14,
        fontSize: 15,
        color: "#333",
        backgroundColor: "#fff"
    },
    inputError: {
        borderColor: "#dc3545"
    },
    error: {
        color: "#dc3545",
        fontSize: 12,
        marginTop: 5
    },
    button: {
        backgroundColor: "#01555b",
        height: 50,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 28
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold"
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 22
    },
    footerText: {
        color: "#666"
    },
    link: {
        color: "#01555b",
        fontWeight: "bold"
    }
});
