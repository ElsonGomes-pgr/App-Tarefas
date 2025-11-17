import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import axios from "axios";

export default function HomeScreen({ navigation }) {
  const [tarefas, setTarefas] = useState([]);
  const [mostrarConcluidas, setMostrarConcluidas] = useState(false);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then((res) => {
        const lista = res.data.map((t) => ({
          id: t.id,
          titulo: t.title,
          concluida: t.completed
        }));
        setTarefas(lista);
      })
      .catch((err) => console.log(err));
  }, []);

  function toggleConcluida(id) {
    setTarefas((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, concluida: !t.concluida } : t
      )
    );
  }

  const listaFiltrada = mostrarConcluidas
    ? tarefas.filter((t) => t.concluida)
    : tarefas;

  const totalConcluidas = tarefas.filter((t) => t.concluida).length;

  return (
    <View style={styles.container}>
      <Button
        title={
          mostrarConcluidas ? "Mostrar todas" : "Mostrar apenas concluídas"
        }
        onPress={() => setMostrarConcluidas(!mostrarConcluidas)}
      />

      <FlatList
        style={{ marginTop: 20 }}
        data={listaFiltrada}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => toggleConcluida(item.id)}>
            <Text
              style={[
                styles.item,
                item.concluida && styles.concluida
              ]}
            >
              {item.titulo}
            </Text>
          </TouchableOpacity>
        )}
      />

      <View style={{ marginTop: 20 }}>
        <Button
          title="Ver total de concluídas"
          onPress={() =>
            navigation.navigate("Summary", { totalConcluidas })
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff"
  },
  item: {
    padding: 12,
    fontSize: 16,
    borderBottomWidth: 1,
    borderColor: "#ccc"
  },
  concluida: {
    textDecorationLine: "line-through",
    color: "gray"
  }
});
