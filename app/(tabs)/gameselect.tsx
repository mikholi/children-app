import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function GameSelect() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Valitse peli! 🎮</Text>

      <View style={styles.cardsRow}>
        <Pressable
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          onPress={() => router.push("/letters")}
        >
          <Image
            source={require("../../assets/images/game_select_alphabets.png")}
            style={styles.cardImage}
            resizeMode="contain"
          />
          <Text style={styles.cardLabel}>🔤 AAKKOSPELI</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          onPress={() => router.push("/numbers")}
        >
          <Image
            source={require("../../assets/images/game_select_numbers.png")}
            style={styles.cardImage}
            resizeMode="contain"
          />
          <Text style={styles.cardLabel}>🔢 MATIKKAPELI</Text>
        </Pressable>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#AEE6F9",
    paddingHorizontal: 20,
    gap: 24,
  },
  heading: {
    fontSize: 30,
    fontFamily: "Fredoka_700Bold",
    color: "#1a5f7a",
  },
  cardsRow: {
    flexDirection: "row",
    gap: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 16,
    alignItems: "center",
    width: 148,
    shadowColor: "#000",
    shadowOpacity: 0.14,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.96 }],
  },
  cardImage: {
    width: 110,
    height: 130,
    marginBottom: 10,
  },
  cardLabel: {
    fontSize: 15,
    fontFamily: "Fredoka_600SemiBold",
    color: "#FF6F61",
    textAlign: "center",
  },
});
