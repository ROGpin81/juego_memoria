import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Card } from "../models/card";

type Props = {
  card: Card;
  disabled?: boolean;
  onPress: () => void;
};

export default function CardItem({ card, disabled, onPress }: Props) {
  const showValue = card.isFaceUp || card.isMatched;

  return (
    <Pressable onPress={onPress} disabled={disabled} style={styles.wrapper}>
      <View style={[styles.card, showValue ? styles.cardUp : styles.cardDown]}>
        <Text style={styles.text}>{showValue ? card.value : "?"}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: "25%", padding: 6 },
  card: {
    height: 60,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
  },
  cardDown: {
    backgroundColor: "#F2F2F2",
    borderColor: "#BDBDBD",
  },
  cardUp: {
    backgroundColor: "#E8F0FF",
    borderColor: "#2F6FED",
  },
  text: { fontSize: 22, fontWeight: "700" },
});
