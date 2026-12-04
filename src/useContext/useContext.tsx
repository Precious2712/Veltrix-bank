
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

import type { WalletData } from "@/components/data/wallet";
import { api } from "@/services/api";
import axios from "axios";



type CreateAccountResponse = {
    veltrixId: string;
    profileCompleted: boolean;
};

type SignInResponse = {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
};

type StoredUser = {
    veltrixId: string;
    profileCompleted: boolean;
};

type WalletResponse = {
    message: string;
    wallet: WalletData;
};

type AuthContextType = {
    veltrixId: string | null;
    profileCompleted: boolean;

    wallet: WalletData | null;
    fundWallet: (amount: number) => Promise<string>;

    isInitializing: boolean;
    isSubmitting: boolean;
    isSigningIn: boolean;
    isSigningOut: boolean;

    createAccount: (pin: string) => Promise<CreateAccountResponse>;
    signIn: (pin: string) => Promise<void>;
    signOut: () => Promise<void>;
    markProfileCompleted: () => Promise<void>;

    refreshWallet: () => Promise<void>;
    isRefreshingWallet: boolean;
};



const STORAGE_KEY = "@veltrix/user";

const VELTRIX_ID_KEY = "@veltrix/last-veltrix-id";


const ACCESS_TOKEN_KEY = "veltrix_access_token";
const REFRESH_TOKEN_KEY = "veltrix_refresh_token";
const TOKEN_EXPIRY_KEY = "veltrix_token_expiry";



