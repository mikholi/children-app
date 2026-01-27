import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="numbers"
        options={{
          title: "Numerot",
          tabBarIcon: () => <Text style={{ fontSize: 24 }}>🔢</Text>,
        }}
      />
      <Tabs.Screen
        name="letters"
        options={{
          title: "Aakkoset",
          tabBarIcon: () => <Text style={{ fontSize: 24 }}>🔤</Text>,
        }}
      />
    </Tabs>
  );
}
