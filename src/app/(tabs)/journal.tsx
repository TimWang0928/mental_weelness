import React, { useState } from "react";
import { Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import {
  Button,
  Card,
  colors,
  SampleBadge,
  ErrorText,
  Field,
  Header,
  Notice,
  Screen,
  styles,
} from "../../components/ui";
import { dayKey, prettyDate, uid } from "../../lib/model";
import { useStore } from "../../state/store";
export default function JournalScreen() {
  const { data, mutate, busy } = useStore();
  const { saved } = useLocalSearchParams();
  const [text, setText] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function save() {
    setError("");
    try {
      const row = data.journals.find((r) => r.id === editing);
      await mutate((r) =>
        r.saveJournal({
          id: editing ?? uid(),
          date: row?.date ?? dayKey(),
          text,
          updatedAt: new Date().toISOString(),
          demo: 0,
        }),
      );
      setText("");
      setEditing(null);
      setMessage("Your reflection has been saved on this device.");
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Could not save your reflection.",
      );
    }
  }
  async function remove(id: string) {
    try {
      await mutate((r) => r.deleteJournal(id));
      if (editing === id) {
        setText("");
        setEditing(null);
      }
      setDeleting(null);
      setMessage("Journal entry deleted.");
    } catch {
      setError("Could not delete this entry. Try again.");
    }
  }
  return (
    <Screen>
      <Header
        eyebrow="Your journal"
        title="Let the day unfold."
        subtitle="No perfect words needed. This space is yours."
      />
      {saved === "check-in" && (
        <Notice text="Check-in saved. Add a reflection, or skip to your trends." />
      )}
      <Notice text={message} />
      <Card tint={colors.pale}>
        <Text style={styles.title}>
          {editing ? "Revisit your reflection" : "What’s on your mind?"}
        </Text>
        <Field
          accessibilityLabel="Journal reflection"
          value={text}
          onChangeText={setText}
          placeholder="Today, I noticed…"
          multiline
          textAlignVertical="top"
          maxLength={4000}
          style={{ minHeight: 170, backgroundColor: colors.paper }}
        />
        <Text style={styles.caption}>
          {text.length}/4,000 characters · Optional
        </Text>
        <ErrorText text={error} />
        <Button
          title={
            busy ? "Saving…" : editing ? "Save changes" : "Save reflection"
          }
          disabled={busy || !text.trim()}
          onPress={() => void save()}
        />
        {editing && (
          <Button
            title="Cancel editing"
            secondary
            onPress={() => {
              setEditing(null);
              setText("");
            }}
          />
        )}
      </Card>
      <Button
        title={
          saved === "check-in"
            ? "Skip journal & see trends"
            : "See your weekly trends"
        }
        secondary
        onPress={() => router.push("/trends")}
      />
      <Text style={styles.title}>Past reflections</Text>
      {data.journals.length === 0 && (
        <Text style={styles.body}>
          A fresh page is waiting. Your saved reflections will appear here.
        </Text>
      )}
      {data.journals.map((row) => (
        <Card key={row.id}>
          <Text style={styles.label}>{prettyDate(row.date)}</Text>
          {row.demo === 1 && <SampleBadge />}
          <Text style={{ ...styles.body, color: colors.ink }}>{row.text}</Text>
          {deleting === row.id ? (
            <View style={styles.section}>
              <Text style={styles.body}>
                Delete this reflection from this device?
              </Text>
              <Button
                title="Delete reflection"
                danger
                disabled={busy}
                onPress={() => void remove(row.id)}
              />
              <Button
                title="Keep reflection"
                secondary
                onPress={() => setDeleting(null)}
              />
            </View>
          ) : (
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Button
                  title="Edit"
                  secondary
                  onPress={() => {
                    setEditing(row.id);
                    setText(row.text);
                    setError("");
                    setMessage("");
                  }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Button
                  title="Delete"
                  secondary
                  danger
                  onPress={() => setDeleting(row.id)}
                />
              </View>
            </View>
          )}
        </Card>
      ))}
    </Screen>
  );
}
