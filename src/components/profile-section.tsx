import { StyleSheet, Text, View, } from "react-native";
import { SectionProps } from "./data/profile.types";

export function Section({ title, theme, children }: SectionProps) {
    return (
        <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.muted }]}>
                {title}
            </Text>

            <View
                style={[
                    styles.card,
                    {
                        backgroundColor: theme.card,
                        borderColor: theme.border,
                    },
                ]}
            >
                {children}
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    section: {
        marginTop: 24,
        paddingHorizontal: 20,
    },

    sectionTitle: {
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 1.2,
        marginBottom: 8,
        marginLeft: 4,
    },

    card: {
        borderRadius: 20,
        borderWidth: 1,
        paddingHorizontal: 16,
    },
});