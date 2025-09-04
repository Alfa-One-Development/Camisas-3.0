// screens/InserirCamisa.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { insertProduct } from '../database/db';

/* ===========================
   TELA DE INSERÇÃO DE CAMISA
   Permite cadastrar um novo produto
   preenchendo os campos do formulário.
=========================== */
export default function InserirCamisa({ navigation }) {
  // Estado que guarda os valores digitados no formulário
  const [formulario, setFormulario] = useState({
    name: '',
    preco: '',
    image: '',
    description: '',
    estoque: '',
    avaliacoes: '',
    tamanho: '',
    cores: '',
  });

  // Atualiza um campo específico do formulário
  const atualizarCampo = (campo, valor) =>
    setFormulario((prev) => ({ ...prev, [campo]: valor }));

  // Salva o produto no banco
  const salvar = async () => {
    try {
      // Nome e preço são obrigatórios
      if (!formulario.name || !formulario.preco)
        return Alert.alert('Nome e Preço são obrigatórios');

      // Insere no banco
      await insertProduct(formulario);

      Alert.alert('Sucesso', 'Camiseta inserida!');
      navigation.navigate('Menu'); // volta para o menu
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Falha ao inserir.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Nova Camiseta</Text>

      {/* Campos do formulário */}
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={formulario.name}
        onChangeText={(v) => atualizarCampo('name', v)}
      />
      <TextInput
        style={styles.input}
        placeholder="Preço (ex: R$ 199,99)"
        value={formulario.preco}
        onChangeText={(v) => atualizarCampo('preco', v)}
      />
      <TextInput
        style={styles.input}
        placeholder="URL da Imagem"
        value={formulario.image}
        onChangeText={(v) => atualizarCampo('image', v)}
      />
      <TextInput
        style={styles.input}
        placeholder="Descrição"
        value={formulario.description}
        onChangeText={(v) => atualizarCampo('description', v)}
      />
      <TextInput
        style={styles.input}
        placeholder="Estoque (número)"
        keyboardType="numeric"
        value={formulario.estoque}
        onChangeText={(v) => atualizarCampo('estoque', v)}
      />
      <TextInput
        style={styles.input}
        placeholder="Avaliações (0-5)"
        keyboardType="numeric"
        value={formulario.avaliacoes}
        onChangeText={(v) => atualizarCampo('avaliacoes', v)}
      />
      <TextInput
        style={styles.input}
        placeholder="Tamanhos (ex: P,M,G)"
        value={formulario.tamanho}
        onChangeText={(v) => atualizarCampo('tamanho', v)}
      />
      <TextInput
        style={styles.input}
        placeholder="Cores (ex: Azul,Vermelho)"
        value={formulario.cores}
        onChangeText={(v) => atualizarCampo('cores', v)}
      />

      {/* Botão de salvar */}
      <TouchableOpacity style={styles.button} onPress={salvar}>
        <Text style={styles.buttonTxt}>Salvar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* ===========================
   ESTILOS
=========================== */
const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
    color: '#111827',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 12,
  },
  button: {
    backgroundColor: '#16a34a',
    padding: 14,
    borderRadius: 10,
    marginTop: 6,
    alignItems: 'center',
  },
  buttonTxt: {
    color: '#fff',
    fontWeight: '800',
  },
});
