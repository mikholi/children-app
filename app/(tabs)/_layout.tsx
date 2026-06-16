import {
  Fredoka_400Regular,
  Fredoka_500Medium,
  Fredoka_600SemiBold,
  Fredoka_700Bold,
  useFonts,
} from "@expo-google-fonts/fredoka";
import { Tabs } from "expo-router";
import { ActivityIndicator, Image, Text, View } from "react-native";

function AppHeader() {
  return (
    <View
      style={{
        height: 60,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        overflow: "visible",
      }}
    >
      <Image
        source={require("../../assets/images/title_picture.png")}
        style={{ height: 182, resizeMode: "contain" }}
      />
    </View>
  );
}

export default function TabsLayout() {
  const [fontsLoaded] = useFonts({
    Fredoka_400Regular,
    Fredoka_500Medium,
    Fredoka_600SemiBold,
    Fredoka_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarLabelStyle: { fontFamily: "Fredoka_600SemiBold" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Koti",
          header: () => <AppHeader />,
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>🏠</Text>,
        }}
      />

      <Tabs.Screen
        name="gameselect"
        options={{
          title: "Pelit",
          header: () => <AppHeader />,
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>🎮</Text>,
        }}
      />

      <Tabs.Screen
        name="info"
        options={{
          title: "Info",
          header: () => <AppHeader />,
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>📖</Text>,
        }}
      />

      <Tabs.Screen
        name="highscores"
        options={{
          title: "Tulokset",
          header: () => <AppHeader />,
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>🏆</Text>,
        }}
      />

      <Tabs.Screen name="letters" options={{ href: null, header: () => <AppHeader /> }} />
      <Tabs.Screen name="numbers" options={{ href: null, header: () => <AppHeader /> }} />
      <Tabs.Screen name="components/Header" options={{ href: null }} />
    </Tabs>
  );
}