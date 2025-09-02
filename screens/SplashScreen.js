import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function SplashScreen() {
  return (
    <LinearGradient
      colors={["#2B5FA9", "#2B55C7", "#3F98E1", "#529A62"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Ícone */}
      <Image
        source={require("../assets/icon.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Pontinhos */}
      <Text style={styles.dots}>•••</Text>

      {/* Título */}
      <Text style={styles.title}>SmartCash</Text>

      {/* Subtítulo */}
      <Text style={styles.subtitle}>
        Seu assistente pessoal para gestão financeira inteligente
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  dots: {
    fontSize: 22,
    color: "#fff",
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#fff",
    lineHeight: 20,
  },
});
