// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { createClient } from "@supabase/supabase-js";

// const supabaseUrl = process.env.FUND_WISE_SUPABASE_PROJECT_URL;
// const supabasePublishableKey = process.env.FUND_WISE_SUPABASE_PUBLISHABLE_KEY;


// export const supabase = createClient(
//     supabaseUrl,
//     supabasePublishableKey,
//     {
//         auth: {
//             storage: AsyncStorage,
//             autoRefreshToken: true,
//             persistSession: true,
//             detectSessionInUrl: false,
//             flowType: "pkce"
//         }
//     }
// );
import { createClient } from "@supabase/supabase-js";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { createChunkedStorage } from "./chunkedStorage";

// SecureStore has no web support. On web, Supabase's default uses localStorage and survives server rendering.
const storage =
  Platform.OS === "web" ? undefined : createChunkedStorage(SecureStore);

const supabaseUrl =
  process.env.EXPO_PUBLIC_FUND_WISE_SUPABASE_PROJECT_URL;

const supabasePublishableKey =
  process.env.EXPO_PUBLIC_FUND_WISE_SUPABASE_PUBLISHABLE_KEY;

console.log("Supabase URL loaded:", !!supabaseUrl);
console.log("Supabase key loaded:", !!supabasePublishableKey);

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error("Supabase environment variables are missing.");
}

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey,
  {
    auth: {
      storage,
      // Server rendering on web has no window; a refresh timer there leaks memory on every request
      autoRefreshToken: typeof window !== "undefined",
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);