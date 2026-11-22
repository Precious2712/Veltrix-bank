
import { useCallback, useEffect, useState } from "react";

import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { getUserProfile } from "@/components/data/profile.service";
import type { ProfileResponse } from "@/components/data/profile.types";

import ProfileView from "@/components/profile-view";

export default function ProfilePage() {
    const [profile, setProfile] = useState<ProfileResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchProfile = useCallback(async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setIsLoading(true);
            }

            setError(null);

            const response = await getUserProfile();

            setProfile(response);
        } catch (err) {
            console.error("Profile fetch failed:", err);

            if (!isRefresh || !profile) {
                setError("Unable to load your profile. Please try again.");
            }
        } finally {
            setIsLoading(false);
            setRefreshing(false);
        }
    }, [profile]);

    useEffect(() => {
        void fetchProfile();
    }, [fetchProfile]);

    if (isLoading && !profile) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#4A3DE0" />
                <Text style={styles.message}>Loading profile...</Text>
            </View>
        );
    }

    if (error && !profile) {
        return (
            <View style={styles.center}>
                <Text style={styles.message}>{error}</Text>

                <Pressable
                    onPress={() => void fetchProfile()}
                    style={styles.retryButton}
                >
                    <Text style={styles.retryText}>Try again</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <ProfileView
            data={profile}
            refreshing={refreshing}
            onRefresh={() => void fetchProfile(true)}
        />
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
    },

    message: {
        marginTop: 12,
        fontSize: 14,
        textAlign: "center",
    },

    retryButton: {
        marginTop: 16,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
        backgroundColor: "#4F46E5",
    },

    retryText: {
        color: "#FFFFFF",
        fontWeight: "600",
    },
});
