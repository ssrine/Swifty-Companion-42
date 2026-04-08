import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { theme } from "../constants/theme";

export default function LoadingState() {
  return (
    <View style={styles.container}>
      <ActivityIndicator color={theme.colors.primary} size="small" />
      <Text style={styles.text}>Fetching profile…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
    gap: theme.spacing.sm,
    justifyContent: "center",
    marginTop: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  text: {
    color: theme.colors.muted,
    fontSize: theme.font.sm,
  },
});
