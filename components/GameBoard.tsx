import React, { useContext } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { GameContext } from "../context/GameContext";
import CardItem from "./CardItem";

export default function GameBoard() {
  const { cards, flipCard, started, finished, selectedIds } =
    useContext(GameContext);

  return (
    <View style={styles.container}>
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        numColumns={4}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <CardItem
            card={item}
            disabled={!started || finished || selectedIds.length >= 2}
            onPress={() => flipCard(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", marginTop: 10 },
});
