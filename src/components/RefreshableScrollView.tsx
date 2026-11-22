
import React from "react";
import {
    RefreshControl,
    ScrollView,
    type ScrollViewProps,
} from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "react-native";

type RefreshableScrollViewProps = ScrollViewProps & {
    refreshing: boolean;
    onRefresh: () => void;
    children: React.ReactNode;
};

export default function RefreshableScrollView({
    refreshing,
    onRefresh,
    children,
    ...scrollViewProps
}: RefreshableScrollViewProps) {
    const scheme = useColorScheme();
    const colors = Colors[scheme === "dark" ? "dark" : "light"];

    return (
        <ScrollView
            {...scrollViewProps}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    tintColor={scheme === "dark" ? "#9C96FF" : "#4A3DE0"}
                    colors={[scheme === "dark" ? "#9C96FF" : "#4A3DE0"]}
                    progressBackgroundColor={colors.backgroundElement}
                />
            }
        >
            {children}
        </ScrollView>
    );
}
