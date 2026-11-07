import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
export const colors = {
  ink: "#243D37",
  muted: "#64736C",
  paper: "#F7F7F0",
  white: "#FFFFFF",
  green: "#315E4B",
  pale: "#E5EDDF",
  line: "#DAE0D5",
  blush: "#F3E6DC",
  red: "#9B3D35",
};
export const styles = StyleSheet.create({
  heading: {
    color: colors.ink,
    fontSize: 36,
    lineHeight: 42,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    letterSpacing: -1,
  },
  title: { color: colors.ink, fontSize: 21, fontWeight: "600", lineHeight: 28 },
  body: { color: colors.muted, fontSize: 15, lineHeight: 23 },
  label: { color: colors.ink, fontSize: 14, fontWeight: "600", lineHeight: 21 },
  caption: { color: colors.muted, fontSize: 12, lineHeight: 19 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  wrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    color: colors.ink,
    padding: 15,
    fontSize: 16,
    minHeight: 52,
  },
  section: { gap: 12 },
});
export function Screen({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.paper }}
      edges={["top", "left", "right"]}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            padding: 24,
            paddingBottom: 40,
            gap: 24,
            maxWidth: 680,
            width: "100%",
            alignSelf: "center",
          }}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
export function Header({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <View style={{ gap: 12 }}>
      <View style={{ ...styles.row, justifyContent: "space-between" }}>
        <Text
          style={{ ...styles.caption, letterSpacing: 2, fontWeight: "700" }}
        >
          {eyebrow.toUpperCase()}
        </Text>
        {action}
      </View>
      <Text accessibilityRole="header" style={styles.heading}>
        {title}
      </Text>
      {subtitle && <Text style={styles.body}>{subtitle}</Text>}
    </View>
  );
}
export function Card({
  children,
  tint,
  style,
}: React.PropsWithChildren<{ tint?: string; style?: ViewStyle }>) {
  return (
    <View
      style={{
        backgroundColor: tint ?? colors.white,
        borderRadius: 22,
        padding: 21,
        borderWidth: 1,
        borderColor: colors.line,
        gap: 14,
        ...style,
      }}
    >
      {children}
    </View>
  );
}
export function Button({
  title,
  onPress,
  secondary,
  danger,
  disabled,
  icon,
}: {
  title: string;
  onPress: () => void;
  secondary?: boolean;
  danger?: boolean;
  disabled?: boolean;
  icon?: React.ComponentProps<typeof Ionicons>["name"];
}) {
  const foreground = secondary
    ? danger
      ? colors.red
      : colors.green
    : colors.white;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 52,
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        gap: 10,
        backgroundColor: secondary
          ? "transparent"
          : danger
            ? colors.red
            : colors.green,
        borderWidth: secondary ? 1 : 0,
        borderColor: danger ? colors.red : colors.line,
        opacity: disabled ? 0.45 : pressed ? 0.7 : 1,
      })}
    >
      {icon && <Ionicons name={icon} size={19} color={foreground} />}
      <Text
        style={{
          color: foreground,
          fontSize: 15,
          fontWeight: "600",
          textAlign: "center",
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}
export function Chip({
  title,
  selected,
  onPress,
}: {
  title: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={{
        paddingHorizontal: 15,
        paddingVertical: 13,
        minHeight: 46,
        borderRadius: 14,
        backgroundColor: selected ? colors.green : colors.white,
        borderWidth: 1,
        borderColor: selected ? colors.green : colors.line,
      }}
    >
      <Text
        style={{
          color: selected ? "white" : colors.ink,
          fontWeight: selected ? "600" : "400",
          fontSize: 14,
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}
export function Field(props: TextInputProps) {
  return (
    <TextInput
      placeholderTextColor={colors.muted}
      {...props}
      style={[styles.input, props.style]}
    />
  );
}
export function ErrorText({ text }: { text: string }) {
  return text ? (
    <Text
      accessibilityRole="alert"
      style={{ color: colors.red, fontSize: 14, lineHeight: 22 }}
    >
      {text}
    </Text>
  ) : null;
}
export function Notice({ text }: { text: string }) {
  return text ? (
    <Card tint={colors.pale}>
      <Text
        accessibilityLiveRegion="polite"
        style={{ ...styles.body, color: colors.ink }}
      >
        {text}
      </Text>
    </Card>
  ) : null;
}
export function SampleBadge() {
  return (
    <Text style={{ ...styles.caption, color: colors.green, fontWeight: "700" }}>
      SAMPLE ENTRY
    </Text>
  );
}
