import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

type Props = { label: string; value: string; highlight?: boolean };

export default function UserInfoCard({ label, value, highlight = false }: Props) {
  return (
    <View style={[styles.card, highlight && styles.cardHL]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, highlight && styles.valueHL]} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    padding: theme.spacing.md,
  },
  cardHL: { borderColor: theme.colors.primaryBorder },
  label: {
    color: theme.colors.muted,
    fontSize: theme.font.xs,
    fontWeight: "600",
    letterSpacing: 0.8,
    marginBottom: theme.spacing.xs,
    textTransform: "uppercase",
  },
  value:   { color: theme.colors.text,    fontSize: theme.font.md, fontWeight: "600" },
  valueHL: { color: theme.colors.primary                                              },
});
