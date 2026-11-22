
import {
    StyleSheet,
    Text,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import RefreshableScrollView from "./RefreshableScrollView";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "react-native";

import type { ProfileResponse, ProfileTheme } from "./data/profile.types";
import { Section } from "./profile-section";
import { Row } from "./profile-section-row";

const MONTHS = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

type ProfileViewProps = {
    data: ProfileResponse | null;
    refreshing: boolean;
    onRefresh: () => void;
};

const val = (value?: string | null) => {
    return value && String(value).trim()
        ? String(value).trim()
        : "—";
};

const formatDate = (iso?: string) => {
    if (!iso) return "—";

    const date = new Date(iso);

    if (isNaN(date.getTime())) return "—";

    return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
};

export default function ProfileView({
    data,
    refreshing,
    onRefresh,
}: ProfileViewProps) {
    const scheme = useColorScheme();
    const isDark = scheme === "dark";

    const colors = Colors[isDark ? "dark" : "light"];

    const accent = isDark ? "#9C96FF" : "#4A3DE0";

    const theme: ProfileTheme = {
        bg: colors.background,
        text: colors.text,
        card: colors.backgroundElement,
        border: colors.backgroundSelected,
        muted: colors.textSecondary,
        accent,
        accentSoft: isDark
            ? "rgba(156,150,255,0.15)"
            : "rgba(74,61,224,0.10)",
    };

    const p = data?.profile;

    const first = p?.firstname ?? "";
    const last = p?.lastname ?? "";

    const fullName =
        [first, last].filter(Boolean).join(" ") || "Unnamed user";

    const initials =
        ((first[0] || "") + (last[0] || "")).toUpperCase() || "?";

    const location = p
        ? [p.state, p.country].filter(Boolean).join(", ")
        : "";

    return (
        <SafeAreaView
            edges={["bottom"]}
            style={[styles.box, { backgroundColor: theme.bg }]}
        >
            <RefreshableScrollView
                refreshing={refreshing}
                onRefresh={onRefresh}
                style={{ flex: 1, backgroundColor: theme.bg }}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {!p ? (
                    <View style={styles.empty}>
                        <Text style={{ color: theme.muted }}>
                            Profile information is unavailable.
                        </Text>
                    </View>
                ) : (
                    <>
                        <View style={[styles.header, { backgroundColor: accent }]}>
                            <View style={styles.bubbleA} />
                            <View style={styles.bubbleB} />

                            <View style={styles.avatarRing}>
                                <View
                                    style={[
                                        styles.avatar,
                                        { backgroundColor: theme.card },
                                    ]}
                                >
                                    <Text style={[styles.avatarText, { color: accent }]}>
                                        {initials}
                                    </Text>
                                </View>
                            </View>

                            <Text style={styles.name}>{fullName}</Text>

                            {!!p.occupation && (
                                <View style={styles.pill}>
                                    <Text style={styles.pillText}>
                                        {p.occupation}
                                    </Text>
                                </View>
                            )}

                            {!!location && (
                                <Text style={styles.headerLocation}>
                                    📍 {location}
                                </Text>
                            )}
                        </View>

                        <View
                            style={[
                                styles.idCard,
                                {
                                    backgroundColor: theme.card,
                                    borderColor: theme.border,
                                },
                            ]}
                        >
                            <View>
                                <Text style={[styles.idLabel, { color: theme.muted }]}>
                                    VELTRIX ID
                                </Text>

                                <Text style={[styles.idValue, { color: theme.text }]}>
                                    {val(p.veltrixId)}
                                </Text>
                            </View>

                            <View style={[styles.badge, { backgroundColor: theme.accentSoft }]}>
                                <Text style={[styles.badgeText, { color: accent }]}>
                                    ● Active
                                </Text>
                            </View>
                        </View>

                        <Section title="PERSONAL" theme={theme}>
                            <Row
                                icon="👤"
                                label="First name"
                                value={val(p.firstname)}
                                theme={theme}
                            />

                            <Row
                                icon="🪪"
                                label="Middle name"
                                value={val(p.middlename)}
                                theme={theme}
                            />

                            <Row
                                icon="👥"
                                label="Last name"
                                value={val(p.lastname)}
                                theme={theme}
                            />

                            <Row
                                icon="💼"
                                label="Occupation"
                                value={val(p.occupation)}
                                theme={theme}
                                last
                            />
                        </Section>

                        <Section title="LOCATION" theme={theme}>
                            <Row
                                icon="🌍"
                                label="Country"
                                value={val(p.country)}
                                theme={theme}
                            />

                            <Row
                                icon="🏙️"
                                label="State / City"
                                value={val(p.state)}
                                theme={theme}
                            />

                            <Row
                                icon="🏠"
                                label="Address"
                                value={val(p.address)}
                                theme={theme}
                                last
                            />
                        </Section>

                        <Section title="ACCOUNT" theme={theme}>
                            <Row
                                icon="📅"
                                label="Member since"
                                value={formatDate(p.createdAt)}
                                theme={theme}
                            />

                            <Row
                                icon="🔄"
                                label="Last updated"
                                value={formatDate(p.updatedAt)}
                                theme={theme}
                                last
                            />
                        </Section>
                    </>
                )}
            </RefreshableScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    box: {
        flex: 1,
    },

    content: {
        flexGrow: 1,
        paddingBottom: 40,
    },

    empty: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
    },

    header: {
        alignItems: "center",
        paddingTop: 36,
        paddingBottom: 56,
        borderBottomLeftRadius: 36,
        borderBottomRightRadius: 36,
        overflow: "hidden",
    },

    bubbleA: {
        position: "absolute",
        top: -50,
        right: -40,
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: "rgba(255,255,255,0.12)",
    },

    bubbleB: {
        position: "absolute",
        bottom: -60,
        left: -50,
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: "rgba(255,255,255,0.08)",
    },

    avatarRing: {
        padding: 4,
        borderRadius: 60,
        backgroundColor: "rgba(255,255,255,0.35)",
        marginBottom: 14,
    },

    avatar: {
        width: 96,
        height: 96,
        borderRadius: 48,
        alignItems: "center",
        justifyContent: "center",
    },

    avatarText: {
        fontSize: 34,
        fontWeight: "800",
        letterSpacing: 1,
    },

    name: {
        fontSize: 24,
        fontWeight: "800",
        color: "#FFFFFF",
        textAlign: "center",
        paddingHorizontal: 20,
    },

    pill: {
        marginTop: 10,
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: "rgba(255,255,255,0.22)",
    },

    pillText: {
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "600",
    },

    headerLocation: {
        marginTop: 10,
        color: "rgba(255,255,255,0.9)",
        fontSize: 13,
    },

    idCard: {
        marginHorizontal: 20,
        marginTop: -30,
        padding: 18,
        borderRadius: 20,
        borderWidth: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 6 },
        elevation: 4,
    },

    idLabel: {
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 1.2,
    },

    idValue: {
        fontSize: 20,
        fontWeight: "800",
        marginTop: 4,
        letterSpacing: 0.5,
    },

    badge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 14,
    },

    badgeText: {
        fontSize: 12,
        fontWeight: "700",
    },
});
