import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View, } from "react-native";
import Header from "./components/Header";

export default function GameSelect() {

    const router = useRouter();

    const handleAlphabetPress = () => {
        console.log("Alphabets pressed");
        router.push("/letters"); 
    };

    const handleNumbersPressed = () => {
        console.log("Numbers pressed");
        router.push("/numbers"); 
    };

    return (
        
        <View style={styles.container}>
            <Header />
            <Text style={styles.button}>
                <Text style={styles.buttonText}>AAKKOSPELI</Text>
            </Text>
            <Pressable onPress={handleAlphabetPress}>
                <Image
                    source={require("../../assets/images/game_select_alphabets.png")}
                    style={styles.image_alpha}
                    resizeMode="contain"
                />
            </Pressable>
            <Text style={styles.button}>
                <Text style={styles.buttonText}>MATIKKAPELI</Text>
            </Text>
            <Pressable onPress={handleNumbersPressed}>
                <Image
                    source={require("../../assets/images/game_select_numbers.png")}
                    style={styles.image_numbers}
                    resizeMode="contain"
                />
            </Pressable>
            <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                    Valitse ylläolevista kuvista kumpaa peliä haluat pelata. 🙂
                </Text>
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
    },
    image_numbers: {
        width: 150,
        height: 180,
        marginBottom: 10,
        borderRadius: 24,
        
    },
    image_alpha: {
        width: 150,
        height: 180,
        marginBottom: 1,
        borderRadius: 24,
        marginTop: 15,
    },
    infoBox: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    maxWidth: 260,
  },
  infoText: {
    textAlign:"center",
    fontSize: 16,
    marginBottom: 4,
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
});