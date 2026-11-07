import React, { useState } from "react";
import { Text, View } from "react-native";
import { router, Redirect } from "expo-router";
import { activities, dayKey, moods } from "../lib/model";
import {
  Button,
  Card,
  Chip,
  ErrorText,
  Field,
  Header,
  Screen,
  styles,
} from "../components/ui";
import { useStore } from "../state/store";
export default function CheckInScreen() {
  const { data, mutate, busy } = useStore();
  const date = dayKey();
  const existing = data.checkIns.find((r) => r.date === date);
  const [mood, setMood] = useState(existing?.mood ?? 0);
  const [stress, setStress] = useState<number | null>(existing?.stress ?? null);
  const [sleep, setSleep] = useState(existing?.sleepHours?.toString() ?? "");
  const [activity, setActivity] = useState(existing?.activity ?? "");
  const [error, setError] = useState("");
  async function save() {
    setError("");
    try {
      const sleepHours =
        sleep.trim() === "" ? null : Number(sleep.replace(",", "."));
      await mutate((r) =>
        r.saveCheckIn({
          date,
          mood,
          stress,
          sleepHours,
          activity,
          updatedAt: new Date().toISOString(),
          demo: 0,
        }),
      );
      router.replace("/journal?saved=check-in");
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Your check-in could not be saved. Try again.",
      );
    }
  }
  if (!data.accepted) return <Redirect href="/consent" />;
  return (
    <Screen>
      <Button
        title="Back to Home"
        secondary
        onPress={() => router.replace("/")}
      />
      <Header
        eyebrow={`Daily check-in · ${date}`}
        title="Meet yourself here."
        subtitle="Only mood is required. The rest is yours to share or skip."
      />
      <Card>
        <Text style={styles.title}>How are you feeling?</Text>
        <Text style={styles.caption}>1 = very low · 5 = very good</Text>
        <View style={styles.wrap}>
          {moods.map((name, i) => (
            <Chip
              key={name}
              title={`${i + 1} · ${name}`}
              selected={mood === i + 1}
              onPress={() => setMood(i + 1)}
            />
          ))}
        </View>
      </Card>
      <Card>
        <Text style={styles.title}>How much stress today?</Text>
        <Text style={styles.caption}>
          Optional · 1 = very little · 5 = a lot
        </Text>
        <View style={styles.wrap}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Chip
              key={n}
              title={String(n)}
              selected={stress === n}
              onPress={() => setStress(stress === n ? null : n)}
            />
          ))}
        </View>
        <Chip
          title="Skip stress"
          selected={stress === null}
          onPress={() => setStress(null)}
        />
      </Card>
      <Card>
        <Text style={styles.title}>How did you sleep?</Text>
        <Text style={styles.caption}>Optional · Hours of sleep last night</Text>
        <Field
          accessibilityLabel="Hours of sleep"
          placeholder="e.g. 7.5"
          keyboardType="decimal-pad"
          value={sleep}
          onChangeText={setSleep}
          maxLength={5}
        />
      </Card>
      <Card>
        <Text style={styles.title}>One part of your day</Text>
        <Text style={styles.caption}>Optional · Tap again to clear</Text>
        <View style={styles.wrap}>
          {activities.map((name) => (
            <Chip
              key={name}
              title={name}
              selected={activity === name}
              onPress={() => setActivity(activity === name ? "" : name)}
            />
          ))}
        </View>
      </Card>
      <ErrorText text={error} />
      <Button
        title={
          busy ? "Saving…" : existing ? "Update check-in" : "Save check-in"
        }
        disabled={busy}
        onPress={() => void save()}
        icon="checkmark"
      />
      <Text style={styles.caption}>
        One check-in per day. Saving again updates today’s entry.
      </Text>
    </Screen>
  );
}
