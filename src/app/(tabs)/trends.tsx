import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import {
  Button,
  Card,
  Chip,
  colors,
  SampleBadge,
  Header,
  Screen,
  styles,
} from "../../components/ui";
import { daysBack, prettyDate } from "../../lib/model";
import { weeklyInsights } from "../../lib/insights";
import { useStore } from "../../state/store";
export default function Trends() {
  const { data } = useStore();
  const [metric, setMetric] = useState<"mood" | "stress" | "sleepHours">(
    "mood",
  );
  const [expanded, setExpanded] = useState<number | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const dates = daysBack(14);
  const visible = data.checkIns.filter((r) => dates.includes(r.date));
  const insights = weeklyInsights(data.checkIns, data.summaries);
  const chosen = visible.find((r) => r.date === selected);
  const maximum = metric === "sleepHours" ? 24 : 5;
  return (
    <Screen>
      <Header
        eyebrow="Weekly trends"
        title={"Small moments.\nA bigger picture."}
        subtitle="Notice your patterns with curiosity. Every point comes from a check-in you recorded."
      />
      <Card>
        <View style={{ ...styles.row, justifyContent: "space-between" }}>
          <Text style={styles.title}>The last 14 days</Text>
          <Text style={styles.caption}>{visible.length} entries</Text>
        </View>
        <View style={styles.wrap}>
          {(["mood", "stress", "sleepHours"] as const).map((key) => (
            <Chip
              key={key}
              title={
                key === "sleepHours"
                  ? "Sleep"
                  : key === "mood"
                    ? "Mood"
                    : "Stress"
              }
              selected={key === metric}
              onPress={() => {
                setMetric(key);
                setSelected(null);
              }}
            />
          ))}
        </View>
        <Text style={styles.caption}>
          {metric === "sleepHours"
            ? "Sleep hours · scale 0–24"
            : `${metric === "mood" ? "Mood" : "Stress"} · scale 1–5`}{" "}
          · Tap a day for details
        </Text>
        <View
          style={{
            height: 150,
            flexDirection: "row",
            alignItems: "flex-end",
            gap: 5,
            paddingTop: 10,
          }}
        >
          {dates.map((date) => {
            const row = visible.find((r) => r.date === date);
            const value = row?.[metric];
            return (
              <Pressable
                key={date}
                onPress={() => setSelected(date)}
                accessibilityRole="button"
                accessibilityLabel={`${date}, ${metric}: ${value ?? "not recorded"}`}
                style={{
                  flex: 1,
                  height: "100%",
                  justifyContent: "flex-end",
                  minWidth: 8,
                }}
              >
                <View
                  style={{
                    height:
                      value === null || value === undefined
                        ? 3
                        : Math.max(5, (value / maximum) * 130),
                    backgroundColor:
                      selected === date
                        ? "#B47150"
                        : value === null || value === undefined
                          ? colors.line
                          : colors.green,
                    borderRadius: 5,
                  }}
                />
              </Pressable>
            );
          })}
        </View>
        <View style={{ ...styles.row, justifyContent: "space-between" }}>
          <Text style={styles.caption}>{prettyDate(dates[0])}</Text>
          <Text style={styles.caption}>{prettyDate(dates[13])}</Text>
        </View>
        {selected && (
          <Text style={styles.body}>
            {prettyDate(selected)} · {chosen?.[metric] ?? "Not recorded"}
            {metric === "sleepHours" && chosen?.[metric] !== null && chosen
              ? " hours"
              : ""}
          </Text>
        )}
        {visible.some((r) => r.demo) && <SampleBadge />}
        {visible.length === 0 && (
          <Text style={styles.body}>
            Your chart starts with your first check-in. Missing days stay blank.
          </Text>
        )}
      </Card>
      <Text style={styles.title}>This week’s reflections</Text>
      <Text style={styles.caption}>
        Calculated on your device · Seven days ending today
      </Text>
      {!data.summaries && (
        <Card tint={colors.pale}>
          <Text style={styles.body}>
            Reflections are turned off. Your chart and entries are still
            available.
          </Text>
          <Button
            title="Manage in Settings"
            secondary
            onPress={() => router.push("/settings")}
          />
        </Card>
      )}
      {insights.map((insight, i) => (
        <Card key={insight.title} tint={i === 0 ? colors.pale : undefined}>
          <Text style={styles.title}>{insight.title}</Text>
          <Text style={styles.body}>{insight.text}</Text>
          {insight.evidence.length > 0 && (
            <Button
              title={
                expanded === i
                  ? "Hide supporting entries"
                  : `View ${insight.evidence.length} supporting entries`
              }
              secondary
              onPress={() => setExpanded(expanded === i ? null : i)}
            />
          )}
          {expanded === i &&
            insight.evidence.map((e) => (
              <Text key={e} style={styles.caption}>
                {e}
              </Text>
            ))}
        </Card>
      ))}
      <Button
        title="Add today’s check-in"
        onPress={() => router.push("/check-in")}
      />
      <Button
        title="Find support"
        secondary
        onPress={() => router.push("/resources")}
      />
      <Text style={styles.caption}>
        Reflections describe your logs. They do not establish causes, diagnose
        conditions, or provide treatment advice.
      </Text>
    </Screen>
  );
}
