import { Tabs } from "expo-router";
import { Image, Text, View } from "react-native";

function ThinHeader() {
  return (
    <View
      style={{
        height: 60,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image
        source={require("../../assets/images/title_picture.png")}
        style={{
          height: 182,      // logon korkeus (säädä tätä)
          resizeMode: "contain",
        }}
      />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: true }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Koti",
          header: () => <ThinHeader />,
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🏠</Text>,
        }}
      />

      <Tabs.Screen  
        name="highscores"
        options={{
          title: "Tulokset",
          header: () => <ThinHeader />,
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🏆</Text>
        }}
      />

      <Tabs.Screen name="info" options={{ href: null, header: () => <ThinHeader /> }} />
      <Tabs.Screen name="letters" options={{ href: null, header: () => <ThinHeader /> }} />
      <Tabs.Screen name="numbers" options={{ href: null, header: () => <ThinHeader /> }} />
      <Tabs.Screen name="gameselect" options={{ href: null, header: () => <ThinHeader /> }} />
      <Tabs.Screen name="components/Header" options={{ href: null }} />
    </Tabs>
  );
}