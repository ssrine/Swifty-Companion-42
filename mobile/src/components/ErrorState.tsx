import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

type Props = { message: string; onRetry?: () => void };

export default function ErrorState({ message, onRetry }: Props) {
  return (
    <View style={styles.box}>
      <View style={styles.titleRow}>
        <View style={styles.dot} />
        <Text style={styles.title}>Error</Text>
      </View>
      <Text style={styles.message}>{message}</Text>
      {onRetry && (
        <Pressable onPress={onRetry} style={styles.retryBtn}>
          <Text style={styles.retryText}>Try again</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: theme.colors.errBg,
    borderColor: theme.colors.err,
    borderLeftWidth: 3,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    marginTop: theme.spacing.lg,
    padding: theme.spacing.md,
  },
  titleRow: { alignItems: "center", flexDirection: "row", gap: theme.spacing.xs, marginBottom: theme.spacing.xs },
  dot: { backgroundColor: theme.colors.err, borderRadius: theme.radius.pill, height: 6, width: 6 },
  title: { color: theme.colors.err, fontSize: theme.font.xs, fontWeight: "700", letterSpacing: 0.8, textTransform: "uppercase" },
  message: { color: theme.colors.text, fontSize: theme.font.md, lineHeight: 22 },
  retryBtn: {
    alignSelf: "flex-start",
    borderColor: theme.colors.err,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    marginTop: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  retryText: { color: theme.colors.err, fontSize: theme.font.sm, fontWeight: "600" },
});
