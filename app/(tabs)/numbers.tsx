import { StyleSheet, Text, View } from "react-native";

export default function NumbersScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔢 Matikkapeli</Text>
      <Text style={styles.subtitle}>Tulossa pian!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#AEE6F9",
    gap: 12,
  },
  title: {
    fontSize: 36,
    fontFamily: "Fredoka_700Bold",
    color: "#1a5f7a",
  },
  subtitle: {
    fontSize: 20,
    fontFamily: "Fredoka_500Medium",
    color: "#4a8fa8",
  },
});
