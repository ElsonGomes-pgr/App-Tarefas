import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function SummaryScreen({ route }) {
  const { totalConcluidas } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Total de tarefas concluídas:
      </Text>
      <Text style={styles.numero}>{totalConcluidas}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff"
  },
  text: {
    fontSize: 20,
    marginBottom: 10
  },
  numero: {
    fontSize: 32,
    fontWeight: "bold",
    color: "green"
  }
});
