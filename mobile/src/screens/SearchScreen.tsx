import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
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

  const opacity    = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(28)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity,    { toValue: 1, duration: 550, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 480, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleSearch = async () => {
    const user = await searchUser(login);
    if (user) { reset(); navigation.navigate("Profile", { user }); }
  };

  const canSearch = login.trim().length > 0 && !loading;

  return (
    <SafeAreaView style={styles.root} edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={{ opacity, transform: [{ translateY }] }}>

            {/* Styled 42 logo */}
            <View style={styles.logoWrap}>
              <Image
                source={require("../../assets/42logo.png")}
                style={styles.logo}
                resizeMode="contain"
              />
              <View style={styles.logoGlow} />
            </View>

            <Text style={styles.title}>Swifty{"\n"}Companion</Text>
            <Text style={styles.subtitle}>
              Look up any 42 student by their intra login.
            </Text>

            <View style={styles.divider} />

            <SearchForm
              value={login}
              onChangeText={setLogin}
              onSubmit={handleSearch}
              disabled={!canSearch}
            />

            {loading && <LoadingState />}
            {error   && <ErrorState message={error} onRetry={handleSearch} />}

          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root:  { flex: 1, backgroundColor: theme.colors.bg },
  flex:  { flex: 1 },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xxl,
  },

  // Logo
  logoWrap: {
    position: "relative",
    alignSelf: "flex-start",
    marginBottom: theme.spacing.xl,
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: theme.radius.lg,
    borderWidth: 2,
    borderColor: theme.colors.primaryBorder,
    backgroundColor: "#fff",       // white bg so black logo pops
  },
  logoGlow: {
    position: "absolute",
    top: 4,
    left: 4,
    width: 72,
    height: 72,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.primary,
    opacity: 0.15,
    zIndex: -1,
  },

  title: {
    color: theme.colors.text,
    fontSize: theme.font.hero,
    fontWeight: "800",
    letterSpacing: -1.5,
    lineHeight: 44,
    marginBottom: theme.spacing.md,
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: theme.font.md,
    lineHeight: 22,
    marginBottom: theme.spacing.lg,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginBottom: theme.spacing.lg,
  },
});
