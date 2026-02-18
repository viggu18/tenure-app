import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Button, Card, Screen, Text } from "../../../shared/components";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type Step = 1 | 2 | 3;

type CompanionParam = {
  id: string;
  name: string;
  age: number;
  rate: number;
  locationName: string;
  category: string;
};

type BookingFlowScreenProps = {
  route?: {
    params?: {
      companion?: CompanionParam;
    };
  };
};

const SERVICE_FEE_RATE = 0.1;
const DURATION_OPTIONS = [1, 2, 3] as const;
const TIME_SLOTS = [
  "09:00 AM",
  "11:00 AM",
  "01:00 PM",
  "03:00 PM",
  "05:00 PM",
  "07:00 PM",
] as const;
const DATE_OPTIONS = [
  "Mon 12",
  "Tue 13",
  "Wed 14",
  "Thu 15",
  "Fri 16",
  "Sat 17",
  "Sun 18",
] as const;
export const BookingFlowScreen = ({ route }: BookingFlowScreenProps) => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const companion = route?.params?.companion;

  const [step, setStep] = useState<Step>(1);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);

  const styles = useMemo(() => createStyles(theme), [theme]);

  const transition = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    transition.setValue(0);
    Animated.timing(transition, {
      toValue: 1,
      duration: 240,
      useNativeDriver: true,
    }).start();
  }, [step, transition]);

  useEffect(() => {
    if (!companion) {
      navigation.goBack();
    }
  }, [companion, navigation]);

  if (!companion) {
    return null;
  }

  const isStep1Valid = Boolean(selectedDate && selectedTime && duration);

  const subtotal = (duration ?? 0) * companion.rate;
  const fee = subtotal * SERVICE_FEE_RATE;
  const total = subtotal + fee;

  const bookingPayload = useMemo(
    () => ({
      companionId: companion.id,
      date: selectedDate,
      time: selectedTime,
      duration,
      rate: companion.rate,
      subtotal,
      fee,
      total,
    }),
    [companion.id, companion.rate, duration, fee, selectedDate, selectedTime, subtotal, total],
  );

  const progressWidth = `${(step / 3) * 100}%`;

  const handleNext = () => {
    if (!isStep1Valid) return;
    setStep(2);
  };

  const handleConfirmBooking = () => {
    if (isConfirming) return;
    setIsConfirming(true);
    setTimeout(() => {
      // Placeholder for API call with final payload.
      void bookingPayload;
      setIsConfirming(false);
      setStep(3);
    }, 900);
  };

  const handleCreateNewBooking = () => {
    setSelectedDate(null);
    setSelectedTime(null);
    setDuration(null);
    setStep(1);
  };

  const renderStep1 = () => {
    return (
      <Card shadow style={styles.stepCard}>
        <Text variant="title">Select Date & Time</Text>

        <View style={styles.sectionGroup}>
          <Text variant="bodySmall" color="textSecondary">
            Choose Date
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateScrollContent}>
            {DATE_OPTIONS.map((date) => {
              const selected = selectedDate === date;
              return (
                <Pressable
                  key={date}
                  style={[styles.chip, selected ? styles.chipSelected : styles.chipUnselected]}
                  onPress={() => setSelectedDate(date)}
                >
                  <Text variant="button" color={selected ? "primary" : "textSecondary"}>
                    {date}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.sectionGroup}>
          <Text variant="bodySmall" color="textSecondary">
            Choose Time Slot
          </Text>
          <View style={styles.timeGrid}>
            {TIME_SLOTS.map((slot) => {
              const selected = selectedTime === slot;
              return (
                <Pressable
                  key={slot}
                  style={[styles.timeChip, selected ? styles.chipSelected : styles.chipUnselected]}
                  onPress={() => setSelectedTime(slot)}
                >
                  <Text variant="button" color={selected ? "primary" : "textSecondary"}>
                    {slot}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.sectionGroup}>
          <Text variant="bodySmall" color="textSecondary">
            Select Duration
          </Text>
          <View style={styles.durationRow}>
            {DURATION_OPTIONS.map((option) => {
              const selected = duration === option;
              return (
                <Pressable
                  key={option}
                  style={[styles.chip, selected ? styles.chipSelected : styles.chipUnselected]}
                  onPress={() => setDuration(option)}
                >
                  <Text variant="button" color={selected ? "primary" : "textSecondary"}>
                    {option}h
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Button title="Next" fullWidth onPress={handleNext} disabled={!isStep1Valid} />
      </Card>
    );
  };

  const renderStep2 = () => {
    return (
      <Card shadow style={styles.stepCard}>
        <Text variant="title">Review Booking</Text>

        <View style={styles.reviewRows}>
          <View style={styles.reviewRow}>
            <Text variant="bodySmall" color="textSecondary">Companion</Text>
            <Text variant="bodySmall">{companion.name}</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text variant="bodySmall" color="textSecondary">Date</Text>
            <Text variant="bodySmall">{selectedDate}</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text variant="bodySmall" color="textSecondary">Time</Text>
            <Text variant="bodySmall">{selectedTime}</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text variant="bodySmall" color="textSecondary">Duration</Text>
            <Text variant="bodySmall">{duration} hour(s)</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text variant="bodySmall" color="textSecondary">Rate / hour</Text>
            <Text variant="bodySmall">INR {companion.rate}</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text variant="bodySmall" color="textSecondary">Subtotal</Text>
            <Text variant="bodySmall">INR {subtotal.toFixed(0)}</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text variant="bodySmall" color="textSecondary">Service fee (10%)</Text>
            <Text variant="bodySmall">INR {fee.toFixed(0)}</Text>
          </View>

          <View style={styles.separator} />

          <View style={styles.reviewRow}>
            <Text variant="title">Total</Text>
            <Text variant="title" color="primary">INR {total.toFixed(0)}</Text>
          </View>
        </View>

        <Button
          title="Confirm Booking"
          fullWidth
          onPress={handleConfirmBooking}
          loading={isConfirming}
        />
      </Card>
    );
  };

  const renderStep3 = () => {
    return (
      <View style={styles.confirmationWrap}>
        <View style={styles.checkCircle}>
          <Text variant="h1" color="primary">✓</Text>
        </View>

        <Text variant="h2" align="center">Booking Confirmed!</Text>

        <Card shadow style={styles.confirmationCard}>
          <View style={styles.reviewRow}>
            <Text variant="bodySmall" color="textSecondary">Companion</Text>
            <Text variant="bodySmall">{companion.name}</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text variant="bodySmall" color="textSecondary">Date</Text>
            <Text variant="bodySmall">{selectedDate}</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text variant="bodySmall" color="textSecondary">Time</Text>
            <Text variant="bodySmall">{selectedTime}</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text variant="bodySmall" color="textSecondary">Total</Text>
            <Text variant="bodySmall" color="primary">INR {total.toFixed(0)}</Text>
          </View>
        </Card>

        <Button
          title="Go to Chats"
          fullWidth
          onPress={() => navigation.navigate("Tabs" as never, { screen: "ChatList" } as never)}
        />
        <Button
          title="Create New Booking"
          variant="outline"
          fullWidth
          onPress={handleCreateNewBooking}
        />
      </View>
    );
  };

  return (
    <Screen safe scroll={false}>
      <View style={styles.container}>
        <View style={styles.topSection}>
          <Text variant="bodySmall" color="textSecondary">Step {step} of 3</Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: progressWidth }]} />
          </View>
        </View>

        <Animated.View
          style={[
            styles.stepContainer,
            {
              opacity: transition,
              transform: [
                {
                  translateY: transition.interpolate({
                    inputRange: [0, 1],
                    outputRange: [theme.spacing.sm, 0],
                  }),
                },
              ],
            },
          ]}
        >
          {step === 1 ? renderStep1() : null}
          {step === 2 ? renderStep2() : null}
          {step === 3 ? renderStep3() : null}
        </Animated.View>
      </View>
    </Screen>
  );
};

const createStyles = (theme: AppTheme) => {
  const chipBase: ViewStyle = {
    borderWidth: 1,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    alignItems: "center",
    justifyContent: "center",
  };

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    topSection: {
      marginBottom: theme.spacing.lg,
      gap: theme.spacing.sm,
    },
    progressTrack: {
      height: theme.spacing.xs,
      borderRadius: theme.radius.pill,
      backgroundColor: theme.colors.border,
      overflow: "hidden",
    },
    progressFill: {
      height: "100%",
      borderRadius: theme.radius.pill,
      backgroundColor: theme.colors.primary,
    },
    stepContainer: {
      flex: 1,
    },
    stepCard: {
      gap: theme.spacing.lg,
    },
    sectionGroup: {
      gap: theme.spacing.sm,
    },
    dateScrollContent: {
      gap: theme.spacing.sm,
      paddingRight: theme.spacing.sm,
    },
    chip: {
      ...chipBase,
    },
    timeChip: {
      ...chipBase,
      flex: 1,
      minWidth: theme.spacing.xxl + theme.spacing.xl,
    },
    chipSelected: {
      backgroundColor: theme.colors.primarySoft,
      borderColor: theme.colors.primary,
    },
    chipUnselected: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
    },
    timeGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: theme.spacing.sm,
    },
    durationRow: {
      flexDirection: "row",
      gap: theme.spacing.sm,
    },
    reviewRows: {
      gap: theme.spacing.sm,
    },
    reviewRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: theme.spacing.md,
    },
    separator: {
      height: theme.spacing.xs / theme.spacing.xs,
      backgroundColor: theme.colors.border,
      marginVertical: theme.spacing.xs,
    },
    confirmationWrap: {
      flex: 1,
      justifyContent: "center",
      gap: theme.spacing.lg,
    },
    checkCircle: {
      width: theme.spacing.xxl + theme.spacing.md,
      height: theme.spacing.xxl + theme.spacing.md,
      borderRadius: theme.radius.pill,
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "center",
      backgroundColor: theme.colors.primarySoft,
      borderWidth: 1,
      borderColor: theme.colors.primary,
      ...theme.shadows.card,
    },
    confirmationCard: {
      gap: theme.spacing.sm,
    },
  });
};
