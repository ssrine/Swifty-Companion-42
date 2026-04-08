import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { theme } from "../constants/theme";

type SearchFormProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  loading: boolean;
};

export default function SearchForm({
  value,
  onChangeText,
  onSubmit,
  loading,
}: SearchFormProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Intra login</Text>

      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        editable={!loading}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder="e.g. jdoe"
        placeholderTextColor={theme.colors.subtle}
        returnKeyType="search"
        selectionColor={theme.colors.primary}
        style={styles.input}
        value={value}
      />

      <Pressable
        disabled={loading}
        onPress={onSubmit}
        style={({ pressed }) => [
          styles.button,
          loading && styles.buttonDisabled,
          pressed && !loading && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>
          {loading ? "Searching…" : "Search"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.borderAccent,
    borderRadius: theme.radius.xl,
    borderWidth: 1,
    padding: theme.spacing.lg,
  },
  label: {
    color: theme.colors.muted,
    fontSize: theme.font.xs,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: theme.spacing.sm,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: theme.colors.backgroundAlt,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    color: theme.colors.text,
    fontSize: theme.font.lg,
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 14,
  },
  button: {
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.lg,
    paddingVertical: 15,
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: theme.colors.buttonText,
    fontSize: theme.font.md,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