const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [veltrixId, setVeltrixId] = useState<string | null>(null);
    const [profileCompleted, setProfileCompleted] = useState(false);

    const [wallet, setWallet] = useState<WalletData | null>(null);

    const [isInitializing, setIsInitializing] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSigningIn, setIsSigningIn] = useState(false);
    const [isSigningOut, setIsSigningOut] = useState(false);
    const [isRefreshingWallet, setIsRefreshingWallet] = useState(false);


    useEffect(() => {
        const loadUser = async () => {
            try {
                const [storedUser, savedVeltrixId] = await Promise.all([
                    AsyncStorage.getItem(STORAGE_KEY),
                    AsyncStorage.getItem(VELTRIX_ID_KEY),
                ]);

                if (storedUser) {
                    const user: StoredUser = JSON.parse(storedUser);

                    setProfileCompleted(user.profileCompleted);
                }

                if (savedVeltrixId) {
                    setVeltrixId(savedVeltrixId);
                } else if (storedUser) {

                    const user: StoredUser = JSON.parse(storedUser);

                    if (user.veltrixId) {
                        await AsyncStorage.setItem(
                            VELTRIX_ID_KEY,
                            user.veltrixId
                        );

                        setVeltrixId(user.veltrixId);
                    }
                }
            } catch (error) {
                console.error(
                    "Failed to restore user information:",
                    error
                );
            } finally {
                setIsInitializing(false);
            }
        };

        loadUser();
    }, []);



    const createAccount = useCallback(async (pin: string) => {
        try {
            setIsSubmitting(true);

            const response = await api.post<CreateAccountResponse>(
                "/users/create",
                {
                    password: pin,
                }
            );

            const data = response.data;

            const user: StoredUser = {
                veltrixId: data.veltrixId,
                profileCompleted: data.profileCompleted,
            };

            
            await AsyncStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(user)
            );

            await AsyncStorage.setItem(
                VELTRIX_ID_KEY,
                data.veltrixId
            );

            setVeltrixId(data.veltrixId);
            setProfileCompleted(data.profileCompleted);

            return data;
        } catch (error: unknown) {
            if (axios.isAxiosError<{ message?: string }>(error)) {
                throw new Error(
                    error.response?.data?.message ??
                    "Could not create account. Try again."
                );
            }

            throw error instanceof Error
                ? error
                : new Error("Network error. Check your connection.");
        } finally {
            setIsSubmitting(false);
        }
    }, []);


    const signIn = useCallback(
        async (pin: string) => {
            try {
                if (!veltrixId) {
                    throw new Error("No saved Veltrix ID found.");
                }

                setIsSigningIn(true);

                const response = await api.post<SignInResponse>(
                    "/auth/sign-in",
                    {
                        veltrixId,
                        password: pin,
                    }
                );

                const {
                    accessToken,
                    refreshToken,
                    expiresIn,
                } = response.data;

                await SecureStore.setItemAsync(
                    ACCESS_TOKEN_KEY,
                    accessToken
                );

                await SecureStore.setItemAsync(
                    REFRESH_TOKEN_KEY,
                    refreshToken
                );

                const expiryTime = Date.now() + expiresIn * 1000;

                await SecureStore.setItemAsync(
                    TOKEN_EXPIRY_KEY,
                    String(expiryTime)
                );

            } catch (error: unknown) {
                if (axios.isAxiosError<{ message?: string }>(error)) {
                    throw new Error(
                        error.response?.data?.message ??
                        "Login failed. Check your details."
                    );
                }

                throw error instanceof Error
                    ? error
                    : new Error("Network error. Check your connection.");
            } finally {
                setIsSigningIn(false);
            }
        },
        [veltrixId]
    );


    const fundWallet = useCallback(async (amount: number): Promise<string> => {
        try {
            const response = await api.put<WalletResponse>(
                "/wallet/fund",
                { amount }
            );

            const data = response.data;

            if (
                !data.wallet ||
                typeof data.wallet.balance !== "number" ||
                typeof data.wallet.totalFunded !== "number"
            ) {
                throw new Error("Invalid wallet response from server.");
            }

            setWallet(data.wallet);

            return data.message;
        } catch (error: unknown) {
            if (axios.isAxiosError<{ message?: string }>(error)) {
                throw new Error(
                    error.response?.data?.message ??
                    "Could not fund wallet. Try again."
                );
            }

            throw error instanceof Error
                ? error
                : new Error("Network error. Check your connection.");
        }
    }, []);


    const signOut = useCallback(async () => {
        if (isSigningOut) return;

        setIsSigningOut(true);

        try {
            await Promise.all([
                SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
                SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
                SecureStore.deleteItemAsync(TOKEN_EXPIRY_KEY),

                
                AsyncStorage.removeItem(STORAGE_KEY),
            ]);

            setProfileCompleted(false);
            setWallet(null);

        } catch (error) {
            console.error("Local sign-out failed:", error);
            throw error;
        } finally {
            setIsSigningOut(false);
        }
    }, [isSigningOut]);

  

    const markProfileCompleted = useCallback(async () => {
        setProfileCompleted(true);

        try {
            const storedUser = await AsyncStorage.getItem(STORAGE_KEY);

            if (storedUser) {
                const user: StoredUser = JSON.parse(storedUser);

                await AsyncStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify({
                        ...user,
                        profileCompleted: true,
                    })
                );
            }
        } catch (error) {
            console.error(
                "Failed to update profile status:",
                error
            );
        }
    }, []);



    const refreshWallet = useCallback(async (): Promise<void> => {
        try {
            setIsRefreshingWallet(true);

            const response = await api.get<WalletResponse>("/wallet");

            setWallet(response.data?.wallet);
        } catch (error: unknown) {
            if (axios.isAxiosError<{ message?: string }>(error)) {
                throw new Error(
                    error.response?.data?.message ??
                    "Could not refresh wallet balance."
                );
            }

            throw error instanceof Error
                ? error
                : new Error("Network error. Check your connection.");
        } finally {
            setIsRefreshingWallet(false);
        }
    }, []);



    return (
        <AuthContext.Provider
            value={{
                veltrixId,
                profileCompleted,

                wallet,
                fundWallet,

                isInitializing,
                isSubmitting,
                isSigningIn,
                isSigningOut,

                createAccount,
                signIn,
                signOut,
                markProfileCompleted,

                refreshWallet,
                isRefreshingWallet,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}



export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    return context;
}
