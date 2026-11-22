import { StyleSheet, Text, View } from "react-native";
import { RowProps } from "./data/profile.types";

export function Row({ icon, label, value, theme, last }: RowProps) {
    return (
        <View
            style={[
                styles.row,
                !last && {
                    borderBottomWidth: StyleSheet.hairlineWidth,
                    borderBottomColor: theme.border,
                },
            ]}
        >
            <View
                style={[
                    styles.rowIcon,
                    { backgroundColor: theme.accentSoft },
                ]}
            >
                <Text style={styles.rowIconText}>{icon}</Text>
            </View>

            <View style={styles.rowBody}>
                <Text style={[styles.rowLabel, { color: theme.muted }]}>
                    {label}
                </Text>

                <Text style={[styles.rowValue, { color: theme.text }]}>
                    {value}
                </Text>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 14,
    },

    rowIcon: {
        width: 38,
        height: 38,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 14,
    },

    rowIconText: {
        fontSize: 17,
    },

    rowBody: {
        flex: 1,
    },

    rowLabel: {
        fontSize: 12,
        fontWeight: "600",
        marginBottom: 2,
    },

    rowValue: {
        fontSize: 15,
        fontWeight: "600",
        lineHeight: 21,
    },

});


