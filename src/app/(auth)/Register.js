import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
    Keyboard,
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
import { personName, phone as onlyPhone, PHONE } from "../../lib/input";
import FormField from "../../components/FormField";
import { card as surface, colors } from "../../theme";
import Button from "../../components/Button";
 
const MIN_AGE = 18;
const MAX_AGE = 120;
 
const yearsAgo = (years) => {
    const today = new Date();
    return new Date(today.getFullYear() - years, today.getMonth(), today.getDate());
};
 
// Date -> "DD/MM/YYYY"
const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    return `${day}/${month}/${date.getFullYear()}`;
};
 
// "DD/MM/YYYY" -> Date, or null if it is not a real calendar date
const parseDate = (text) => {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
    if (!match) return null;
 
    const [, day, month, year] = match.map(Number);
    const date = new Date(year, month - 1, day);
 
    const isReal =
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;
 
    return isReal ? date : null;
};
 
// Adds the slashes while the user types digits
const maskDate = (text) => {
    const digits = text.replace(/\D/g, "").slice(0, 8);
    return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)]
        .filter(Boolean)
        .join("/");
};
 
// One set of rules, used by both blur and submit
const getError = (field, values) => {
    const value = values[field];
 
    switch (field) {
        case "name":
            return value.trim() ? "" : "Name is required";
 
        case "email":
            if (!value.trim()) return "Email is required";
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
                ? ""
                : "Enter a valid email address";
 
        case "phone":
            if (!value.trim()) return "Phone number is required";
            return PHONE.test(value.trim())
                ? ""
                : "Enter a valid phone number";
 
        case "dob": {
            if (!value) return "Date of birth is required";
 
            const date = parseDate(value);
            if (!date) return "Enter a real date as DD/MM/YYYY";
            if (date > new Date()) return "Date of birth cannot be in the future";
            if (date > yearsAgo(MIN_AGE)) return `You must be at least ${MIN_AGE} years old`;
            if (date < yearsAgo(MAX_AGE)) return "Enter a valid year of birth";
            return "";
        }
 
        case "password":
            if (!value) return "Password is required";
            return value.length >= 8 ? "" : "Password must be at least 8 characters";
 
        case "confirmPassword":
            if (!value) return "Confirm your password";
            return value === values.password ? "" : "Passwords do not match";
 
        default:
            return "";
    }
};
 
