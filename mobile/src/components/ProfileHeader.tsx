import { Image, StyleSheet, Text, View } from "react-native";

import { theme } from "../constants/theme";
import type { UserProfile } from "../types/user";

type ProfileHeaderProps = {
  user: UserProfile;
  projectCount: number;
};

export default function ProfileHeader({ user, projectCount }: ProfileHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.avatarWrapper}>
          {user.imageUrl ? (
            <Image source={{ uri: user.imageUrl }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarFallback]}>
              <Text style={styles.avatarInitial}>
                {user.login.slice(0, 1).toUpperCase()}
              </Text>
            </View>
          )}
          <View
            style={[
              styles.statusDot,
              user.location ? styles.statusOnline : styles.statusOffline,
            ]}
          />
        </View>

        <View style={styles.identity}>
          <Text style={styles.displayName} numberOfLines={1}>
            {user.displayName || user.login}
          </Text>
          <Text style={styles.handle}>@{user.login}</Text>

          <View style={styles.badgeRow}>
            {user.cursus ? (
              <View style={styles.badgeMuted}>
                <Text style={styles.badgeMutedText}>{user.cursus}</Text>
              </View>
            ) : null}
            <View style={styles.badgeGold}>
              <Text style={styles.badgeGoldText}>
                Lv {user.level.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.progressSection}>
        <View style={styles.progressMeta}>
          <Text style={styles.progressLabel}>Level progress</Text>
          <Text style={styles.progressPercent}>
            {user.levelProgress.toFixed(0)}%
          </Text>
        </View>
        <View style={styles.trackOuter}>
          <View
            style={[
              styles.trackFill,
              { width: `${Math.min(user.levelProgress, 100)}%` as any },
            ]}
          />
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{user.wallet}</Text>
          <Text style={styles.statLabel}>Wallet</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{user.evaluationPoints}</Text>
          <Text style={styles.statLabel}>Eval pts</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{projectCount}</Text>
          <Text style={styles.statLabel}>Projects</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, user.location ? styles.locationActive : styles.locationNone]}>
            {user.location ?? "N/A"}
          </Text>
          <Text style={styles.statLabel}>Location</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.borderAccent,
    borderRadius: theme.radius.xl,
    borderWidth: 1,
    overflow: "hidden",
    padding: theme.spacing.lg,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.lg,
  },
  avatarWrapper: {
    position: "relative",
    marginRight: theme.spacing.md,
  },
  avatar: {
    borderColor: theme.colors.borderAccent,
    borderRadius: theme.radius.xl,
    borderWidth: 2,
    height: 88,
    width: 88,
  },
  avatarFallback: {
    alignItems: "center",
    backgroundColor: theme.colors.primarySoft,
    justifyContent: "center",
  },
  avatarInitial: {
    color: theme.colors.primary,
    fontSize: 30,
    fontWeight: "700",
  },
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
  statusOnline: {
    backgroundColor: theme.colors.success,
  },
  statusOffline: {
    backgroundColor: theme.colors.subtle,
  },
  identity: {
    flex: 1,
  },
  displayName: {
    color: theme.colors.text,
    fontSize: theme.font.xl,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  handle: {
    color: theme.colors.muted,
    fontSize: theme.font.sm,
    marginTop: 2,
  },
  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.xs,
    marginTop: theme.spacing.sm,
  },
  badgeMuted: {
    backgroundColor: theme.colors.surfaceMuted,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeMutedText: {
    color: theme.colors.muted,
    fontSize: theme.font.xs,
    fontWeight: "600",
  },
  badgeGold: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primaryDim,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeGoldText: {
    color: theme.colors.primary,
    fontSize: theme.font.xs,
    fontWeight: "700",
  },
  progressSection: {
    marginBottom: theme.spacing.lg,
  },
  progressMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: theme.spacing.sm,
  },
  progressLabel: {
    color: theme.colors.muted,
    fontSize: theme.font.xs,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  progressPercent: {
    color: theme.colors.primary,
    fontSize: theme.font.xs,
    fontWeight: "700",
  },
  trackOuter: {
    backgroundColor: theme.colors.backgroundAlt,
    borderRadius: theme.radius.pill,
    height: 8,
    overflow: "hidden",
  },
  trackFill: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.pill,
    height: "100%",
  },
  statsRow: {
    backgroundColor: theme.colors.surfaceMuted,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    flexDirection: "row",
    paddingVertical: theme.spacing.md,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    color: theme.colors.text,
    fontSize: theme.font.lg,
    fontWeight: "700",
  },
  statLabel: {
    color: theme.colors.muted,
    fontSize: 10,
    letterSpacing: 0.3,
    marginTop: 2,
    textTransform: "uppercase",
  },
  locationActive: {
    color: theme.colors.accent,
    fontSize: theme.font.sm,
  },
  locationNone: {
    color: theme.colors.subtle,
  },
  divider: {
    backgroundColor: theme.colors.border,
    width: 1,
  },
});
