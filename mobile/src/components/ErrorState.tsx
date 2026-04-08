import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "../constants/theme";

type ErrorStateProps = {
  message: string;
  onRetry?: () => void;
};

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.dot} />
        <Text style={styles.title}>Error</Text>
      </View>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <Pressable onPress={onRetry} style={styles.retryButton}>
          <Text style={styles.retryText}>Try again</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.dangerSoft,
    borderColor: theme.colors.danger,
    borderLeftWidth: 3,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    marginTop: theme.spacing.lg,
    padding: theme.spacing.md,
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.xs,
  },
  dot: {
    backgroundColor: theme.colors.danger,
    borderRadius: theme.radius.pill,
    height: 6,
    width: 6,
  },
  title: {
    color: theme.colors.danger,
    fontSize: theme.font.sm,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  message: {
    color: theme.colors.text,
    fontSize: theme.font.md,
    lineHeight: 22,
  },
  retryButton: {
    alignSelf: "flex-start",
    borderColor: theme.colors.danger,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    marginTop: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  retryText: {
    color: theme.colors.danger,
    fontSize: theme.font.sm,
    fontWeight: "600",
  },
});
