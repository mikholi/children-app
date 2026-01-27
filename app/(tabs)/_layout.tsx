import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Aloitussivu",
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🏠</Text>,
        }}
      />

      {/* Nämä eivät näy tabbarissa, mutta ovat silti tabien sisällä */}
      <Tabs.Screen name="info" options={{ href: null }} />
      <Tabs.Screen name="letters" options={{ href: null }} />
      <Tabs.Screen name="numbers" options={{ href: null }} />
    </Tabs>
  );
}
