import React, { useState } from "react";
import { Linking, Text, View } from "react-native";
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
} from "../../components/ui";
import { useStore } from "../../state/store";

export default function Resources() {
  const { data } = useStore();
  const [error, setError] = useState("");
  async function open(url: string) {
    setError("");
    try {
      await Linking.openURL(url);
    } catch {
      setError(
        "Could not open the website. Check your internet connection and try again.",
      );
    }
  }

  return (
    <Screen>
      <Header
        eyebrow="Support in Canada"
        title={"Find the support\nyou need."}
        subtitle="Explore trusted Canadian health information, find services in your province or territory, or get urgent help."
      />

      <View style={styles.section}>
        <Text accessibilityRole="header" style={styles.title}>
          Everyday wellbeing
        </Text>
        <Text style={styles.body}>
          Learn about your mental health and ways to look after yourself with
          information from the Government of Canada.
        </Text>
        <Card tint={colors.pale}>
          <Ionicons name="leaf-outline" size={26} color={colors.green} />
          <Text style={styles.label}>
            Understanding mental health and stress
          </Text>
          <Text style={styles.body}>
            Read about emotional wellbeing, supportive relationships, and coping
            with everyday stress at your own pace.
          </Text>
          <Button
            title="Learn about mental health"
            secondary
            icon="open-outline"
            onPress={() =>
              void open(
                "https://www.canada.ca/en/public-health/services/about-mental-health.html",
              )
            }
          />
          <Button
            title="Read about coping with stress"
            secondary
            icon="open-outline"
            onPress={() =>
              void open(
                "https://www.canada.ca/en/health-canada/services/healthy-living/your-health/lifestyles/your-health-mental-health-coping-stress-health-canada-2008.html",
              )
            }
          />
          <Text style={styles.caption}>
            Government of Canada · General health information · Opens an
            external website
          </Text>
        </Card>
      </View>

      <View style={styles.section}>
        <Text accessibilityRole="header" style={styles.title}>
          Find mental health care
        </Text>
        <Text style={styles.body}>
          When you want support from a person, look for services where you live.
        </Text>
        <Card>
          <Ionicons name="people-outline" size={26} color={colors.green} />
          <Text style={styles.label}>
            Services in your province or territory
          </Text>
          <Text style={styles.body}>
            Use Canada’s mental health support directory to find provincial,
            territorial, and national services. On the website, find your
            province or territory to explore local options.
          </Text>
          <Button
            title="Find services where you live"
            secondary
            icon="open-outline"
            onPress={() =>
              void open(
                "https://www.canada.ca/en/public-health/services/mental-health-services/mental-health-get-help.html",
              )
            }
          />
          <Text style={styles.caption}>
            Government of Canada · Services vary by location. Check eligibility,
            cost, and availability with the provider.
          </Text>
        </Card>
      </View>

      <Card tint={colors.blush}>
        <Ionicons name="alert-circle-outline" size={28} color={colors.red} />
        <Text accessibilityRole="header" style={styles.title}>
          Need urgent help?
        </Text>
        <Text style={{ ...styles.body, color: colors.ink }}>
          In Canada, call 911 if you are in immediate danger or need urgent
          medical help, or go to the nearest emergency department.
        </Text>
        <Text style={styles.label}>Suicide crisis support across Canada</Text>
        <Text style={styles.body}>
          If you are thinking about suicide or are worried about someone, 9-8-8
          provides live support by phone and text, in English and French, 24
          hours a day.
        </Text>
        {/* Verified service website: [https://988.ca/](https://988.ca/?oai_link_source=model_response_hotline) */}
        <Button
          title="View 9-8-8 crisis support"
          secondary
          icon="open-outline"
          onPress={() =>
            void open("https://988.ca/?oai_link_source=model_response_hotline")
          }
        />
        <Text style={styles.caption}>
          9-8-8 Suicide Crisis Helpline · Canada-wide · Opens the service
          website
        </Text>
        <Text style={styles.caption}>
          Mental Wellness is not monitored and cannot contact emergency services
          for you.
        </Text>
      </Card>

      <ErrorText text={error} />
      {!data.accepted && (
        <Button
          title="Return to consent"
          onPress={() => router.replace("/consent")}
        />
      )}
      <Text style={styles.caption}>
        You choose whether to visit these services. The app does not send your
        check-ins or journal with these links. Websites need internet; the
        guidance on this page stays available offline.
      </Text>
    </Screen>
  );
}
