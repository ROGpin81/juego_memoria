import React, { useContext } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { GameContext } from "../context/GameContext";

export default function GameHistory() {
  const { gamesPlayed, history } = useContext(GameContext);

  return (
    <View style={styles.box}>
      <Text style={styles.title}>Listado de Partidas ({gamesPlayed})</Text>

      {history.length === 0 ? (
        <Text style={styles.empty}>Aún no hay partidas registradas.</Text>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text style={styles.rowText}>
                Partida {item.id}: {item.result} - {item.playedAt}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: "100%",
    marginTop: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 10,
    backgroundColor: "#FFF",
  },
  title: { fontSize: 16, fontWeight: "700", marginBottom: 8 },
  empty: { color: "#666" },
  row: { paddingVertical: 6, borderTopWidth: 1, borderTopColor: "#EEE" },
  rowText: { fontSize: 13 },
});
