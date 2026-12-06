
import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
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

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [errors, setErrors] = useState({});

    const validate = () => {
        let newErrors = {};

        if (!name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            newErrors.email = "Enter a valid email address";
        }

        if (!phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (!/^\+?[0-9]{10,15}$/.test(phone.trim())) {
            newErrors.phone = "Enter a valid phone number";
        }

        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = "Confirm your password";
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = () => {
        if (!validate()) return;

        Alert.alert(
            "Registration Successful",
            "Your information is valid. You can now login.",
            [
                {
                    text: "Continue",
                    onPress: () => router.replace("/(auth)/Login")
                }
            ]
        );
    };

    const renderInput = (
        label,
        value,
        setValue,
        error,
        options = {}
    ) => (
        <View>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={[
                    styles.input,
                    error && styles.inputError
                ]}
                placeholder={options.placeholder || `Enter ${label.toLowerCase()}`}
                placeholderTextColor="#999"
                value={value}
                onChangeText={(text) => {
                    setValue(text);
                    setErrors(prev => ({ ...prev, [options.field]: "" }));
                }}
                secureTextEntry={options.secure}
                keyboardType={options.keyboardType || "default"}
                autoCapitalize={options.autoCapitalize || "sentences"}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
    );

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
                            Create your account
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.heading}>Create Account</Text>
                        <Text style={styles.description}>
                            Join FundWise and manage your finances
                        </Text>

                        {renderInput(
                            "Full Name", name, setName, errors.name,
                            { field: "name" }
                        )}

                        {renderInput(
                            "Email Address", email, setEmail, errors.email,
                            {
                                field: "email",
                                keyboardType: "email-address",
                                autoCapitalize: "none"
                            }
                        )}

                        {renderInput(
                            "Phone Number", phone, setPhone, errors.phone,
                            {
                                field: "phone",
                                keyboardType: "phone-pad"
                            }
                        )}

                        {renderInput(
                            "Password", password, setPassword, errors.password,
                            { field: "password", secure: true }
                        )}

                        {renderInput(
                            "Confirm Password",
                            confirmPassword,
                            setConfirmPassword,
                            errors.confirmPassword,
                            { field: "confirmPassword", secure: true }
                        )}

                        <Pressable
                            style={styles.button}
                            onPress={handleRegister}
                        >
                            <Text style={styles.buttonText}>Register</Text>
                        </Pressable>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>
                                Already have an account?
                            </Text>

                            <Pressable
                                onPress={() => router.replace("/(auth)/Login")}
                            >
                                <Text style={styles.link}> Login</Text>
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
        marginBottom: 25
    },
    logo: {
        fontSize: 34,
        fontWeight: "bold",
        color: "#01555b"
    },
    subtitle: {
        color: "#777",
        marginTop: 5
    },
    card: {
        backgroundColor: "#fff",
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
        marginBottom: 15
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#333",
        marginBottom: 8,
        marginTop: 12
    },
    input: {
        height: 48,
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
