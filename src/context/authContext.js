import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { AppState } from "react-native";
import { notify } from "../lib/dialogs";
import { isIdle } from "../lib/idle";
import { supabase } from "../lib/supabase";

const LAST_ACTIVE_KEY = "lastActiveAt";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [session, setSession] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const lastActive = useRef(0);

    const markActive = () => {
        lastActive.current = Date.now();
        AsyncStorage.setItem(LAST_ACTIVE_KEY, String(lastActive.current))
            .catch((error) => console.warn(error.message));
    };

    // Called on every touch. An expired session must not be revived by the touch itself.
    const touch = () => {
        if (session && isIdle(lastActive.current)) {
            logout();
        } else {
            markActive();
        }
    };

    // Log out after 2 idle minutes; timers pause in the background, so also check on return
    useEffect(() => {

        if (!session?.user) return;

        const check = () => {
            if (isIdle(lastActive.current)) logout();
        };

        const timer = setInterval(check, 1000);
        const subscription = AppState.addEventListener("change", (state) => {
            if (state === "active") check();
        });

        return () => {
            clearInterval(timer);
            subscription.remove();
        };

    }, [session?.user?.id]);

    // One device per account: leave when a newer sign-in has replaced this one
    useEffect(() => {

        if (!session?.user) return;

        let alive = true;

        const check = async () => {
            const { data } = await supabase.rpc("is_active_session");

            // Only a definite "false" signs out; being offline does not
            if (data === false && alive) {
                alive = false;
                await logout();
                notify("Signed Out", "Your account was signed in on another device.");
            }
        };

        check();
        // shortcut: polling, so up to 5s late; the database already refuses the old session at once
        const timer = setInterval(check, 5000);

        return () => {
            alive = false;
            clearInterval(timer);
        };

    }, [session?.user?.id]);

    useEffect(() => {

    const subscription = AppState.addEventListener(
        "change",
        (state) => {

            if (state === "active") {

                supabase.auth.startAutoRefresh();

            } else {

                supabase.auth.stopAutoRefresh();

            }

        }
    );

    return () => {
        subscription.remove();
    };

}, []);
    // Restore existing authentication session
    useEffect(() => {

        let alive = true;

        const restoreSession = async () => {

            const { data, error } =
                await supabase.auth.getSession();

            if (!alive) return;

            if (error) {
                console.warn(error.message);
            }

            let restored = data?.session ?? null;

            // The app may have been closed for longer than the idle limit
            if (restored) {
                lastActive.current = Number(await AsyncStorage.getItem(LAST_ACTIVE_KEY));

                if (isIdle(lastActive.current)) {
                    await logout();
                    restored = null;
                }
            }

            if (!alive) return;

            setSession(restored);
            setLoading(false);
        };

        restoreSession();

        // Listen for authentication changes
        const {
            data: { subscription }
        } = supabase.auth.onAuthStateChange(
            (_event, nextSession) => {

                setSession(nextSession);

                if (!nextSession) {
                    setProfile(null);
                }
            }
        );

        return () => {
            alive = false;
            subscription.unsubscribe();
        };

    }, []);

    // Load authenticated user's profile
    useEffect(() => {

        let cancelled = false;

        const loadProfile = async () => {

            if (!session?.user) {
                setProfile(null);
                return;
            }

            const { data, error } = await supabase
                .from("profiles")
                .select(
                    "id, full_name, phone, date_of_birth, created_at"
                )
                .eq("id", session.user.id)
                .maybeSingle();

            if (cancelled) return;

            if (error) {
                console.warn(
                    "Profile loading failed:",
                    error.message
                );
            }

            setProfile(data ?? null);
        };

        loadProfile();

        return () => {
            cancelled = true;
        };

    }, [session?.user?.id]);

    // Login
    const login = async (email, password) => {

        markActive();

        const result = await supabase.auth.signInWithPassword({
            email: email.trim().toLowerCase(),
            password
        });

        // End every other device's session
        if (!result.error) {
            await supabase.auth.signOut({ scope: "others" });
        }

        return result;

    };

    // Register
    const register = async ({
        name,
        email,
        phone,
        dob,
        password
    }) => {

        markActive();

        return await supabase.auth.signUp({

            email: email.trim().toLowerCase(),

            password,

            options: {
                data: {
                    full_name: name.trim(),
                    phone: phone.trim(),
                    date_of_birth: dob
                }
            }

        });

    };

    // Logout
    const logout = async () => {

        return await supabase.auth.signOut({
            scope: "local"
        });

    };

    return (

        <AuthContext.Provider
            value={{
                session,
                user: session?.user ?? null,
                profile,
                loading,

                isLoggedIn: !!session?.user,

                login,
                register,
                logout,
                touch
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}

export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;

}