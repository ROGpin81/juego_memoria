import React, { useContext, useEffect } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { GameContext } from "../context/GameContext";
import GameBoard from "./GameBoard";
import GameHistory from "./GameHistory";

export default function GameScreen() {
  const { startGame, started, message } = useContext(GameContext);

  useEffect(() => {
    if (!message) return;
    Alert.alert("Resultado", message);
  }, [message]);

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Juego de Memoria</Text>

      <Pressable style={styles.button} onPress={startGame}>
        <Text style={styles.buttonText}>
          {started ? "Reiniciar" : "Iniciar a jugar"}
        </Text>
      </Pressable>

      <GameBoard />

      <GameHistory />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 40,
    backgroundColor: "#FAFAFA",
  },
  h1: { fontSize: 22, fontWeight: "800", marginBottom: 12 },
  button: {
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#2F6FED",
  },
  buttonText: { color: "#FFF", fontWeight: "700" },
});
