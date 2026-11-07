import React, { useState } from "react";
import { Platform, Switch, Text, View } from "react-native";
import { router } from "expo-router";
import {
  Button,
  Card,
  colors,
  ErrorText,
  Header,
  Notice,
  Screen,
  styles,
} from "../../components/ui";
import { cleanupExports, exportData } from "../../lib/exports";
import { useStore } from "../../state/store";
export default function Settings() {
  const { data, mutate, busy } = useStore();
  const [includeJournal, setIncludeJournal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function action(fn: () => Promise<unknown>, message: string) {
    setError("");
    setMessage("");
    try {
      await fn();
      setMessage(message);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "This action could not be completed. Try again.",
      );
    }
  }
  async function exportFile(format: "csv" | "pdf") {
    setExporting(true);
    await action(
      () => exportData(data, format, includeJournal),
      Platform.OS === "web"
        ? "Export opened. Choose where to save your file."
        : "Export sheet closed. If you saved a copy, manage it separately from the app.",
    );
    setExporting(false);
  }
  const disabled = busy || exporting;
  return (
    <Screen>
      <Header
        eyebrow="Settings"
        title={"Your data.\nYour decisions."}
        subtitle="Keep what helps. Change your mind whenever you need."
      />
      <Notice text={message} />
      <ErrorText text={error} />
      <Card>
        <View style={styles.row}>
          <View style={{ flex: 1, gap: 5 }}>
            <Text style={styles.label}>Weekly reflections</Text>
            <Text style={styles.caption}>
              Summaries from your check-ins, calculated on this device.
            </Text>
          </View>
          <Switch
            accessibilityLabel="Weekly reflections"
            disabled={disabled}
            value={data.summaries}
            onValueChange={(value) =>
              void action(
                () => mutate((r) => r.consent(true, value)),
                value
                  ? "Weekly reflections enabled."
                  : "Weekly reflections turned off.",
              )
            }
            trackColor={{ true: colors.green }}
          />
        </View>
      </Card>
      <Card>
        <Text style={styles.title}>Take your reflections with you</Text>
        <Text style={styles.body}>
          Export all {data.checkIns.length} check-ins. Review the file before
          sharing it with anyone.
        </Text>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Include journal text</Text>
            <Text style={styles.caption}>
              {data.journals.length} entries · Off by default
            </Text>
          </View>
          <Switch
            accessibilityLabel="Include journal text in exports"
            value={includeJournal}
            onValueChange={setIncludeJournal}
            disabled={disabled}
            trackColor={{ true: colors.green }}
          />
        </View>
        <Button
          title="Export CSV"
          secondary
          icon="download-outline"
          disabled={disabled}
          onPress={() => void exportFile("csv")}
        />
        <Button
          title={Platform.OS === "web" ? "Print / save PDF" : "Export PDF"}
          secondary
          icon="document-text-outline"
          disabled={disabled}
          onPress={() => void exportFile("pdf")}
        />
        <Text style={styles.caption}>
          Files you save or share leave the app’s control. Temporary in-app
          export files are cleaned up.
        </Text>
      </Card>
      <Card tint={colors.blush}>
        <Text style={styles.title}>Delete all local data</Text>
        <Text style={styles.body}>
          Delete check-ins, journals, settings, and consent history from this
          app and return to the welcome screen. Saved exports and device backups
          are managed separately.
        </Text>
        {confirmDelete ? (
          <>
            <Text style={styles.label}>
              This cannot be undone. Delete everything?
            </Text>
            <Button
              title="Permanently delete local data"
              danger
              disabled={disabled}
              onPress={() =>
                void action(async () => {
                  await cleanupExports();
                  await mutate((r) => r.deleteAll());
                  router.replace("/consent");
                }, "")
              }
            />
            <Button
              title="Keep my data"
              secondary
              disabled={disabled}
              onPress={() => setConfirmDelete(false)}
            />
          </>
        ) : (
          <Button
            title="Delete my data…"
            secondary
            danger
            disabled={disabled}
            onPress={() => setConfirmDelete(true)}
          />
        )}
      </Card>
      <Card>
        <Text style={styles.label}>About this app</Text>
        <Text style={styles.caption}>
          Mental Wellness · v0.1.0{"\n"}A place for daily check-ins, reflection,
          and weekly patterns.
        </Text>
        <Text style={styles.caption}>
          Your entries stay on this device. There is no account or cloud sync.
          You choose what to export or delete.
        </Text>
        <Text style={styles.caption}>
          The app has no separate lock or database encryption. Your device’s
          security and backup settings apply.
        </Text>
      </Card>
    </Screen>
  );
}
