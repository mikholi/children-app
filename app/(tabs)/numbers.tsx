import { StyleSheet, Text, View } from "react-native";

export default function NumbersScreen() {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 32 }}>🔢 Numeropeli</Text>
    </View>
  );  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#AEE6F9",
  }


});
