import { StyleSheet, Text, View } from "react-native";

import { theme } from "../constants/theme";
import { formatProjectStatus } from "../utils/formatters";
import type { UserProject } from "../types/user";

type ProjectItemProps = {
  project: UserProject;
};

function getProjectColors(project: UserProject) {
  if (project.validated === true) {
    return {
      accent: theme.colors.success,
      badgeBg: theme.colors.successSoft,
      badgeText: theme.colors.success,
    };
  }
  if (project.validated === false) {
    return {
      accent: theme.colors.danger,
      badgeBg: theme.colors.dangerSoft,
      badgeText: theme.colors.danger,
    };
  }
  return {
    accent: theme.colors.info,
    badgeBg: theme.colors.infoSoft,
    badgeText: theme.colors.info,
  };
}

export default function ProjectItem({ project }: ProjectItemProps) {
  const colors = getProjectColors(project);

  return (
    <View style={styles.container}>
      <View style={[styles.accent, { backgroundColor: colors.accent }]} />
      <View style={styles.body}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>
            {project.name}
          </Text>
          <View style={[styles.badge, { backgroundColor: colors.badgeBg }]}>
            <Text style={[styles.badgeText, { color: colors.badgeText }]}>
              {formatProjectStatus(project)}
            </Text>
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
    width: 3,
  },
  body: {
    flex: 1,
    padding: theme.spacing.md,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  name: {
    color: theme.colors.text,
    flex: 1,
    fontSize: theme.font.md,
    fontWeight: "600",
    marginRight: theme.spacing.sm,
  },
  badge: {
    borderRadius: theme.radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: theme.font.xs,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  mark: {
    color: theme.colors.muted,
    fontSize: theme.font.xs,
    letterSpacing: 0.3,
  },
});
