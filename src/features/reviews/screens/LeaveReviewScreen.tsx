import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { StarRatingInput } from "../components/StarRatingInput";
import { useCreateReview } from "../useCreateReview";
import { theme } from "../../../theme/theme";

export const LeaveReviewScreen: React.FC<any> = ({ route, navigation }) => {
  const { bookingId } = route.params;
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const { submitReview, isSubmitting, error } = useCreateReview();

  const onSubmit = async () => {
    if (rating < 1) return;
    await submitReview({ bookingId, rating, comment: comment.trim() || undefined });
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={80}
    >
      <Text style={styles.title}>Leave a review</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Text style={styles.label}>Your rating</Text>
      <StarRatingInput value={rating} onChange={setRating} />

      <Text style={styles.label}>Comment</Text>
      <TextInput
        value={comment}
        onChangeText={setComment}
        placeholder="Share your experience"
        style={[styles.input, styles.textArea]}
        multiline
      />

      <Pressable
        style={[styles.button, rating < 1 && styles.buttonDisabled]}
        onPress={onSubmit}
        disabled={rating < 1 || isSubmitting}
      >
        <Text style={styles.buttonText}>{isSubmitting ? "Submitting..." : "Submit"}</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  label: {
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  textArea: {
    minHeight: 90,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.sm,
    alignItems: "center",
    marginTop: theme.spacing.md,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
  error: {
    color: theme.colors.danger,
    marginBottom: theme.spacing.sm,
  },
});
