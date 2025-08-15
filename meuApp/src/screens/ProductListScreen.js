import React, { useState, useEffect } from "react";
import { View, FlatList, Text, RefreshControl } from "react-native";
import { api } from "../services/api";

export default function ProductListScreen() {
  const [produtos, setProdutos] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  async function carregarProdutos() {
    const res = await api.get("/produtos");
    setProdutos(res.data);
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function onRefresh() {
    setRefreshing(true);
    await carregarProdutos();
    setRefreshing(false);
  }

  return (
    <FlatList
      data={produtos}
      keyExtractor={(item) => item.id.toString()}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      renderItem={({ item }) => (
        <View style={{ padding: 10, borderBottomWidth: 1 }}>
          <Text>{item.nome}</Text>
          <Text>Preço: R$ {item.preco}</Text>
          <Text>Código: {item.codigo_barras}</Text>
        </View>
      )}
    />
  );
}
