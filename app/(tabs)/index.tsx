import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";


export default function Index() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/monkey_mascot.png")}
        style={styles.image}
        resizeMode="contain"
        />
      <Text style={styles.title}>🐵 Tervetuloa! 🐵</Text>
      <Pressable style={styles.button} onPress={() => router.push("/(tabs)/NumbersScreen")}>
        <Text style={styles.buttonText}>Aloita</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#AEE6F9",
  },
  image: {
    width: 220,
    height: 220,
    marginBottom: 20,
    borderRadius: 24,
    
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#FF6F61",
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 16,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },
});
