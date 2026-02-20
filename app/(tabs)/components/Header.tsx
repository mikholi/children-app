import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Header = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Lasten applikaatio</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 40,
    width: "100%",
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    marginBottom: 50,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default Header; 