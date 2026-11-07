import React, { useState } from "react";
import { Switch, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  Button,
  Card,
  colors,
  ErrorText,
  Header,
  Screen,
  styles,
} from "../components/ui";
import { useStore } from "../state/store";
export default function Consent() {
  const { mutate, busy } = useStore();
  const [summaries, setSummaries] = useState(true);
  const [error, setError] = useState("");
  async function choose(accepted: boolean) {
    try {
      await mutate((r) => r.consent(accepted, accepted && summaries));
      router.replace(accepted ? "/" : "/resources");
    } catch {
      setError("Your choice could not be saved. Please try again.");
    }
  }
  return (
    <Screen>
      <View
        style={{ height: 160, alignItems: "center", justifyContent: "center" }}
      >
        <View
          style={{
            height: 128,
            width: 128,
            borderRadius: 64,
            backgroundColor: colors.pale,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name="leaf-outline" size={64} color={colors.green} />
        </View>
      </View>
      <Header
        eyebrow="Mental Wellness"
        title={"A little space\nfor yourself."}
        subtitle="A private place to check in, reflect, and notice the small patterns in your days."
      />
      <Card>
        <Text style={styles.title}>Your pace. Your choice.</Text>
        <Text style={styles.body}>
          Your check-ins and journal are stored on this device. There is no
          account, cloud sync, or AI provider receiving your entries.
        </Text>
        <Text style={styles.body}>
          Mental Wellness supports personal reflection. It does not diagnose,
          provide therapy, or monitor emergencies.
        </Text>
        <Text style={styles.caption}>
          Local storage uses the device’s app storage, without separate database
          encryption. Device backups may include entries. You can export or
          delete your data in Settings.
        </Text>
      </Card>
      <Card tint={colors.pale}>
        <View style={styles.row}>
          <View style={{ flex: 1, gap: 5 }}>
            <Text style={styles.label}>Weekly reflections</Text>
            <Text style={styles.caption}>
              Optional summaries calculated from your check-ins. Change this any
              time.
            </Text>
          </View>
          <Switch
            accessibilityLabel="Weekly reflections"
            value={summaries}
            onValueChange={setSummaries}
            trackColor={{ true: colors.green }}
          />
        </View>
      </Card>
      <ErrorText text={error} />
      <Button
        title={busy ? "Saving…" : "Agree & get started"}
        disabled={busy}
        onPress={() => void choose(true)}
        icon="arrow-forward"
      />
      <Button
        title="Decline & find support"
        secondary
        disabled={busy}
        onPress={() => void choose(false)}
      />
      <Text style={{ ...styles.caption, textAlign: "center" }}>
        Made for adult students and early-career professionals.
      </Text>
    </Screen>
  );
}
