import { ScrollView, StyleSheet, Text, View, } from "react-native";

export default function InfoScreen() {
    return (
        <ScrollView contentContainerStyle={styles.container}>

            <View style={styles.infoBox}>

                <Text style={styles.title}>INFO</Text>
                <Text style={styles.infoText}>No niin, tähän sitten jotain ihme tekstiä</Text>

                </View>

            

        </ScrollView>
    );

    
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#AEE6F9",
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
        padding: 80,
        borderRadius: 24,
        width: "100%",
        maxWidth: 340,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowRadius: 8,
        elevation: 6,
    },
    infoText: {
        fontSize: 17,
        fontFamily: "Fredoka_400Regular",
        marginBottom: 6,
        color: "#333",
        textAlign: "center",
    }
})
