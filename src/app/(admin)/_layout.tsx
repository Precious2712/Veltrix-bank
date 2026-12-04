
import { Stack } from "expo-router";

export default function AdminLayout() {
    return (
        <Stack
            screenOptions={{
                headerTintColor: "#6C4DFF",
            }}
        >
            <Stack.Screen
                name="authentication"
                options={{
                    title: "Authentication",
                }}
            />

            <Stack.Screen
                name="fund-wallet"
                options={{
                    title: "Fund-wallet",
                }}
            />

              <Stack.Screen
                name="wallet"
                options={{
                    title: "wallet",
                }}
            />


        </Stack>
    );
}
