import React from "react";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ActivityIndicator, Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import { StoreProvider, useStore } from "../state/store";
import { Button, colors, Screen, styles } from "../components/ui";
function Navigation() {
  const { ready, error, retry } = useStore();
  if (error)
    return (
      <Screen>
        <Text style={styles.title}>Your entries stay yours</Text>
        <Text style={styles.body}>{error}</Text>
        <Button title="Try again" onPress={retry} />
      </Screen>
    );
  if (!ready)
    return (
      <Screen>
        <ActivityIndicator color={colors.green} />
        <Text style={styles.body}>Opening your journal…</Text>
      </Screen>
    );
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.paper },
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="consent" />
      <Stack.Screen name="check-in" options={{ presentation: "modal" }} />
    </Stack>
  );
}
export default function Layout() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <StatusBar style="dark" />
        <Navigation />
      </StoreProvider>
    </SafeAreaProvider>
  );
}
