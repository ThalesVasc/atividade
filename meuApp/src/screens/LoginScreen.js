import React, { useState, useContext } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import { AuthContext } from "../contexts/AuthContext";

export default function LoginScreen() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleLogin() {
    if (!email || !senha) return Alert.alert("Erro", "Preencha todos os campos");
    try {
      await login(email, senha);
    } catch {
      Alert.alert("Erro", "Credenciais inválidas");
    }
  }

  return (
    <View style={{ padding: 20 }}>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput placeholder="Senha" secureTextEntry value={senha} onChangeText={setSenha} />
      <Button title="Entrar" onPress={handleLogin} />
    </View>
  );
}
