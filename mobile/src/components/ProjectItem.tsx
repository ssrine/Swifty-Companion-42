import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import { formatProjectStatus } from "../utils/formatters";
import type { UserProject } from "../types/user";

function getColors(p: UserProject) {
  if (p.validated === true)  return { bar: theme.colors.ok,  badge: theme.colors.okBg,  text: theme.colors.ok  };
  if (p.validated === false) return { bar: theme.colors.err, badge: theme.colors.errBg, text: theme.colors.err };
  return { bar: theme.colors.muted, badge: theme.colors.border, text: theme.colors.muted };
}

export default function ProjectItem({ project }: { project: UserProject }) {
  const c = getColors(project);
  return (
    <View style={styles.card}>
      <View style={[styles.bar, { backgroundColor: c.bar }]} />
      <View style={styles.body}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>{project.name}</Text>
          <View style={[styles.badge, { backgroundColor: c.badge }]}>
            <Text style={[styles.badgeText, { color: c.text }]}>{formatProjectStatus(project)}</Text>
          </View>
        </View>
        <Text style={styles.mark}>
          {project.finalMark !== null ? `${project.finalMark} pts` : "No mark"}
        </Text>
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
  bar:       { width: 3 },
  body:      { flex: 1, padding: theme.spacing.md },
  header:    { alignItems: "center", flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  name:      { color: theme.colors.text, flex: 1, fontSize: theme.font.md, fontWeight: "600", marginRight: theme.spacing.sm },
  badge:     { borderRadius: theme.radius.pill, paddingHorizontal: 10, paddingVertical: 3 },
  badgeText: { fontSize: theme.font.xs, fontWeight: "700", letterSpacing: 0.3 },
  mark:      { color: theme.colors.muted, fontSize: theme.font.xs, letterSpacing: 0.3 },
});
