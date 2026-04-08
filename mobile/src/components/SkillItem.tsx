import { StyleSheet, Text, View } from "react-native";

import { theme } from "../constants/theme";
import type { UserSkill } from "../types/user";

type SkillItemProps = {
  skill: UserSkill;
};

export default function SkillItem({ skill }: SkillItemProps) {
  const pct = Math.min(skill.percentage, 100);

  return (
    <View style={styles.container}>
      <View style={styles.accent} />
      <View style={styles.body}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>
            {skill.name}
          </Text>
          <Text style={styles.percent}>{pct.toFixed(0)}%</Text>
        </View>
        <Text style={styles.level}>Level {skill.level.toFixed(2)}</Text>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${pct}%` as any }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    flexDirection: "row",
    marginBottom: theme.spacing.sm,
    overflow: "hidden",
  },
  accent: {
    backgroundColor: theme.colors.accent,
    width: 3,
  },
  body: {
    flex: 1,
    padding: theme.spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  name: {
    color: theme.colors.text,
    flex: 1,
    fontSize: theme.font.md,
    fontWeight: "600",
    marginRight: theme.spacing.sm,
  },
  percent: {
    color: theme.colors.accent,
    fontSize: theme.font.sm,
    fontWeight: "700",
  },
  level: {
    color: theme.colors.muted,
    fontSize: theme.font.xs,
    marginBottom: theme.spacing.sm,
    letterSpacing: 0.3,
  },
  track: {
    backgroundColor: theme.colors.backgroundAlt,
    borderRadius: theme.radius.pill,
    height: 6,
    overflow: "hidden",
  },
  fill: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radius.pill,
    height: "100%",
  },
});