export default function Register() {
    const { register } = useAuth();

    const [submitting, setSubmitting] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [dob, setDob] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
 
    const [errors, setErrors] = useState({});
    const [showPicker, setShowPicker] = useState(false);
    const [pickerDate, setPickerDate] = useState(yearsAgo(MIN_AGE));
 
    const dobRef = useRef(null);
    // Stops the blur check from running when focus moves to the calendar
    const openingPicker = useRef(false);
 
    const values = { name, email, phone, dob, password, confirmPassword };
 
    const validateField = (field, currentValues = values) => {
        setErrors(prev => ({ ...prev, [field]: getError(field, currentValues) }));
    };
 
    const handleBlur = (field) => {
        if (field === "dob" && openingPicker.current) {
            openingPicker.current = false;
            return;
        }
 
        validateField(field);
 
        // Keep the match message correct if the password changes later
        if (field === "password" && confirmPassword) {
            validateField("confirmPassword");
        }
    };
 
    const openPicker = () => {
        openingPicker.current = !!dobRef.current?.isFocused();
        Keyboard.dismiss();
        dobRef.current?.blur();
 
        const typed = parseDate(dob);
        const isInRange =
            typed && typed <= yearsAgo(MIN_AGE) && typed >= yearsAgo(MAX_AGE);
 
        setPickerDate(isInRange ? typed : yearsAgo(MIN_AGE));
        setShowPicker(true);
    };
 
    const selectDate = (date) => {
        const text = formatDate(date);
        setDob(text);
        validateField("dob", { ...values, dob: text });
        setShowPicker(false);
    };
 
    const cancelPicker = () => {
        setShowPicker(false);
        validateField("dob");
    };
 
    const handlePickerChange = (event, date) => {
        if (Platform.OS === "android") {
            if (event.type === "set" && date) selectDate(date);
            else cancelPicker();
        } else if (date) {
            // iOS: wait for the Done button
            setPickerDate(date);
        }
    };
 
    const handleRegister = async () => {

    const newErrors = {};

    Object.keys(values).forEach((field) => {

        const message = getError(field, values);

        if (message) {
            newErrors[field] = message;
        }

    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
        return;
    }

    try {

        setSubmitting(true);

        const { error } = await register({

            name,

            email,

            phone,

            dob: dob.split("/").reverse().join("-"), // no Date: UTC conversion shifts the day

            password

        });

        if (error) {

            notify(
                "Registration Failed",
                "Unable to create your account. Please check your details and try again."
            );

            return;
        }
        notify(
            "Registration Successful",
            "Your FundWise account has been created."
        );

    } catch (error) {

        notify(
            "Error",
            "Something went wrong. Please try again."
        );

    } finally {

        setSubmitting(false);

    }

};
 
    const renderInput = (label, value, setValue, error, options = {}) => (
        <FormField
            label={label}
            error={error}
            right={options.rightIcon}
            ref={options.inputRef}
            placeholder={options.placeholder || `Enter ${label.toLowerCase()}`}
            value={value}
            onChangeText={(text) => {
                setValue(options.format ? options.format(text) : text);
                setErrors(prev => ({ ...prev, [options.field]: "" }));
            }}
            onFocus={() => setShowPicker(false)}
            onBlur={() => handleBlur(options.field)}
            secureTextEntry={options.secure}
            keyboardType={options.keyboardType || "default"}
            autoCapitalize={options.autoCapitalize || "sentences"}
            maxLength={options.maxLength}
        />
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
                            { field: "name", format: personName, maxLength: 120 }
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
                                keyboardType: "phone-pad",
                                format: onlyPhone,
                                maxLength: 16
                            }
                        )}
 
                        {renderInput(
                            "Date of Birth", dob, setDob, errors.dob,
                            {
                                field: "dob",
                                placeholder: "DD/MM/YYYY",
                                keyboardType: "number-pad",
                                maxLength: 10,
                                format: maskDate,
                                inputRef: dobRef,
                                rightIcon: (
                                    <Pressable
                                        style={styles.iconButton}
                                        onPress={openPicker}
                                        accessibilityRole="button"
                                        accessibilityLabel="Choose date of birth from calendar"
                                    >
                                        <Ionicons name="calendar-outline" size={22} color={colors.primary} />
                                    </Pressable>
                                )
                            }
                        )}
 
                        {showPicker && (
                            <View>
                                <DateTimePicker
                                    value={pickerDate}
                                    mode="date"
                                    display={Platform.OS === "ios" ? "spinner" : "default"}
                                    themeVariant="light"
                                    minimumDate={yearsAgo(MAX_AGE)}
                                    maximumDate={yearsAgo(MIN_AGE)}
                                    onChange={handlePickerChange}
                                />
 
                                {Platform.OS === "ios" && (
                                    <View style={styles.pickerActions}>
                                        <Pressable onPress={cancelPicker} hitSlop={10}>
                                            <Text style={styles.footerText}>Cancel</Text>
                                        </Pressable>
                                        <Pressable onPress={() => selectDate(pickerDate)} hitSlop={10}>
                                            <Text style={styles.link}>Done</Text>
                                        </Pressable>
                                    </View>
                                )}
                            </View>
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
 
                        <Button
                            label="Register"
                            onPress={handleRegister}
                            loading={submitting}
                            style={styles.button}
                        />
 
                        <View style={styles.footer}>
                            <Text style={styles.footerText}>
                                Already have an account?
                            </Text>
 
                            <Pressable
                                style={styles.linkButton}
                                accessibilityRole="link"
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
        backgroundColor: colors.background
    },
    container: { flexGrow: 1, justifyContent: "center", padding: 18 },
    logoContainer: {
        alignItems: "center",
        marginBottom: 25
    },
    logo: {
        fontSize: 34,
        fontWeight: "bold",
        color: colors.primary
    },
    subtitle: {
        color: colors.muted,
        marginTop: 5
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
        marginBottom: 15
    },
    iconButton: { width: 48, height: 48, alignItems: "center", justifyContent: "center" },
    pickerActions: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 14,
        paddingVertical: 8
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
 