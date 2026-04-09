import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { theme } from "../constants/theme";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  disabled: boolean; // only disables the button, never the input
};

export default function SearchForm({ value, onChangeText, onSubmit, disabled }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Intra login</Text>
      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        // NOTE: input is ALWAYS editable — only the button is disabled
        editable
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
        disabled={disabled}
        onPress={onSubmit}
        style={({ pressed }) => [
          styles.button,
          disabled && styles.buttonDisabled,
          pressed && !disabled && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>Search</Text>
      </Pressable>
    </View>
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
  label: {
    color: theme.colors.muted,
    fontSize: theme.font.xs,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: theme.spacing.sm,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: theme.colors.bg,
    borderColor: theme.colors.primaryBorder,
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
  buttonPressed:  { opacity: 0.80 },
  buttonDisabled: { opacity: 0.35 },
  buttonText: {
    color: theme.colors.btnText,
    fontSize: theme.font.md,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});
