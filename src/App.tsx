import { Platform } from "nitro-ui-core";
import {
  createBottomTabNavigator,
  createStackNavigator,
  NavigationContainer,
} from "nitro-ui-navigation";
import { Image, Text, View } from "nitro-ui-renderer";
import exploreIcon from "./assets/icons/explore.svg";
import homeIcon from "./assets/icons/home.svg";
import profileIcon from "./assets/icons/profile.svg";
import logo from "./assets/logo.svg";
import { ExploreScreen } from "./screens/explore-screen";
import { ProfileScreen } from "./screens/profile-screen";
import { useAppTheme } from "./theme";

const Tab = createBottomTabNavigator();
const ExploreStackNavigator = createStackNavigator<{
  ExploreMain: undefined;
}>();

function ExploreStack() {
  const { colors } = useAppTheme();
  return (
    <ExploreStackNavigator.Navigator>
      <ExploreStackNavigator.Screen
        name="ExploreMain"
        component={ExploreScreen}
        options={{
          title: "Explore",
          headerTintColor: Platform.select({
            ios: undefined,
            android: colors.onSurface,
          }),
        }}
      />
    </ExploreStackNavigator.Navigator>
  );
}

function HomeScreen() {
  const { colors } = useAppTheme();
  return (
    <View
      layout={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      style={{ background: colors.surface }}
    >
      <Image
        image={logo}
        layout={{ width: 176, height: 80, marginBottom: 16 }}
      />
      <Text
        fontSize={28}
        color={colors.onSurface}
        numberOfLines={1}
        iosRenderer="core-text"
      >
        NitroUI
      </Text>
      <Text
        color={colors.onSurfaceVariant}
        layout={{ marginTop: 8 }}
        numberOfLines={1}
        iosRenderer="core-text"
      >
        Edit src/App.tsx to get started.
      </Text>
    </View>
  );
}

export function App() {
  const { colors } = useAppTheme();

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={Platform.select({
          ios: undefined,
          android: {
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.onSurfaceVariant,
            tabBarBackgroundColor: colors.surface,
            tabBarActiveIndicatorColor: colors.primaryContainer,
          },
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: Platform.select({
              ios: { sfSymbol: "house" },
              android: homeIcon,
            }),
          }}
        />
        <Tab.Screen
          name="Explore"
          component={ExploreStack}
          options={{
            tabBarIcon: Platform.select({
              ios: { sfSymbol: "safari" },
              android: exploreIcon,
            }),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarIcon: Platform.select({
              ios: { sfSymbol: "person" },
              android: profileIcon,
            }),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
