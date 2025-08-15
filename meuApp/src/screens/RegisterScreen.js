import React, { useState } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import { api } from "../services/api";

export default function RegisterScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleRegister() {
    if (!nome || !email || !senha) {
      return Alert.alert("Erro", "Preencha todos os campos");
    }
    try {
      await api.post("/register", { nome, email, senha });
      Alert.alert("Sucesso", "Usuário registrado");
      navigation.navigate("Login");
    } catch {
      Alert.alert("Erro", "Falha no cadastro");
    }
  }

  return (
    <View style={{ padding: 20 }}>
      <TextInput placeholder="Nome" value={nome} onChangeText={setNome} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput placeholder="Senha" value={senha} secureTextEntry onChangeText={setSenha} />
      <Button title="Registrar" onPress={handleRegister} />
    </View>
  );
}
