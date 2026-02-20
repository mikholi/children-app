import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, View } from "react-native";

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
            <Pressable onPress={handleAlphabetPress}>
                <Image
                    source={require("../../assets/images/game_select_alphabets.png")}
                    style={styles.image_alpha}
                    resizeMode="contain"
                />
            </Pressable>

            <Pressable onPress={handleNumbersPressed}>
                <Image
                    source={require("../../assets/images/game_select_numbers.png")}
                    style={styles.image_numbers}
                    resizeMode="contain"
                />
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
    image_numbers: {
        width: 150,
        height: 180,
        marginBottom: 20,
        borderRadius: 24,
    },
    image_alpha: {
        width: 150,
        height: 180,
        marginBottom: 20,
        borderRadius: 24,
    }
});