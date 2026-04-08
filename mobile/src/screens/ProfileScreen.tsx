import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import ProfileHeader from "../components/ProfileHeader";
import UserInfoCard from "../components/UserInfoCard";
import SkillItem from "../components/SkillItem";
import ProjectItem from "../components/ProjectItem";
import { theme } from "../constants/theme";
import type { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Profile">;

function SectionHeader({ title, count }: { title: string; count?: number }) {
  return (
    <View style={sectionHeaderStyles.row}>
      <View style={sectionHeaderStyles.accent} />
      <Text style={sectionHeaderStyles.title}>{title}</Text>
      {count !== undefined ? (
        <View style={sectionHeaderStyles.countBadge}>
          <Text style={sectionHeaderStyles.countText}>{count}</Text>
        </View>
      ) : null}
    </View>
  );
}

const sectionHeaderStyles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
    marginBottom: theme.spacing.md,
  },
  accent: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.pill,
    height: 18,
    marginRight: theme.spacing.sm,
    width: 3,
  },
  title: {
    color: theme.colors.text,
    flex: 1,
    fontSize: theme.font.lg,
    fontWeight: "700",
  },
  countBadge: {
    backgroundColor: theme.colors.surfaceMuted,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  countText: {
    color: theme.colors.muted,
    fontSize: theme.font.xs,
    fontWeight: "600",
  },
});

export default function ProfileScreen({ route }: Props) {
  const { user } = route.params;

  const completedProjects = user.projects.filter(
    (p) => p.status === "finished" || p.finalMark !== null || p.validated !== null,
  );
  const validatedCount = completedProjects.filter((p) => p.validated === true).length;
  const failedCount = completedProjects.filter((p) => p.validated === false).length;

  const infoItems = [
    { label: "Login", value: user.login, highlight: true },
    { label: "Email", value: user.email ?? "—" },
    { label: "Phone", value: user.phone ?? "—" },
    { label: "Wallet", value: `${user.wallet} ₳`, highlight: true },
    { label: "Eval Points", value: `${user.evaluationPoints}` },
    { label: "Cursus", value: user.cursus ?? "—" },
  ];

  return (
    <SafeAreaView style={styles.container} edges={["left", "right", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ProfileHeader user={user} projectCount={completedProjects.length} />

        <View style={styles.statsStrip}>
          <View style={styles.statCell}>
            <Text style={styles.statNum}>{completedProjects.length}</Text>
            <Text style={styles.statLbl}>Completed</Text>
          </View>
          <View style={styles.stripDivider} />
          <View style={styles.statCell}>
            <Text style={[styles.statNum, styles.statGreen]}>{validatedCount}</Text>
            <Text style={styles.statLbl}>Validated</Text>
          </View>
          <View style={styles.stripDivider} />
          <View style={styles.statCell}>
            <Text style={[styles.statNum, styles.statRed]}>{failedCount}</Text>
            <Text style={styles.statLbl}>Failed</Text>
          </View>
          <View style={styles.stripDivider} />
          <View style={styles.statCell}>
            <Text style={styles.statNum}>{user.level.toFixed(1)}</Text>
            <Text style={styles.statLbl}>Level</Text>
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Info" />
          <View style={styles.infoGrid}>
            {infoItems.map((item) => (
              <View key={item.label} style={styles.infoCell}>
                <UserInfoCard
                  label={item.label}
                  value={item.value}
                  highlight={item.highlight}
                />
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Skills" count={user.skills.length} />
          {user.skills.length > 0 ? (
            user.skills.map((skill) => (
              <SkillItem key={skill.name} skill={skill} />
            ))
          ) : (
            <Text style={styles.emptyText}>No skills on record.</Text>
          )}
        </View>

        <View style={styles.section}>
          <SectionHeader
            title="Projects"
            count={completedProjects.length}
          />
          {completedProjects.length > 0 ? (
            completedProjects.map((project) => (
              <ProjectItem
                key={`${project.name}-${project.status}-${project.finalMark ?? "na"}`}
                project={project}
              />
            ))
          ) : (
            <Text style={styles.emptyText}>No completed projects yet.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
  },
  statsStrip: {
    backgroundColor: theme.colors.surfaceMuted,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    flexDirection: "row",
    marginTop: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  statCell: {
    alignItems: "center",
    flex: 1,
  },
  statNum: {
    color: theme.colors.text,
    fontSize: theme.font.xl,
    fontWeight: "700",
  },
  statGreen: {
    color: theme.colors.success,
  },
  statRed: {
    color: theme.colors.danger,
  },
  statLbl: {
    color: theme.colors.muted,
    fontSize: 10,
    letterSpacing: 0.3,
    marginTop: 2,
    textTransform: "uppercase",
  },
  stripDivider: {
    backgroundColor: theme.colors.border,
    width: 1,
  },
  section: {
    marginTop: theme.spacing.xl,
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
  },
  infoCell: {
    width: "48%",
    flexGrow: 1,
  },
  emptyText: {
    color: theme.colors.subtle,
    fontSize: theme.font.sm,
    fontStyle: "italic",
  },
});
