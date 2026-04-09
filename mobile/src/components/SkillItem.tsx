import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import type { UserSkill } from "../types/user";

export default function SkillItem({ skill }: { skill: UserSkill }) {
  const pct = Math.min(Math.max(skill.percentage, 0), 100);
  return (
    <View style={styles.card}>
      <View style={styles.accentBar} />
      <View style={styles.body}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>{skill.name}</Text>
          <Text style={styles.pct}>{pct.toFixed(0)}%</Text>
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
  card: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    flexDirection: "row",
    marginBottom: theme.spacing.sm,
    overflow: "hidden",
  },
  accentBar: { backgroundColor: theme.colors.primary, width: 3 },
  body:      { flex: 1, padding: theme.spacing.md },
  header:    { alignItems: "center", flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  name:      { color: theme.colors.text, flex: 1, fontSize: theme.font.md, fontWeight: "600", marginRight: theme.spacing.sm },
  pct:       { color: theme.colors.primary, fontSize: theme.font.sm, fontWeight: "700" },
  level:     { color: theme.colors.muted, fontSize: theme.font.xs, letterSpacing: 0.3, marginBottom: theme.spacing.sm },
  track:     { backgroundColor: theme.colors.bg, borderRadius: theme.radius.pill, height: 6, overflow: "hidden" },
  fill:      { backgroundColor: theme.colors.primary, borderRadius: theme.radius.pill, height: "100%" },
});
