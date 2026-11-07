import React from "react";
import { Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  Button,
  Card,
  colors,
  SampleBadge,
  Header,
  Screen,
  styles,
} from "../../components/ui";
import { useStore } from "../../state/store";
import { dayKey, moods, prettyDate } from "../../lib/model";
export default function Home() {
  const { data } = useStore();
  const today = data.checkIns.find((r) => r.date === dayKey());
  const last = data.checkIns.at(-1);
  return (
    <Screen>
      <Header
        eyebrow={new Date().toLocaleDateString("en-CA", {
          weekday: "long",
          month: "long",
          day: "numeric",
        })}
        title={"How are you,\nreally?"}
        subtitle="There’s no right way to feel. Start with where you are."
        action={<Ionicons name="leaf-outline" size={26} color={colors.green} />}
      />
      <Card tint={colors.pale} style={{ padding: 25 }}>
        <View style={styles.row}>
          <Ionicons
            name={today ? "checkmark-circle-outline" : "sunny-outline"}
            size={30}
            color={colors.green}
          />
          <Text style={styles.label}>
            {today ? "You made time for yourself." : "A moment, just for you."}
          </Text>
        </View>
        <Text style={styles.heading}>
          {today ? moods[today.mood - 1] : "Your daily\ncheck-in"}
        </Text>
        <Text style={styles.body}>
          {today
            ? "Your check-in is saved. You can revisit it whenever you like."
            : "A few small questions. About two minutes. A clearer picture of your day."}
        </Text>
        <Button
          title={today ? "Review today’s check-in" : "Check in with yourself"}
          icon="arrow-forward"
          onPress={() => router.push("/check-in")}
        />
        {today?.demo === 1 && <SampleBadge />}
      </Card>
      <View style={styles.row}>
        <Card style={{ flex: 1 }}>
          <Text style={{ ...styles.heading, fontSize: 30 }}>
            {data.checkIns.length}
          </Text>
          <Text style={styles.caption}>days reflected on</Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={{ ...styles.heading, fontSize: 30 }}>
            {data.journals.length}
          </Text>
          <Text style={styles.caption}>journal entries</Text>
        </Card>
      </View>
      <View style={styles.section}>
        <Text style={styles.title}>Make room for reflection</Text>
        <Card>
          <Text style={styles.label}>What stayed with you today?</Text>
          <Text style={styles.body}>
            A thought, a bright spot, or something you want to let go of.
          </Text>
          <Button
            title="Open your journal"
            secondary
            icon="book-outline"
            onPress={() => router.push("/journal")}
          />
        </Card>
      </View>
      {last && (
        <Card>
          <Text style={styles.label}>
            Last check-in · {prettyDate(last.date)}
          </Text>
          <Text style={styles.body}>
            Mood {last.mood}/5
            {last.sleepHours !== null ? ` · Sleep ${last.sleepHours}h` : ""}
            {last.activity ? ` · ${last.activity}` : ""}
          </Text>
          {last.demo === 1 && <SampleBadge />}
          <Button
            title="Explore your weekly trends"
            secondary
            onPress={() => router.push("/trends")}
          />
        </Card>
      )}
      <Button
        title="Find support"
        secondary
        icon="heart-outline"
        onPress={() => router.push("/resources")}
      />
      <Text style={styles.caption}>
        A reflection companion. Professional and emergency support are available
        through Support.
      </Text>
    </Screen>
  );
}
