import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import ProfileHeader from "../components/ProfileHeader";
import UserInfoCard from "../components/UserInfoCard";
import SkillItem from "../components/SkillItem";
import ProjectItem from "../components/ProjectItem";
import { theme } from "../constants/theme";
import { fetchUserByLogin } from "../services/userService";
import type { UserProfile } from "../types/user";
import type { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Profile">;

// ── Section wrapper with fade-in animation ────────────────────────────────────
function Section({
  title,
  count,
  children,
  delay = 0,
}: {
  title: string;
  count?: number;
  children: React.ReactNode;
  delay?: number;
}) {
  const opacity    = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity,    { toValue: 1, duration: 400, delay, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 360, delay, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.section, { opacity, transform: [{ translateY }] }]}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionAccent} />
        <Text style={styles.sectionTitle}>{title}</Text>
        {count !== undefined && (
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{count}</Text>
          </View>
        )}
      </View>
      {children}
    </Animated.View>
  );
}

// ── Screen ────────────────────────────────────────────────────────────────────
export default function ProfileScreen({ route }: Props) {
  const [user, setUser]       = useState<UserProfile>(route.params.user);
  const [refreshing, setRefreshing] = useState(false);

  // Pull-to-refresh: re-fetch the same login from the 42 API
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const fresh = await fetchUserByLogin(user.login);
      setUser(fresh);
    } catch {
      // silently ignore — user still sees the last successful data
    } finally {
      setRefreshing(false);
    }
  }, [user.login]);

  const completed = user.projects.filter(
    (p) => p.status === "finished" || p.finalMark !== null || p.validated !== null,
  );
  const validated = completed.filter((p) => p.validated === true).length;
  const failed    = completed.filter((p) => p.validated === false).length;

  const infoItems = [
    { label: "Login",       value: user.login,                  highlight: true  },
    { label: "Email",       value: user.email    ?? "—",        highlight: false },
    { label: "Phone",       value: user.phone    ?? "—",        highlight: false },
    { label: "Wallet",      value: `${user.wallet} ₳`,         highlight: true  },
    { label: "Eval points", value: `${user.evaluationPoints}`,  highlight: false },
    { label: "Cursus",      value: user.cursus   ?? "—",        highlight: false },
  ];

  return (
    <SafeAreaView style={styles.root} edges={["left", "right", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
      >
        <ProfileHeader user={user} projectCount={completed.length} />

        {/* Summary strip */}
        <View style={styles.strip}>
          {[
            { label: "Completed", value: `${completed.length}`, color: theme.colors.text    },
            { label: "Validated", value: `${validated}`,        color: theme.colors.ok      },
            { label: "Failed",    value: `${failed}`,           color: theme.colors.err     },
            { label: "Level",     value: user.level.toFixed(1), color: theme.colors.primary },
          ].map((s, i, arr) => (
            <View key={s.label} style={styles.stripItem}>
              <Text style={[styles.stripVal, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.stripLbl}>{s.label}</Text>
              {i < arr.length - 1 && <View style={styles.stripDiv} />}
            </View>
          ))}
        </View>

        <Section title="Info" delay={80}>
          <View style={styles.infoGrid}>
            {infoItems.map((item) => (
              <View key={item.label} style={styles.infoCell}>
                <UserInfoCard label={item.label} value={item.value} highlight={item.highlight} />
              </View>
            ))}
          </View>
        </Section>

        <Section title="Skills" count={user.skills.length} delay={160}>
          {user.skills.length > 0
            ? user.skills.map((s) => <SkillItem key={s.name} skill={s} />)
            : <Text style={styles.empty}>No skills available.</Text>}
        </Section>

        <Section title="Projects" count={completed.length} delay={240}>
          {completed.length > 0
            ? completed.map((p) => (
                <ProjectItem
                  key={`${p.name}-${p.status}-${p.finalMark ?? "na"}`}
                  project={p}
                />
              ))
            : <Text style={styles.empty}>No projects found.</Text>}
        </Section>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root:    { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: theme.spacing.lg, paddingBottom: theme.spacing.xxl },
  strip: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    flexDirection: "row",
    marginTop: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  stripItem: { alignItems: "center", flex: 1, position: "relative" },
  stripVal:  { fontSize: theme.font.xl, fontWeight: "700" },
  stripLbl:  {
    color: theme.colors.muted,
    fontSize: 10,
    letterSpacing: 0.3,
    marginTop: 2,
    textTransform: "uppercase",
  },
  stripDiv: {
    backgroundColor: theme.colors.border,
    bottom: 0,
    position: "absolute",
    right: 0,
    top: 0,
    width: 1,
  },
  section: { marginTop: theme.spacing.xl },
  sectionHeader: {
    alignItems: "center",
    flexDirection: "row",
    marginBottom: theme.spacing.md,
  },
  sectionAccent: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.pill,
    height: 16,
    marginRight: theme.spacing.sm,
    width: 3,
  },
  sectionTitle: {
    color: theme.colors.text,
    flex: 1,
    fontSize: theme.font.lg,
    fontWeight: "700",
  },
  countBadge: {
    backgroundColor: theme.colors.primaryBg,
    borderColor: theme.colors.primaryBorder,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  countText: {
    color: theme.colors.primary,
    fontSize: theme.font.xs,
    fontWeight: "700",
  },
  infoGrid: { flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm },
  infoCell: { flexGrow: 1, width: "48%" },
  empty:    { color: theme.colors.muted, fontSize: theme.font.sm, fontStyle: "italic" },
});
