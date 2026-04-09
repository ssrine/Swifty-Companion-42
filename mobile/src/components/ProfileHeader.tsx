import { useEffect, useRef } from "react";
import { Animated, Image, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import type { UserProfile } from "../types/user";

type Props = { user: UserProfile; projectCount: number };

export default function ProfileHeader({ user, projectCount }: Props) {
  const scale   = useRef(new Animated.Value(0.94)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(opacity, { toValue: 1, useNativeDriver: true, tension: 80, friction: 8 }),
      Animated.spring(scale,   { toValue: 1, useNativeDriver: true, tension: 80, friction: 8 }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.card, { opacity, transform: [{ scale }] }]}>

      {/* Avatar + identity */}
      <View style={styles.topRow}>
        <View style={styles.avatarWrap}>
          {user.imageUrl ? (
            <Image source={{ uri: user.imageUrl }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarFallback]}>
              <Text style={styles.avatarInitial}>
                {user.login.slice(0, 1).toUpperCase()}
              </Text>
            </View>
          )}
          {/* online / offline dot */}
          <View style={[styles.statusDot, user.location ? styles.dotOnline : styles.dotOffline]} />
        </View>

        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>
            {user.displayName || user.login}
          </Text>
          <Text style={styles.handle}>@{user.login}</Text>
          <View style={styles.badges}>
            {user.cursus ? (
              <View style={styles.badgeMuted}>
                <Text style={styles.badgeMutedTxt}>{user.cursus}</Text>
              </View>
            ) : null}
            <View style={styles.badgeGreen}>
              <Text style={styles.badgeGreenTxt}>Lv {user.level.toFixed(2)}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Level progress */}
      <View style={styles.progressSection}>
        <View style={styles.progressMeta}>
          <Text style={styles.progressLabel}>Level progress</Text>
          <Text style={styles.progressValue}>{user.levelProgress.toFixed(0)}%</Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.trackFill, { width: `${Math.min(user.levelProgress, 100)}%` as any }]} />
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { val: `${user.wallet}`,           lbl: "Wallet"   },
          { val: `${user.evaluationPoints}`, lbl: "Eval pts" },
          { val: `${projectCount}`,          lbl: "Projects" },
          { val: user.location ?? "—",       lbl: "Location", green: !!user.location },
        ].map((s, i, arr) => (
          <View key={s.lbl} style={styles.statCell}>
            <Text style={[styles.statVal, s.green && styles.statGreen]} numberOfLines={1}>
              {s.val}
            </Text>
            <Text style={styles.statLbl}>{s.lbl}</Text>
            {i < arr.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </View>

    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.xl,
    borderWidth: 1,
    padding: theme.spacing.lg,
  },
  topRow:     { flexDirection: "row", alignItems: "center", marginBottom: theme.spacing.lg },
  avatarWrap: { position: "relative", marginRight: theme.spacing.md },
  avatar: {
    borderColor: theme.colors.primaryBorder,
    borderRadius: theme.radius.xl,
    borderWidth: 2,
    height: 84,
    width: 84,
  },
  avatarFallback: { alignItems: "center", backgroundColor: theme.colors.primaryBg, justifyContent: "center" },
  avatarInitial:  { color: theme.colors.primary, fontSize: 28, fontWeight: "700" },
  statusDot: {
    borderColor: theme.colors.surface,
    borderRadius: theme.radius.pill,
    borderWidth: 2,
    bottom: 2,
    height: 14,
    position: "absolute",
    right: 2,
    width: 14,
  },
  dotOnline:  { backgroundColor: theme.colors.ok    },
  dotOffline: { backgroundColor: theme.colors.muted },
  info:       { flex: 1 },
  name: {
    color: theme.colors.text,
    fontSize: theme.font.xl,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  handle: { color: theme.colors.muted, fontSize: theme.font.sm, marginTop: 2 },
  badges: { flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.xs, marginTop: theme.spacing.sm },
  badgeMuted: {
    backgroundColor: theme.colors.bg,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeMutedTxt: { color: theme.colors.muted, fontSize: theme.font.xs, fontWeight: "600" },
  badgeGreen: {
    backgroundColor: theme.colors.primaryBg,
    borderColor: theme.colors.primaryBorder,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeGreenTxt: { color: theme.colors.primary, fontSize: theme.font.xs, fontWeight: "700" },

  progressSection: { marginBottom: theme.spacing.lg },
  progressMeta:    { flexDirection: "row", justifyContent: "space-between", marginBottom: theme.spacing.sm },
  progressLabel:   { color: theme.colors.muted, fontSize: theme.font.xs, letterSpacing: 0.4, textTransform: "uppercase" },
  progressValue:   { color: theme.colors.primary, fontSize: theme.font.xs, fontWeight: "700" },
  track:     { backgroundColor: theme.colors.bg, borderRadius: theme.radius.pill, height: 7, overflow: "hidden" },
  trackFill: { backgroundColor: theme.colors.primary, borderRadius: theme.radius.pill, height: "100%" },

  statsRow: {
    backgroundColor: theme.colors.bg,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    flexDirection: "row",
    paddingVertical: theme.spacing.md,
  },
  statCell: { alignItems: "center", flex: 1, position: "relative" },
  statVal:  { color: theme.colors.text, fontSize: theme.font.lg, fontWeight: "700" },
  statGreen:{ color: theme.colors.primary, fontSize: theme.font.sm },
  statLbl:  { color: theme.colors.muted, fontSize: 10, letterSpacing: 0.3, marginTop: 2, textTransform: "uppercase" },
  divider:  { backgroundColor: theme.colors.border, bottom: 0, position: "absolute", right: 0, top: 0, width: 1 },
});
