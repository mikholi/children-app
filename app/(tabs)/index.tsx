import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require("../../assets/images/monkey_mascot.png")}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.title}>🐵 TERVETULOA! 🐵</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Mitä tällä applikaatiolla voi tehdä?</Text>
        <Text style={styles.infoText}>🎮 Pelata hauskoja pelejä</Text>
        <Text style={styles.infoText}>🧠 Oppia uusia asioita</Text>
        <Text style={styles.infoText}>🐵 Tavata apinaystäviä</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#AEE6F9",
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 16,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: "#fff",
  },
  title: {
    fontSize: 34,
    fontFamily: "Fredoka_700Bold",
    marginBottom: 24,
    color: "#1a5f7a",
    textAlign: "center",
  },
  infoBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 24,
    width: "100%",
    maxWidth: 340,
    marginBottom: 28,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
  },
  infoTitle: {
    fontSize: 18,
    fontFamily: "Fredoka_600SemiBold",
    marginBottom: 12,
    textAlign: "center",
    color: "#1a5f7a",
  },
  infoText: {
    fontSize: 17,
    fontFamily: "Fredoka_400Regular",
    marginBottom: 6,
    color: "#333",
    textAlign: "center"
  },
});
