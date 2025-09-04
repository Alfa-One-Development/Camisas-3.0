// screens/EditarCamisa.js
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
import { updateProduct } from '../database/db';

/* ===========================
   TELA DE EDIÇÃO DE CAMISA
   Permite alterar os dados
   de um produto existente
=========================== */
export default function EditarCamisa({ route, navigation }) {
  const { camisa } = route.params;

  // Estado com os valores do formulário (pré-preenchidos com a camisa recebida)
  const [form, setForm] = useState({
    name: camisa.name || '',
    preco: camisa.preco || '',
    image: camisa.image || '',
    description: camisa.description || '',
    estoque: String(camisa.estoque ?? ''),
    avaliacoes: String(camisa.avaliacoes ?? ''),
    tamanho: camisa.tamanho || '',
    cores: camisa.cores || '',
  });

  // Atualiza um campo específico do formulário
  const onChange = (campo, valor) =>
    setForm((prev) => ({ ...prev, [campo]: valor })); // Atualiza o estado 'form', mantendo os valores antigos e alterando apenas o campo especificado

  // Salvar alterações no banco
  const salvar = async () => {
    try {
      if (!form.name || !form.preco) {
        return Alert.alert('Nome e Preço são obrigatórios');
      }
      await updateProduct(camisa.id, form);
      Alert.alert('Sucesso', 'Camiseta atualizada!');
      navigation.navigate('Menu');
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Falha ao atualizar.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Corrigir Camiseta</Text>

      {/* Campos do formulário */}
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={form.name}
        onChangeText={(valor) => onChange('name', valor)}
      />
      <TextInput
        style={styles.input}
        placeholder="Preço (ex: R$ 199,99)"
        value={form.preco}
        onChangeText={(valor) => onChange('preco', valor)}
      />
      <TextInput
        style={styles.input}
        placeholder="URL da Imagem"
        value={form.image}
        onChangeText={(valor) => onChange('image', valor)}
      />
      <TextInput
        style={styles.input}
        placeholder="Descrição"
        value={form.description}
        onChangeText={(valor) => onChange('description', valor)}
      />
      <TextInput
        style={styles.input}
        placeholder="Estoque (número)"
        keyboardType="numeric"
        value={form.estoque}
        onChangeText={(valor) => onChange('estoque', valor)}
      />
      <TextInput
        style={styles.input}
        placeholder="Avaliações (0-5)"
        keyboardType="numeric"
        value={form.avaliacoes}
        onChangeText={(valor) => onChange('avaliacoes', valor)}
      />
      <TextInput
        style={styles.input}
        placeholder="Tamanhos (ex: P,M,G)"
        value={form.tamanho}
        onChangeText={(valor) => onChange('tamanho', valor)}
      />
      <TextInput
        style={styles.input}
        placeholder="Cores (ex: Azul,Vermelho)"
        value={form.cores}
        onChangeText={(valor) => onChange('cores', valor)}
      />

      {/* Botão de salvar */}
      <TouchableOpacity style={styles.button} onPress={salvar}>
        <Text style={styles.buttonTxt}>Salvar alterações</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* ===========================
   ESTILOS
=========================== */
const styles = StyleSheet.create({
  container: { padding: 16, gap: 10 },
  title: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
    color: '#111827',
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 12,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 10,
    marginTop: 6,
    alignItems: 'center',
  },
  buttonTxt: { color: '#fff', fontWeight: '800' },
});
