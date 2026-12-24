import { Platform } from "nitro-ui-core";
import {
  createBottomTabNavigator,
  createStackNavigator,
  NavigationContainer,
} from "nitro-ui-navigation";
import { Image, Text, useColorScheme, View } from "nitro-ui-renderer";
import exploreIcon from "./assets/icons/explore.svg";
import homeIcon from "./assets/icons/home.svg";
import profileIcon from "./assets/icons/profile.svg";
import logo from "./assets/logo.svg";
import { ExploreScreen } from "./screens/explore-screen";
import { ProfileScreen } from "./screens/profile-screen";

const Tab = createBottomTabNavigator();
const ExploreStackNavigator = createStackNavigator<{
  ExploreMain: undefined;
}>();

function ExploreStack() {
  return (
    <ExploreStackNavigator.Navigator>
      <ExploreStackNavigator.Screen
        name="ExploreMain"
        component={ExploreScreen}
        options={{ title: "Explore" }}
      />
    </ExploreStackNavigator.Navigator>
  );
}

function HomeScreen() {
  const colorScheme = useColorScheme();
  return (
    <View layout={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Image
        image={logo}
        layout={{ width: 176, height: 80, marginBottom: 16 }}
      />
      <Text
        fontSize={28}
        color={colorScheme === "dark" ? "white" : "black"}
        numberOfLines={1}
        iosRenderer="core-text"
      >
        NitroUI
      </Text>
      <Text
        color={0x666666ff}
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
  return (
    <NavigationContainer>
      <Tab.Navigator>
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
