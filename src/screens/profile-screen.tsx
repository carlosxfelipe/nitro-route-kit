import { useState } from "react";
import { Platform } from "nitro-ui-core";
import {
  Appearance,
  type ColorSchemeOverride,
  Image,
  ScrollView,
  ScrollViewContent,
  Text,
  useSafeAreaInsets,
  View,
} from "nitro-ui-renderer";

import profileIcon from "../assets/icons/profile.svg";
import { AppSwitch } from "../components/core";
import {
  pulseTapFeedback,
  useTapGesture,
} from "../components/core/press-gesture";
import { testIds } from "../constants";
import { useAppTheme } from "../theme";

interface ProfileStat {
  label: string;
  value: string;
}

const PROFILE_STATS: ProfileStat[] = [
  { label: "Routes", value: "12" },
  { label: "Saved", value: "28" },
  { label: "Km", value: "148" },
];

const APPEARANCE_OPTIONS: ReadonlyArray<{
  value: ColorSchemeOverride;
  label: string;
}> = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "auto", label: "System" },
];

let persistedAppearanceMode: ColorSchemeOverride = "auto";

function AppearanceOption({
  label,
  selected,
  onSelect,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  const { colors } = useAppTheme();
  const tap = useTapGesture((view) => {
    pulseTapFeedback(view, 0.78);
    onSelect();
  });

  return (
    <View
      gestureRecognizers={tap}
      layout={{
        flex: 1,
        paddingVertical: 8,
        alignItems: "center",
        justifyContent: "center",
      }}
      style={{
        cornerRadius: 8,
        background: selected ? colors.primary : colors.surfaceContainerHigh,
      }}
    >
      <Text
        fontSize={13}
        fontWeight="semibold"
        color={selected ? colors.onPrimary : colors.onSurface}
        numberOfLines={1}
        iosRenderer="core-text"
      >
        {label}
      </Text>
    </View>
  );
}

export function ProfileScreen() {
  const { isDark, colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [appearanceMode, setAppearanceMode] = useState<ColorSchemeOverride>(
    persistedAppearanceMode,
  );

  const toggleNotificationsTap = useTapGesture(() => {
    setNotificationsEnabled((prev) => !prev);
  });

  const selectAppearance = (mode: ColorSchemeOverride) => {
    persistedAppearanceMode = mode;
    setAppearanceMode(mode);
    Appearance.setColorScheme(mode);
  };

  const appearanceLabel =
    appearanceMode === "auto"
      ? `System (${isDark ? "Dark" : "Light"})`
      : isDark
        ? "Dark"
        : "Light";

  return (
    <View layout={{ flex: 1 }} style={{ background: colors.surface }}>
      <ScrollView
        layout={{ flex: 1 }}
        contentInsetAdjustmentBehavior="never"
        showsVerticalScrollIndicator={false}
      >
        <ScrollViewContent
          layout={{
            paddingTop: insets.top + 24,
            paddingBottom: insets.bottom + 24,
            paddingLeft: insets.left + 20,
            paddingRight: insets.right + 20,
          }}
        >
          <View layout={{ alignItems: "center", marginBottom: 24 }}>
            <View
              layout={{
                width: 88,
                height: 88,
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 14,
              }}
              style={{
                cornerRadius: 44,
                background: colors.surfaceContainerHigh,
              }}
            >
              <Image
                image={Platform.select({
                  ios: { sfSymbol: "person.fill" },
                  android: profileIcon,
                })}
                resizeMode="contain"
                layout={{ width: 40, height: 40 }}
                style={{ tintColor: colors.onSurface }}
              />
            </View>

            <Text
              fontSize={24}
              color={colors.onSurface}
              numberOfLines={1}
              iosRenderer="core-text"
            >
              Carlos Felipe
            </Text>
            <Text
              fontSize={14}
              color={colors.onSurfaceVariant}
              layout={{ marginTop: 4 }}
              numberOfLines={1}
              iosRenderer="core-text"
            >
              @carlosxfelipe
            </Text>
          </View>

          <View
            layout={{
              flexDirection: "row",
              justifyContent: "space-around",
              paddingVertical: 16,
              paddingHorizontal: 12,
              marginBottom: 24,
            }}
            style={{
              cornerRadius: 16,
              background: colors.surfaceContainerLow,
            }}
          >
            {PROFILE_STATS.map((stat) => (
              <View key={stat.label} layout={{ alignItems: "center", flex: 1 }}>
                <Text
                  fontSize={20}
                  color={colors.onSurface}
                  numberOfLines={1}
                  iosRenderer="core-text"
                >
                  {stat.value}
                </Text>
                <Text
                  fontSize={12}
                  color={colors.onSurfaceVariant}
                  layout={{ marginTop: 2 }}
                  numberOfLines={1}
                  iosRenderer="core-text"
                >
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>

          <Text
            fontSize={13}
            color={colors.onSurfaceVariant}
            layout={{ marginBottom: 8, marginLeft: 4 }}
            numberOfLines={1}
            iosRenderer="core-text"
          >
            PREFERENCES
          </Text>

          <View
            layout={{ marginBottom: 20 }}
            style={{
              cornerRadius: 16,
              background: colors.surfaceContainerLow,
            }}
          >
            <View
              layout={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                paddingVertical: 12,
                paddingHorizontal: 16,
              }}
            >
              <View
                gestureRecognizers={toggleNotificationsTap}
                layout={{ flex: 1, paddingVertical: 4 }}
              >
                <Text
                  fontSize={16}
                  color={colors.onSurface}
                  numberOfLines={1}
                  iosRenderer="core-text"
                >
                  Notifications
                </Text>
              </View>
              <AppSwitch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                testID={testIds.profile.notificationsSwitch}
                accessibilityLabel="Notifications"
              />
            </View>

            <View
              layout={{ height: 1, marginHorizontal: 16 }}
              style={{ background: colors.outlineVariant }}
            />

            <View
              layout={{
                paddingVertical: 14,
                paddingHorizontal: 16,
                gap: 12,
              }}
            >
              <View
                layout={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text
                  fontSize={16}
                  color={colors.onSurface}
                  numberOfLines={1}
                  iosRenderer="core-text"
                >
                  Appearance
                </Text>
                <Text
                  fontSize={15}
                  color={colors.onSurfaceVariant}
                  numberOfLines={1}
                  iosRenderer="core-text"
                >
                  {appearanceLabel}
                </Text>
              </View>

              <View
                layout={{
                  flexDirection: "row",
                  gap: 8,
                }}
              >
                {APPEARANCE_OPTIONS.map((option) => (
                  <AppearanceOption
                    key={option.value}
                    label={option.label}
                    selected={appearanceMode === option.value}
                    onSelect={() => selectAppearance(option.value)}
                  />
                ))}
              </View>
            </View>
          </View>
        </ScrollViewContent>
      </ScrollView>
    </View>
  );
}
