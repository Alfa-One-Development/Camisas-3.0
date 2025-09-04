// screens/Login.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

/* ===========================
   TELA DE LOGIN
   Salva o apelido no AsyncStorage
   e redireciona para o Menu
=========================== */
export default function Login({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [apelido, setApelido] = useState('');
  const [senha, setSenha] = useState('');

  // Função de login
  const entrar = async () => {
    if (!usuario || !senha || !apelido) {
      return Alert.alert('Atenção', 'Preencha usuário, apelido e senha.');
    }

    try {
      await AsyncStorage.setItem('apelido', apelido);
      navigation.replace('Menu');
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Falha ao salvar apelido.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.container}>
        <Text style={styles.title}>Loja de Camisetas</Text>

        <TextInput
          placeholder="Usuário"
          value={usuario}
          onChangeText={setUsuario}
          style={styles.input}
        />

        <TextInput
          placeholder="Apelido"
          value={apelido}
          onChangeText={setApelido}
          style={styles.input}
        />

        <TextInput
          placeholder="Senha"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={entrar}>
          <Text style={styles.buttonTxt}>Entrar</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

/* ===========================
   ESTILOS
=========================== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 12,
    backgroundColor: '#F0F4F8',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
    color: '#1E3A8A',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 10,
    marginTop: 8,
    alignItems: 'center',
  },
  buttonTxt: {
    color: '#fff',
    fontWeight: '700',
  },
});
