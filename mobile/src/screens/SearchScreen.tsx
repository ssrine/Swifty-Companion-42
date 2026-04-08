import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import SearchForm from "../components/SearchForm";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import { theme } from "../constants/theme";
import { useUserSearch } from "../hooks/useUserSearch";
import type { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Search">;

export default function SearchScreen({ navigation }: Props) {
  const [login, setLogin] = useState("");
  const { loading, error, searchUser, reset } = useUserSearch();

  const handleSearch = async () => {
    const user = await searchUser(login);

    if (user) {
      reset();
      navigation.navigate("Profile", { user });
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.glowTopRight} />
      <View style={styles.glowBottomLeft} />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero}>
            <View style={styles.logoBlock}>
              <Text style={styles.logoNumber}>42</Text>
            </View>
            <Text style={styles.title}>Swifty{"\n"}Companion</Text>
            <Text style={styles.subtitle}>
              Look up any 42 student by their intra login and explore their
              profile, skills, and projects.
            </Text>

            <View style={styles.pillRow}>
              {["Profile", "Skills", "Projects", "Level"].map((tag) => (
                <View key={tag} style={styles.pill}>
                  <Text style={styles.pillText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>

          <SearchForm
            value={login}
            onChangeText={setLogin}
            onSubmit={handleSearch}
            loading={loading}
          />

          {loading ? (
            <LoadingState />
          ) : null}

          {error ? (
            <ErrorState message={error} onRetry={handleSearch} />
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
    paddingTop: theme.spacing.md,
  },
  glowTopRight: {
    backgroundColor: theme.colors.accentSoft,
    borderRadius: 200,
    height: 240,
    opacity: 0.7,
    position: "absolute",
    right: -80,
    top: -60,
    width: 240,
  },
  glowBottomLeft: {
    backgroundColor: theme.colors.primarySoft,
    borderRadius: 240,
    bottom: 60,
    height: 280,
    left: -130,
    opacity: 0.8,
    position: "absolute",
    width: 280,
  },
  hero: {
    marginBottom: theme.spacing.xl,
    marginTop: theme.spacing.lg,
  },
  logoBlock: {
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    height: 52,
    justifyContent: "center",
    marginBottom: theme.spacing.lg,
    width: 52,
  },
  logoNumber: {
    color: theme.colors.buttonText,
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.font.hero,
    fontWeight: "800",
    letterSpacing: -1,
    lineHeight: 44,
    marginBottom: theme.spacing.md,
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: theme.font.md,
    lineHeight: 23,
    maxWidth: 340,
  },
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  pill: {
    backgroundColor: theme.colors.surfaceMuted,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 6,
  },
  pillText: {
    color: theme.colors.muted,
    fontSize: theme.font.xs,
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
});
