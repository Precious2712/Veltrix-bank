
import {
  NETWORKS,
  type NetworkId,
} from "@/components/data/network";

import { NetworkTile } from "@/components/network/network-title";
import { SideNav } from "@/components/side-bar-drawer";
import { Colors } from "@/constants/theme";

import { Ionicons } from "@expo/vector-icons";

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
} from "react-native";

import { useAuth } from "@/useContext/useContext";
import { router } from "expo-router";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { HISTORY, STATUS } from "@/components/data/history";

const ACCENT = "#4A3DE0";
const SCREEN_PADDING = 20;
const TILE_GAP = 12;

type ThemeColors = (typeof Colors)[keyof typeof Colors];

export default function HomeScreen() {
  const [open, setOpen] = useState<boolean>(false);

  const { profileCompleted, veltrixId } = useAuth();

  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const colors: ThemeColors = Colors[isDark ? "dark" : "light"];

  const { width } = useWindowDimensions();

  const availableWidth =
    width - SCREEN_PADDING * 2 - TILE_GAP;

  const tileWidth = Math.min(
    240,
    Math.max(0, availableWidth / 2),
  );

  const handleSelectNetwork = (id: NetworkId) => {
    router.push({
      pathname: "/(provider)/network",
      params: { network: id },
    });
  };

  const handleNav = () => {
    setOpen(true);
  };



  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      
      <View
        pointerEvents="none"
        style={[
          styles.blob,
          {
            backgroundColor: isDark
              ? "rgba(99,102,241,0.12)"
              : "rgba(74,61,224,0.08)",
          },
        ]}
      />

      <SafeAreaView
        style={styles.safeArea}
        edges={["top", "bottom"]}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View style={styles.brandContainer}>
              <View style={styles.brandIcon}>
                <Ionicons
                  name="flash"
                  size={21}
                  color="#FFFFFF"
                />
              </View>

              <Pressable onPress={handleNav}>
                <Text
                  style={[
                    styles.brandName,
                    { color: colors.text },
                  ]}
                >
                  Veltrix
                </Text>

                <Text
                  style={[
                    styles.brandSubtitle,
                    {
                      color: colors.text,
                      opacity: 0.6,
                    },
                  ]}
                >
                  Your digital experience
                </Text>
              </Pressable>
            </View>

            <Pressable
              style={[
                styles.statusIcon,
                {
                  backgroundColor: isDark
                    ? "#24243A"
                    : "#F0EEFF",
                },
              ]}
            >
              <Ionicons
                name="notifications-outline"
                size={21}
                color={ACCENT}
              />
            </Pressable>
          </View>

          <View style={styles.welcomeSection}>
            <Text style={styles.eyebrow}>
              QUICK SERVICES
            </Text>

            <Text
              style={[
                styles.mainTitle,
                { color: colors.text },
              ]}
            >
              Which network are{"\n"}you topping up?
            </Text>

            <Text
              style={[
                styles.subtitle,
                {
                  color: colors.text,
                  opacity: 0.65,
                },
              ]}
            >
              Select your network to get started with
              airtime or data purchases.
            </Text>
          </View>

          
          <View style={styles.grid}>
            {NETWORKS.map((network, index) => (
              <NetworkTile
                key={network.id}
                network={network}
                width={tileWidth}
                index={index}
                onPress={() =>
                  handleSelectNetwork(network.id)
                }
              />
            ))}
          </View>

          
          <View style={styles.activitySection}>
            <View style={styles.activityHeader}>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: colors.text },
                ]}
              >
                Recent activity
              </Text>

              <Pressable>
                <Text style={styles.activityLabel}>
                  History
                </Text>
              </Pressable>
            </View>

            {HISTORY.length > 0 ? (
              <View
                style={[
                  styles.card,
                  {
                    backgroundColor: isDark
                      ? "#1C1C2A"
                      : "#FFFFFF",
                    borderColor: isDark
                      ? "#303044"
                      : "#EEEEF5",
                  },
                ]}
              >
                {HISTORY.map((item, index) => {
                  const st = STATUS[item.status];

                  return (
                    <View
                      key={item.id}
                      style={[
                        styles.row,
                        index > 0 && {
                          borderTopWidth:
                            StyleSheet.hairlineWidth,
                          borderTopColor: isDark
                            ? "#303044"
                            : "#EEEEF5",
                        },
                      ]}
                    >
                      
                      <View
                        style={[
                          styles.badge,
                          {
                            backgroundColor: item.color,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.badgeText,
                            {
                              color:
                                item.network === "MTN"
                                  ? "#1A1A1A"
                                  : "#FFFFFF",
                            },
                          ]}
                        >
                          {item.network === "9mobile"
                            ? "9m"
                            : item.network.slice(0, 1)}
                        </Text>
                      </View>

                      
                      <View style={styles.middle}>
                        <Text
                          style={[
                            styles.activityTitle,
                            { color: colors.text },
                          ]}
                          numberOfLines={1}
                        >
                          {item.network} {item.type}
                        </Text>

                        <Text
                          style={[
                            styles.sub,
                            {
                              color: colors.textSecondary,
                            },
                          ]}
                          numberOfLines={1}
                        >
                          {item.phone} • {item.detail}
                        </Text>

                        <Text
                          style={[
                            styles.sub,
                            {
                              color: colors.textSecondary,
                              opacity: 0.7,
                            },
                          ]}
                        >
                          {item.date}
                        </Text>
                      </View>

                      
                      <View style={styles.right}>
                        <Text
                          style={[
                            styles.amount,
                            { color: colors.text },
                          ]}
                        >
                          ₦
                          {item.amount.toLocaleString(
                            "en-NG",
                          )}
                        </Text>

                        <View style={styles.statusRow}>
                          <Ionicons
                            name={st.icon}
                            size={13}
                            color={st.color}
                          />

                          <Text
                            style={[
                              styles.statusText,
                              { color: st.color },
                            ]}
                          >
                            {st.label}
                          </Text>
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>
            ) : (
              
              <View
                style={[
                  styles.emptyActivity,
                  {
                    backgroundColor: isDark
                      ? "#1C1C2A"
                      : "#F7F7FC",
                    borderColor: isDark
                      ? "#303044"
                      : "#EEEEF5",
                  },
                ]}
              >
                <View
                  style={[
                    styles.activityIcon,
                    {
                      backgroundColor: isDark
                        ? "#292940"
                        : "#EBE9FF",
                    },
                  ]}
                >
                  <Ionicons
                    name="receipt-outline"
                    size={23}
                    color={ACCENT}
                  />
                </View>

                <Text
                  style={[
                    styles.emptyTitle,
                    { color: colors.text },
                  ]}
                >
                  No recent activity
                </Text>

                <Text
                  style={[
                    styles.emptySubtitle,
                    {
                      color: colors.textSecondary,
                    },
                  ]}
                >
                  Your airtime and data transactions
                  will appear here.
                </Text>
              </View>
            )}
          </View>

          
          <View style={styles.footer}>
            <Ionicons
              name="shield-checkmark-outline"
              size={15}
              color={colors.text}
            />

            <Text
              style={[
                styles.footerText,
                {
                  color: colors.text,
                  opacity: 0.55,
                },
              ]}
            >
              Secure and reliable transactions
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Side navigation */}
      <SideNav
        visible={open}
        onClose={() => setOpen(false)}
        backgroundColor={colors.background}
        textColor={colors.text}
        hasProfile={profileCompleted}
        veltrixId={veltrixId ?? undefined}
      />
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    overflow: "hidden",
    paddingBottom: 20,
  },

  safeArea: {
    flex: 1,
  },

  blob: {
    position: "absolute",
    right: -80,
    top: -90,
    width: 250,
    height: 250,
    borderRadius: 125,
  },

  content: {
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 12,
    paddingBottom: 36,
    gap: 26,
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  brandIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: ACCENT,
    alignItems: "center",
    justifyContent: "center",
  },

  brandName: {
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  brandSubtitle: {
    fontSize: 11,
    fontWeight: "500",
    marginTop: 2,
  },

  statusIcon: {
    width: 43,
    height: 43,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },

  // Welcome
  welcomeSection: {
    gap: 9,
  },

  eyebrow: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
    color: ACCENT,
  },

  mainTitle: {
    fontSize: 29,
    lineHeight: 36,
    fontWeight: "800",
    letterSpacing: -0.8,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    fontWeight: "500",
    maxWidth: 310,
  },

  // Network grid
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: TILE_GAP,
  },

  // Activity
  activitySection: {
    gap: 14,
  },

  activityHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
  },

  activityLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: ACCENT,
  },

  card: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 16,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
  },

  badge: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  badgeText: {
    fontSize: 15,
    fontWeight: "800",
  },

  middle: {
    flex: 1,
    gap: 2,
  },

  activityTitle: {
    fontSize: 14,
    fontWeight: "700",
  },

  sub: {
    fontSize: 11.5,
    fontWeight: "500",
  },

  right: {
    alignItems: "flex-end",
    gap: 4,
  },

  amount: {
    fontSize: 14,
    fontWeight: "800",
  },

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },

  statusText: {
    fontSize: 11,
    fontWeight: "700",
  },

  // Empty activity
  emptyActivity: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
    gap: 9,
  },

  activityIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 3,
  },

  emptyTitle: {
    fontSize: 15,
    fontWeight: "800",
  },

  emptySubtitle: {
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    maxWidth: 250,
  },

  // Footer
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 2,
  },

  footerText: {
    fontSize: 11,
    fontWeight: "500",
  },
});
