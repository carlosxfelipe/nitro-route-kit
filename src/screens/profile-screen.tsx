import { useMemo, useState } from "react";
import { Platform } from "nitro-ui-core";
import { isLiquidGlassSupported, LiquidGlassView } from "nitro-ui-glass";
import {
  Image,
  ScrollView,
  ScrollViewContent,
  TapGestureRecognizer,
  Text,
  useColorScheme,
  useSafeAreaInsets,
  View,
} from "nitro-ui-renderer";
import profileIcon from "../assets/icons/profile.svg";

const buttonBackground = isLiquidGlassSupported
  ? undefined
  : "rgba(120, 120, 128, 0.16)";

interface ProfileStat {
  label: string;
  value: string;
}

const PROFILE_STATS: ProfileStat[] = [
  { label: "Routes", value: "12" },
  { label: "Saved", value: "28" },
  { label: "Km", value: "148" },
];

export function ProfileScreen() {
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const isDark = colorScheme === "dark";
  const textColor = isDark ? "white" : "black";
  const mutedColor = isDark ? 0x9e9ea7ff : 0x666666ff;
  const cardBackground = isDark ? 0x1c1c1eff : 0xf2f2f7ff;
  const dividerColor = isDark ? 0x2c2c2eff : 0xe5e5eaff;
  const avatarBackground = isDark ? 0x2c2c2eff : 0xe5e5eaff;

  const toggleNotifications = useMemo(() => {
    const gesture = new TapGestureRecognizer();
    gesture.onTap = () => {
      setNotificationsEnabled((prev) => !prev);
    };
    return [gesture];
  }, []);

  return (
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
              background: avatarBackground,
            }}
          >
            <Image
              image={Platform.select({
                ios: { sfSymbol: "person.fill" },
                android: profileIcon,
              })}
              resizeMode="contain"
              layout={{ width: 40, height: 40 }}
              style={{ tintColor: textColor }}
            />
          </View>

          <Text
            fontSize={24}
            color={textColor}
            numberOfLines={1}
            iosRenderer="core-text"
          >
            Carlos Felipe
          </Text>
          <Text
            fontSize={14}
            color={mutedColor}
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
            background: cardBackground,
          }}
        >
          {PROFILE_STATS.map((stat) => (
            <View key={stat.label} layout={{ alignItems: "center", flex: 1 }}>
              <Text
                fontSize={20}
                color={textColor}
                numberOfLines={1}
                iosRenderer="core-text"
              >
                {stat.value}
              </Text>
              <Text
                fontSize={12}
                color={mutedColor}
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
          color={mutedColor}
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
            background: cardBackground,
          }}
        >
          <View
            layout={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingVertical: 14,
              paddingHorizontal: 16,
            }}
            gestureRecognizers={toggleNotifications}
          >
            <Text
              fontSize={16}
              color={textColor}
              numberOfLines={1}
              iosRenderer="core-text"
            >
              Notifications
            </Text>
            <Text
              fontSize={15}
              color={mutedColor}
              numberOfLines={1}
              iosRenderer="core-text"
            >
              {notificationsEnabled ? "On" : "Off"}
            </Text>
          </View>

          <View
            layout={{ height: 1, marginHorizontal: 16 }}
            style={{ background: dividerColor }}
          />

          <View
            layout={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingVertical: 14,
              paddingHorizontal: 16,
            }}
          >
            <Text
              fontSize={16}
              color={textColor}
              numberOfLines={1}
              iosRenderer="core-text"
            >
              Appearance
            </Text>
            <Text
              fontSize={15}
              color={mutedColor}
              numberOfLines={1}
              iosRenderer="core-text"
            >
              {isDark ? "Dark" : "Light"}
            </Text>
          </View>
        </View>

        <View layout={{ alignItems: "center" }}>
          <LiquidGlassView
            interactive
            style={{ cornerRadius: 22, background: buttonBackground }}
            layout={{ paddingVertical: 12, paddingHorizontal: 24 }}
            gestureRecognizers={toggleNotifications}
          >
            <Text color={textColor} numberOfLines={1} iosRenderer="core-text">
              {notificationsEnabled
                ? "Mute Notifications"
                : "Enable Notifications"}
            </Text>
          </LiquidGlassView>
        </View>
      </ScrollViewContent>
    </ScrollView>
  );
}
