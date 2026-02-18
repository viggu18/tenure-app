import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  View,
  Image,
  Modal,
  type ViewStyle,
} from "react-native";
import { useForm, useWatch } from "react-hook-form";
import * as ImagePicker from "expo-image-picker";
import DateTimePicker, { type DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../../theme";
import { setOnboardingCompleted } from "../../../services/auth/storage";
import {
  Button,
  FormBottomSheetSelect,
  Card,
  FormChips,
  FormError,
  FormInput,
  FormSelect,
  Input,
  Screen,
  Text,
} from "../../../shared/components";

const GENDERS = ["Man", "Woman", "Other"] as const;
const LANGUAGES = ["Kannada", "Malayalam", "Tulu", "Tamil", "Hindi"] as const;
const CATEGORY_CHIPS = ["Movie Mate", "Travel Mate"] as const;
const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"] as const;
const VEHICLES = ["Bike (petrol)", "Car (electric)"] as const;
const PROFESSIONS = ["Designer", "Student", "Engineer", "Creator", "Entrepreneur"] as const;
const COUNTRIES = ["India", "UAE", "Singapore"] as const;
const STATES = ["Karnataka", "Kerala", "Goa"] as const;
const DISTRICTS = ["Bengaluru", "Mysuru", "Mangaluru"] as const;
const CATEGORIES = ["Movie Mate", "Travel Mate", "Foodie", "Explorer"] as const;
const TIMES = ["10:00 AM - 6:00 PM", "9:00 AM - 5:00 PM", "2:00 PM - 10:00 PM"] as const;

interface OnboardingFormValues {
  fullName: string;
  gender: string;
  dobDate: string;
  country: string;
  stateRegion: string;
  district: string;
  zip: string;
  languages: string[];
  category: string;
  rate: string;
  timeRange: string;
  days: string[];
  vehicles: string[];
  professions: string[];
  about: string;
}

const formatDate = (date: Date) => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

export const OnboardingScreen = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [socialLink, setSocialLink] = useState("");
  const [socialLinks, setSocialLinks] = useState<string[]>([]);
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [galleryUris, setGalleryUris] = useState<string[]>([]);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [draftDate, setDraftDate] = useState<Date>(new Date(2000, 0, 1));

  const {
    control,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<OnboardingFormValues>({
    defaultValues: {
      fullName: "",
      gender: "",
      dobDate: "",
      country: "",
      stateRegion: "",
      district: "",
      zip: "",
      languages: [],
      category: "",
      rate: "",
      timeRange: TIMES[0],
      days: [],
      vehicles: [],
      professions: [],
      about: "",
    },
    mode: "onChange",
  });

  const values = useWatch({ control });
  const countryOptions = useMemo(() => COUNTRIES.map((item) => ({ label: item, value: item })), []);
  const stateOptions = useMemo(() => STATES.map((item) => ({ label: item, value: item })), []);
  const districtOptions = useMemo(() => DISTRICTS.map((item) => ({ label: item, value: item })), []);

  const progressAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    progressAnim.setValue(0);
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 240,
      useNativeDriver: true,
    }).start();
  }, [step, progressAnim]);

  const pickImage = async (multiple: boolean) => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) return;

      const result = await ImagePicker.launchImageLibraryAsync({
        quality: 0.8,
      });

      if (result.canceled) return;

      const assets = result.assets ?? [];
      const uris = assets.map((asset) => asset.uri);

      if (!uris.length) return;

      if (!multiple) {
        setAvatarUri(uris[0]);
        return;
      }

      setGalleryUris((prev) => [...prev, uris[0]].slice(0, 4));
    } catch (error) {
      // Keep runtime stable but surface debug signal in dev tools.
      console.warn("Image picker failed", error);
    }
  };

  const handleDateChange = (event: DateTimePickerEvent, date?: Date) => {
    if (event.type === "dismissed") {
      setShowDatePicker(false);
      return;
    }

    if (!date) return;

    if (Platform.OS === "ios") {
      setDraftDate(date);
      return;
    }

    setSelectedDate(date);
    setValue("dobDate", formatDate(date), { shouldValidate: true });
    setShowDatePicker(false);
  };

  const openDatePicker = () => {
    const initialDate = selectedDate ?? new Date(2000, 0, 1);
    setDraftDate(initialDate);
    setShowDatePicker(true);
  };

  const confirmDateSelection = () => {
    setSelectedDate(draftDate);
    setValue("dobDate", formatDate(draftDate), { shouldValidate: true });
    setShowDatePicker(false);
  };

  const isStep1Valid =
    (values.fullName?.trim().length ?? 0) > 0 && (values.dobDate?.trim().length ?? 0) > 0;

  const isStep2Valid =
    values.country?.trim() &&
    values.stateRegion?.trim() &&
    values.district?.trim() &&
    values.zip?.trim() &&
    (values.languages?.length ?? 0) > 0 &&
    values.category?.trim() &&
    Number(values.rate) > 0;

  const isStep3Valid = (values.about?.trim().length ?? 0) >= 10;

  const handleNext = async () => {
    if (step === 1) {
      const ok = await trigger(["fullName", "dobDate"]);
      if (!ok) return;
    }

    if (step === 2) {
      const ok = await trigger([
        "country",
        "stateRegion",
        "district",
        "zip",
        "languages",
        "category",
        "rate",
      ]);
      if (!ok) return;
    }

    setStep((prev) => Math.min(prev + 1, 3));
  };

  const handleFinish = async () => {
    const ok = await trigger(["about"]);
    if (!ok || loading) return;
    setLoading(true);
    setTimeout(async () => {
      await setOnboardingCompleted(true);
      setLoading(false);
      navigation.reset({
        index: 0,
        routes: [{ name: "Tabs" as never }],
      });
    }, 900);
  };

  const styles = useMemo(() => {
    const avatarSize = theme.spacing.xxl + theme.spacing.lg;
    const thumbSize = theme.spacing.lg + theme.spacing.sm;

    return {
      header: {
        marginBottom: theme.spacing.lg,
      } as ViewStyle,
      stepRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: theme.spacing.sm,
      } as ViewStyle,
      card: {
        marginBottom: theme.spacing.lg,
      } as ViewStyle,
      section: {
        marginBottom: theme.spacing.lg,
      } as ViewStyle,
      row: {
        flexDirection: "row",
        alignItems: "center",
        flexWrap: "wrap",
        gap: theme.spacing.sm,
      } as ViewStyle,
      avatar: {
        width: avatarSize,
        height: avatarSize,
        borderRadius: avatarSize / 2,
        backgroundColor: theme.colors.primarySoft,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: theme.colors.primary,
        overflow: "hidden",
      } as ViewStyle,
      avatarImage: {
        width: "100%",
        height: "100%",
      } as ViewStyle,
      thumbBox: {
        width: thumbSize,
        height: thumbSize,
        borderRadius: theme.radius.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      } as ViewStyle,
      thumbImage: {
        width: "100%",
        height: "100%",
      } as ViewStyle,
      inputRow: {
        flexDirection: "row",
        gap: theme.spacing.sm,
      } as ViewStyle,
      divider: {
        height: theme.spacing.xs / 4,
        backgroundColor: theme.colors.border,
        marginVertical: theme.spacing.sm,
      } as ViewStyle,
      dropdown: {
        ...theme.inputs.default.container,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      } as ViewStyle,
      socialRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: theme.spacing.sm,
      } as ViewStyle,
      socialInput: {
        flex: 1,
      } as ViewStyle,
      linkChip: {
        marginTop: theme.spacing.sm,
        flexDirection: "row",
        flexWrap: "wrap",
        gap: theme.spacing.sm,
      } as ViewStyle,
      stepContainer: {
        opacity: progressAnim,
        transform: [
          {
            translateX: progressAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [theme.spacing.md, 0],
            }),
          },
        ],
      } as ViewStyle,
      sectionTitle: {
        marginBottom: theme.spacing.sm,
      } as ViewStyle,
    };
  }, [theme, progressAnim]);

  const StepHeader = (
    <View style={styles.header}>
      <View style={styles.stepRow}>
        <Text variant="bodySmall" color="textSecondary">
          Step {step} of 3
        </Text>
      </View>
      <Text variant="h2">Let’s set up your profile</Text>
      <Text variant="bodySmall" color="textSecondary">
        A few quick steps to help others discover you.
      </Text>
    </View>
  );

  return (
    <Screen safe scroll>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {StepHeader}

        <Animated.View style={styles.stepContainer}>
          {step === 1 ? (
            <Card style={styles.card}>
              <View style={styles.section}>
                <Text variant="title" style={styles.sectionTitle}>
                  Basic Profile
                </Text>
                <View style={styles.row}>
                  <Pressable style={styles.avatar} onPress={() => pickImage(false)}>
                    {avatarUri ? (
                      <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
                    ) : (
                      <Text variant="h3" color="primary">
                        +
                      </Text>
                    )}
                  </Pressable>
                  <View style={styles.row}>
                    {Array.from({ length: 4 }).map((_, index) => {
                      const uri = galleryUris[index];
                      return (
                        <Pressable key={`thumb-${index}`} style={styles.thumbBox} onPress={() => pickImage(true)}>
                          {uri ? (
                            <Image source={{ uri }} style={styles.thumbImage} />
                          ) : (
                            <Text variant="caption" color="textMuted">
                              +
                            </Text>
                          )}
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              </View>

              <View style={styles.section}>
                <FormInput
                  control={control}
                  name="fullName"
                  label="Full Name"
                  placeholder="Your full name"
                  rules={{ required: "Name is required" }}
                />
              </View>

              <View style={styles.section}>
                <FormChips
                  control={control}
                  name="gender"
                  label="Gender"
                  options={[...GENDERS]}
                  multi={false}
                />
              </View>

              <View style={styles.section}>
                <Text variant="bodySmall" color="textSecondary" style={styles.sectionTitle}>
                  Date of Birth
                </Text>
                <Pressable style={styles.dropdown} onPress={openDatePicker}>
                  <Text variant="bodySmall" color={values.dobDate ? "textPrimary" : "textMuted"}>
                    {values.dobDate || "Select date"}
                  </Text>
                </Pressable>
                <FormError message={errors.dobDate?.message} />
              </View>

              <Button
                title="Next"
                onPress={handleNext}
                disabled={!isStep1Valid}
                fullWidth
              />
            </Card>
          ) : null}

          {step === 2 ? (
            <Card style={styles.card}>
              <View style={styles.section}>
                <Text variant="title" style={styles.sectionTitle}>
                  Primary Location
                </Text>
                <FormBottomSheetSelect
                  control={control}
                  name="country"
                  label="Country"
                  placeholder="Select Country"
                  options={countryOptions}
                  rules={{ required: "Country is required" }}
                />
                <View style={styles.divider} />
                <FormBottomSheetSelect
                  control={control}
                  name="stateRegion"
                  label="State"
                  placeholder="Select State"
                  options={stateOptions}
                  rules={{ required: "State is required" }}
                />
                <View style={styles.divider} />
                <FormBottomSheetSelect
                  control={control}
                  name="district"
                  label="District"
                  placeholder="Select District"
                  options={districtOptions}
                  rules={{ required: "District is required" }}
                />
                <View style={styles.divider} />
                <FormInput
                  control={control}
                  name="zip"
                  label="Zip Code"
                  placeholder="Zip Code"
                  keyboardType="number-pad"
                  rules={{ required: "Zip code is required" }}
                />
              </View>

              <View style={styles.section}>
                <FormChips
                  control={control}
                  name="languages"
                  label="Language Known"
                  options={[...LANGUAGES]}
                  rules={{
                    validate: (value) =>
                      (value?.length ?? 0) > 0 || "Select at least one language",
                  }}
                />
              </View>

              <View style={styles.section}>
                <Text variant="title" style={styles.sectionTitle}>
                  Category
                </Text>
                <FormSelect
                  control={control}
                  name="category"
                  placeholder="Select Category"
                  options={[...CATEGORIES]}
                  rules={{ required: "Category is required" }}
                />
                <View style={styles.row}>
                  {CATEGORY_CHIPS.map((item) => {
                    const selected = values.category === item;
                    return (
                      <Pressable
                        key={item}
                        onPress={() => setValue("category", item, { shouldValidate: true })}
                        style={[
                          {
                            paddingHorizontal: theme.spacing.md,
                            paddingVertical: theme.spacing.xs,
                            borderRadius: theme.radius.lg,
                            borderWidth: 1,
                            borderColor: theme.colors.border,
                          },
                          selected
                            ? {
                                backgroundColor: theme.colors.primarySoft,
                                borderColor: theme.colors.primary,
                              }
                            : null,
                        ]}
                      >
                        <Text variant="bodySmall" color={selected ? "textPrimary" : "textSecondary"}>
                          {item}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
                <FormError message={errors.category?.message} />
              </View>

              <View style={styles.section}>
                <FormInput
                  control={control}
                  name="rate"
                  label="Rate"
                  placeholder="₹ per hour"
                  keyboardType="numeric"
                  rules={{
                    required: "Rate is required",
                    validate: (value) => Number(value) > 0 || "Enter a valid rate",
                  }}
                />
              </View>

              <Button
                title="Next"
                onPress={handleNext}
                disabled={!isStep2Valid}
                fullWidth
              />
            </Card>
          ) : null}

          {step === 3 ? (
            <Card style={styles.card}>
              <View style={styles.section}>
                <Text variant="title" style={styles.sectionTitle}>
                  Available Time
                </Text>
                <FormSelect
                  control={control}
                  name="timeRange"
                  options={[...TIMES]}
                  placeholder="Select Time"
                />
                <FormChips
                  control={control}
                  name="days"
                  options={[...DAYS]}
                  label="Available Days"
                />
              </View>

              <View style={styles.section}>
                <Text variant="title" style={styles.sectionTitle}>
                  Social Media Links
                </Text>
                <View style={styles.socialRow}>
                  <View style={styles.socialInput}>
                    <Input
                      value={socialLink}
                      onChangeText={setSocialLink}
                      placeholder="Add a link"
                    />
                  </View>
                  <Button
                    title="Add"
                    onPress={() => {
                      if (!socialLink.trim()) return;
                      setSocialLinks([...socialLinks, socialLink.trim()]);
                      setSocialLink("");
                    }}
                    variant="outline"
                  />
                </View>
                {socialLinks.length ? (
                  <View style={styles.linkChip}>
                    {socialLinks.map((link) => (
                      <Pressable
                        key={link}
                        onPress={() =>
                          setSocialLinks(socialLinks.filter((item) => item !== link))
                        }
                        style={{
                          paddingHorizontal: theme.spacing.md,
                          paddingVertical: theme.spacing.xs,
                          borderRadius: theme.radius.lg,
                          borderWidth: 1,
                          borderColor: theme.colors.primary,
                          backgroundColor: theme.colors.primarySoft,
                        }}
                      >
                        <Text variant="bodySmall" color="textPrimary">
                          {link}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                ) : null}
              </View>

              <View style={styles.section}>
                <FormChips
                  control={control}
                  name="vehicles"
                  label="Vehicle"
                  options={[...VEHICLES]}
                />
              </View>

              <View style={styles.section}>
                <FormChips
                  control={control}
                  name="professions"
                  label="I am"
                  options={[...PROFESSIONS]}
                />
              </View>

              <View style={styles.section}>
                <FormInput
                  control={control}
                  name="about"
                  label="About"
                  placeholder="Tell us about you"
                  multiline
                  numberOfLines={4}
                  rules={{
                    required: "About is required",
                    minLength: { value: 10, message: "Minimum 10 characters" },
                  }}
                />
              </View>

              <Button
                title="Save & Finish"
                onPress={handleFinish}
                disabled={!isStep3Valid || loading}
                loading={loading}
                fullWidth
              />
            </Card>
          ) : null}
        </Animated.View>
      </KeyboardAvoidingView>

      {showDatePicker && Platform.OS === "ios" ? (
        <Modal transparent animationType="fade" visible={showDatePicker}>
          <View
            style={{
              flex: 1,
              backgroundColor: theme.colors.overlay,
              justifyContent: "flex-end",
              padding: theme.spacing.md,
            }}
          >
            <View
              style={{
                backgroundColor: theme.colors.surface,
                borderRadius: theme.radius.lg,
                padding: theme.spacing.md,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: theme.spacing.sm,
                }}
              >
                <Button title="Cancel" variant="ghost" onPress={() => setShowDatePicker(false)} />
                <Button title="Done" variant="primary" onPress={confirmDateSelection} />
              </View>
              <DateTimePicker
                value={draftDate}
                mode="date"
                display="spinner"
                onChange={handleDateChange}
                maximumDate={new Date()}
              />
            </View>
          </View>
        </Modal>
      ) : null}

      {showDatePicker && Platform.OS !== "ios" ? (
        <DateTimePicker
          value={selectedDate ?? new Date(2000, 0, 1)}
          mode="date"
          display="default"
          onChange={handleDateChange}
          maximumDate={new Date()}
        />
      ) : null}
    </Screen>
  );
};
