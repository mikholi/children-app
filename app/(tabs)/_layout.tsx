import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Aloitus",
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🏠</Text>,
        }}
      />
      <Tabs.Screen  
        name="highscores"
        options={{
          title: "Huipputulokset",
          tabBarIcon: () => <Text style={{ fontSize: 20,}}>✅</Text>
        }}
      />

      {/* piilotetut navbarin linkit, ota myöhemmin käyttöön jos tarvii*/}
      <Tabs.Screen name="info" options={{ href: null }} />
      <Tabs.Screen name="letters" options={{ href: null }} />
      <Tabs.Screen name="numbers" options={{ href: null }} />
      <Tabs.Screen name="gameselect" options={{ href: null }} />
      <Tabs.Screen name="components/Header" options={{ href: null}} />
    </Tabs>
  );
}
