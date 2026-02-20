import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Header from "./components/Header"; // iso H ja default import

export default function Index() {
  return (
    <View style={styles.container}>
      {/* Header näkyy aina ylhäällä */}
      <Header />

      {/* Pääsisältö */}
      <Image
        source={require("../../assets/images/monkey_mascot.png")}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.title}>🐵 Tervetuloa! 🐵</Text>
      <Pressable style={styles.button} onPress={() => router.push("../info")}>
        <Text style={styles.buttonText}>INFO</Text>
      </Pressable>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Mitä tällä applikaatiolla voi tehdä?</Text>
        <Text style={styles.infoText}>🎮 Pelata hauskoja pelejä</Text>
        <Text style={styles.infoText}>🧠 Oppia uusia asioita</Text>
        <Text style={styles.infoText}>🐵 Tavata apinaystäviä</Text>
      </View>

      <Pressable style={styles.button} onPress={() => router.push("../gameselect")}>
        <Text style={styles.buttonText}>PELIN VALINTA</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#AEE6F9",
    alignItems: "center", // keskittää vaakasuunnassa
  },
  image: {
    width: 220,
    height: 220,
    marginBottom: 20,
    borderRadius: 24,
    marginTop: -20,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#FF6F61",
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 16,
    marginTop: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },
  infoBox: {
    marginTop: 24,
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    width: "90%",
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  infoText: {
    fontSize: 16,
    marginBottom: 4,
  },
});