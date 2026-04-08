import { StyleSheet, Text, View } from "react-native";

import { theme } from "../constants/theme";

type UserInfoCardProps = {
  label: string;
  value: string;
  highlight?: boolean;
};

export default function UserInfoCard({
  label,
  value,
  highlight = false,
}: UserInfoCardProps) {
  return (
    <View style={[styles.card, highlight && styles.cardHighlight]}>
      <Text style={styles.label}>{label}</Text>
      <Text
        style={[styles.value, highlight && styles.valueHighlight]}
        numberOfLines={2}
      >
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
  cardHighlight: {
    backgroundColor: theme.colors.surfaceElevated,
    borderColor: theme.colors.primaryDim,
  },
  label: {
    color: theme.colors.subtle,
    fontSize: theme.font.xs,
    fontWeight: "600",
    letterSpacing: 0.8,
    marginBottom: theme.spacing.xs,
    textTransform: "uppercase",
  },
  value: {
    color: theme.colors.text,
    fontSize: theme.font.md,
    fontWeight: "600",
  },
  valueHighlight: {
    color: theme.colors.primary,
  },
});
