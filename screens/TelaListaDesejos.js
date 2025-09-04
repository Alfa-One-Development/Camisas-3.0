// screens/TelaListaDesejos.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  FlatList,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TelaListaDesejos({ navigation }) {
  // Estado que armazena a lista de desejos carregada do AsyncStorage
  const [listaDesejos, setListaDesejos] = useState([]);

  // Função para carregar a lista de desejos do AsyncStorage
  const carregarLista = async () => {
    const salvo = await AsyncStorage.getItem('desejos');
    if (salvo) setListaDesejos(JSON.parse(salvo));
    // Se tiver salvo, transforma em objeto
    else setListaDesejos([]); // Se não tiver, seta lista vazia
  };

  // useEffect para recarregar a lista sempre que a tela recebe foco
  useEffect(() => {
    const unsub = navigation.addListener('focus', carregarLista);
    carregarLista();
    return unsub;
  }, [navigation]);

  // Função para remover um item da lista de desejos
  const removerItem = async (id) => {
    const novaLista = listaDesejos.filter((item) => item.id !== id);
    setListaDesejos(novaLista);
    await AsyncStorage.setItem('desejos', JSON.stringify(novaLista)); // Salva a nova lista
  };

  // Função que confirma antes de remover
  const confirmarRemocao = (id, nome) => {
    Alert.alert('Remover', `Remover "${nome}" da sua lista?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => removerItem(id) },
    ]);
  };

  return (
    <View style={estilos.container}>
      {/* Caso a lista esteja vazia, mostra mensagem */}
      {listaDesejos.length === 0 ? (
        <View style={estilos.center}>
          <Text style={estilos.vazio}>Sua lista está vazia 😢</Text>
        </View>
      ) : (
        <FlatList
          data={listaDesejos}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={estilos.lista}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={estilos.item}
              onPress={() => navigation.navigate('Details', { camisa: item })}>
              {/* Exibe imagem da camiseta ou placeholder */}
              {item.image ? (
                <Image source={{ uri: item.image }} style={estilos.imagem} />
              ) : (
                <View style={[estilos.imagem, estilos.placeholder]}>
                  <Text>📷</Text>
                </View>
              )}

              {/* Informações da camiseta */}
              <View style={estilos.info}>
                <Text style={estilos.nome}>{item.name}</Text>
                <Text style={estilos.preco}>{item.preco}</Text>
              </View>

              {/* Botão de remover da lista */}
              <TouchableOpacity
                style={estilos.botaoRemover}
                onPress={() => confirmarRemocao(item.id, item.name)}>
                <Text style={estilos.textoRemover}>Remover</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

// Estilos renomeados de forma descritiva
const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' }, // Tela principal
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }, // Para lista vazia
  vazio: { fontSize: 16, color: '#666' }, // Texto de lista vazia
  lista: { padding: 12 }, // Container do FlatList
  item: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 2,
  }, // Container de cada item
  imagem: { width: 70, height: 70, borderRadius: 8, backgroundColor: '#eee' }, // Imagem da camiseta
  placeholder: { justifyContent: 'center', alignItems: 'center' }, // Placeholder quando não há imagem
  info: { flex: 1, marginLeft: 12 }, // Container de nome e preço
  nome: { fontSize: 16, fontWeight: '600', marginBottom: 4 }, // Nome da camiseta
  preco: { fontSize: 14, color: '#28A745' }, // Preço da camiseta
  botaoRemover: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#FF6B6B',
    borderRadius: 8,
  }, // Botão remover
  textoRemover: { color: '#fff', fontWeight: '600' }, // Texto do botão remover
});
