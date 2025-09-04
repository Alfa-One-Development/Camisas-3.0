// screens/DetalhesCamisa.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  TextInput,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { deleteProduct } from '../database/db';

/* ===========================
   TELA DE DETALHES DA CAMISA
   Exibe informações do produto,
   permite comprar, favoritar,
   editar ou deletar.
=========================== */
export default function DetalhesCamisa({ route, navigation }) {
  const { camisa } = route.params;

  // Transformar strings separadas por vírgula em listas
  const listaTamanhos = camisa.tamanho
    ? camisa.tamanho.split(',').map((tamanho) => tamanho.trim())
    : [];
  const listaCores = camisa.cores
    ? camisa.cores.split(',').map((cor) => cor.trim())
    : [];

  // Estado do componente
  const [quantidadeNumero, setQuantidadeNumero] = useState('1'); // string para TextInput
  const [nomeUsuario, setNomeUsuario] = useState('');
  const [tamanhoSelecionado, setTamanhoSelecionado] = useState(null);
  const [corSelecionada, setCorSelecionada] = useState(null);

  // Busca o nome do usuário salvo no AsyncStorage
  useEffect(() => {
    (async () => {
      const nomeSalvo = await AsyncStorage.getItem('apelido'); // apelido é o nome salvo
      if (nomeSalvo) setNomeUsuario(nomeSalvo);
    })();
  }, []);

  // Função para realizar a compra
  const realizarCompra = () => {
    const qtd = parseInt(quantidadeNumero); // converte string para número

    if (!tamanhoSelecionado) return Alert.alert('Selecione um tamanho');
    if (!corSelecionada) return Alert.alert('Selecione uma cor');
    if (!qtd || qtd <= 0) return Alert.alert('Quantidade inválida');
    if (qtd > (camisa.estoque || 0)) return Alert.alert('Estoque insuficiente');

    const valorTotal =
      parseFloat(camisa.preco.replace('R$', '').replace(',', '.')) * qtd;

    Alert.alert(
      'Compra Realizada',
      `Parabéns ${nomeUsuario}, você comprou ${qtd}x ${camisa.name}
Tamanho: ${tamanhoSelecionado}
Cor: ${corSelecionada}
Total: R$${valorTotal.toFixed(2)}`
    );
  };

  // Adiciona aos favoritos
  const adicionarListaDesejos = async () => {
    const salvo = await AsyncStorage.getItem('desejos');
    let lista = salvo ? JSON.parse(salvo) : [];
    if (lista.find((item) => item.id === camisa.id))
      return Alert.alert('Já está na lista');
    lista.push(camisa);
    await AsyncStorage.setItem('desejos', JSON.stringify(lista));
    Alert.alert('Adicionado à lista de desejos!');
  };

  // Remove dos favoritos
  const removerListaDesejos = async () => {
    const salvo = await AsyncStorage.getItem('desejos');
    let lista = salvo ? JSON.parse(salvo) : [];
    lista = lista.filter((item) => item.id !== camisa.id);
    await AsyncStorage.setItem('desejos', JSON.stringify(lista));
    Alert.alert('Removido da lista de desejos!');
  };

  // Navega para tela de edição
  const corrigir = () => {
    navigation.navigate('EditarCamisa', { camisa });
  };

  // Deleta o produto
  const deletar = async () => {
    Alert.alert('Confirmar', 'Deseja deletar esta camiseta?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Deletar',
        style: 'destructive',
        onPress: async () => {
          await deleteProduct(camisa.id);
          Alert.alert('Deletado!');
          navigation.navigate('Menu');
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Imagem grande do produto */}
      <Image source={{ uri: camisa.image }} style={styles.imagemGrande} />

      <ScrollView style={styles.caixaDetalhes}>
        {/* Informações básicas */}
        <Text style={styles.nome}>{camisa.name}</Text>
        <Text style={styles.preco}>{camisa.preco}</Text>
        <Text style={styles.descricao}>{camisa.description}</Text>

        {/* Estoque e avaliação */}
        <View style={styles.linha}>
          <Text style={styles.textoNeutro}>Estoque: {camisa.estoque ?? 0}</Text>
          <Text style={styles.avaliacao}>⭐ {camisa.avaliacoes ?? 0} / 5</Text>
        </View>

        {/* Campo para quantidade */}
        <View style={styles.caixa}>
          <Text style={styles.rotulo}>Quantidade:</Text>
          <TextInput
            style={styles.inputQuantidade}
            keyboardType="numeric"
            value={quantidadeNumero}
            onChangeText={setQuantidadeNumero}
          />
        </View>

        {/* Opções de Cor */}
        {listaCores.length > 0 && (
          <View style={styles.caixa}>
            <Text style={styles.rotulo}>Cor:</Text>
            <View style={styles.listaOpcoes}>
              {listaCores.map((cor) => (
                <TouchableOpacity
                  key={cor}
                  style={[
                    styles.opcao,
                    corSelecionada === cor && styles.opcaoAtiva,
                  ]}
                  onPress={() => setCorSelecionada(cor)}>
                  <Text
                    style={[
                      styles.textoOpcao,
                      corSelecionada === cor && styles.textoOpcaoAtiva,
                    ]}>
                    {cor}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Opções de Tamanho */}
        {listaTamanhos.length > 0 && (
          <View style={styles.caixa}>
            <Text style={styles.rotulo}>Tamanho:</Text>
            <View style={styles.listaOpcoes}>
              {listaTamanhos.map((tamanho) => (
                <TouchableOpacity
                  key={tamanho}
                  style={[
                    styles.opcao,
                    tamanhoSelecionado === tamanho && styles.opcaoAtiva,
                  ]}
                  onPress={() => setTamanhoSelecionado(tamanho)}>
                  <Text
                    style={[
                      styles.textoOpcao,
                      tamanhoSelecionado === tamanho && styles.textoOpcaoAtiva,
                    ]}>
                    {tamanho}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Botões de ação */}
        <View style={styles.linhaBotoes}>
          <TouchableOpacity
            style={[styles.botao, { backgroundColor: '#2a9d8f' }]}
            onPress={realizarCompra}>
            <Text style={styles.textoBotao}>Comprar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.botao, { backgroundColor: '#f59e0b' }]}
            onPress={adicionarListaDesejos}>
            <Text style={styles.textoBotao}>Favoritar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.linhaBotoesFinais}>
          <TouchableOpacity
            style={[styles.botao, { backgroundColor: '#2563EB' }]}
            onPress={corrigir}>
            <Text style={styles.textoBotao}>Corrigir</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.botao, { backgroundColor: '#EF4444' }]}
            onPress={deletar}>
            <Text style={styles.textoBotao}>Deletar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

/* ===========================
   ESTILOS
=========================== */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  imagemGrande: { width: '100%', height: 360, resizeMode: 'cover' },
  caixaDetalhes: { padding: 16 },
  nome: { fontSize: 22, fontWeight: 'bold', marginBottom: 8, color: '#111827' },
  preco: { fontSize: 20, color: '#2a9d8f', marginBottom: 8, fontWeight: '700' },
  descricao: {
    fontSize: 15,
    color: '#374151',
    marginBottom: 12,
    lineHeight: 20,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  textoNeutro: { color: '#6b7280' },
  avaliacao: { color: '#f59e0b', fontWeight: '600' },
  caixa: { marginBottom: 14 },
  rotulo: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
  listaOpcoes: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opcao: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  opcaoAtiva: { backgroundColor: '#2563EB', borderColor: '#2563EB' },
  textoOpcao: { fontSize: 14, color: '#111827' },
  textoOpcaoAtiva: { color: '#fff', fontWeight: '700' },
  inputQuantidade: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
    padding: 10,
    width: 80,
    textAlign: 'center',
  },
  linhaBotoes: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  linhaBotoesFinais: { flexDirection: 'row', gap: 10, marginBottom: 70 },
  botao: { flex: 1, padding: 12, borderRadius: 10, alignItems: 'center' },
  textoBotao: { color: '#fff', fontWeight: '700' },
});
