import React from "react";
import { Text, View } from "react-native";
import { Tabs, Redirect, usePathname } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useStore } from "../../state/store";
import { colors } from "../../components/ui";

const tabs = [
  { name: "index", title: "Home", icon: "home-outline", selectedIcon: "home" },
  {
    name: "journal",
    title: "Journal",
    icon: "book-outline",
    selectedIcon: "book",
  },
  {
    name: "trends",
    title: "Trends",
    icon: "stats-chart-outline",
    selectedIcon: "stats-chart",
  },
  {
    name: "resources",
    title: "Support",
    icon: "heart-outline",
    selectedIcon: "heart",
  },
  {
    name: "settings",
    title: "Settings",
    icon: "settings-outline",
    selectedIcon: "settings",
  },
] as const;

export default function TabLayout() {
  const { data } = useStore();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  if (!data.accepted && pathname !== "/resources")
    return <Redirect href="/consent" />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelPosition: "below-icon",
        tabBarStyle: {
          backgroundColor: colors.paper,
          borderTopColor: colors.line,
          height: 64 + Math.max(insets.bottom, 8),
          paddingTop: 6,
          paddingBottom: Math.max(insets.bottom, 8),
        },
        tabBarIconStyle: { width: 56, height: 34, marginBottom: 4 },
      }}
    >
      {tabs.map(({ name, title, icon, selectedIcon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarAccessibilityLabel: title,
            tabBarLabel: ({ focused }) => (
              <Text
                maxFontSizeMultiplier={1.3}
                style={{
                  color: focused ? colors.green : colors.muted,
                  fontSize: 11,
                  lineHeight: 15,
                  fontWeight: focused ? "700" : "400",
                }}
              >
                {title}
              </Text>
            ),
            tabBarIcon: ({ focused }) => (
              <View
                style={{
                  width: 52,
                  height: 32,
                  borderRadius: 16,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: focused ? colors.green : "transparent",
                }}
              >
                <Ionicons
                  name={focused ? selectedIcon : icon}
                  size={22}
                  color={focused ? colors.white : colors.muted}
                />
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
