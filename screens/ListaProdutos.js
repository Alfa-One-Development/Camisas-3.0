// screens/ListaProdutos.js
import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAllProducts, getByNameLike, getByColorLike } from '../database/db';

/* ===========================
   COMPONENTE DE CARD (item)
   Exibe cada camisa com imagem, nome, preço,
   tamanhos e botão de "favoritar"
=========================== */
const Card = ({ camisa, onPress, onFav }) => (
  <View style={itemStyles.card}>
    {/* Área clicável para abrir detalhes */}
    <TouchableOpacity style={itemStyles.touchArea} onPress={onPress}>
      <Image source={{ uri: camisa.image }} style={itemStyles.image} />
      <Text style={itemStyles.name}>{camisa.name}</Text>
      <Text style={itemStyles.preco}>{camisa.preco}</Text>
      <Text style={itemStyles.extra} numberOfLines={1}>
        Tamanhos: {camisa.tamanho}
      </Text>
      <Text style={itemStyles.extra} numberOfLines={1}>
        Cores: {camisa.cores}
      </Text>
    </TouchableOpacity>

    {/* Botão de favoritar */}
    <TouchableOpacity onPress={onFav}>
      <Text style={itemStyles.curtir}>Favoritar</Text>
    </TouchableOpacity>
  </View>
);

/* ===========================
   TELA PRINCIPAL
   Lista todos os produtos ou faz buscas
   por nome ou cor (dependendo do modo)
=========================== */
export default function ListaProdutos({ navigation, route }) {
  // Define qual "modo" de listagem usar
  // "all" (todos) | "byName" (buscar por nome) | "byColor" (buscar por cor)
  const mode = route?.params?.mode || 'all';

  // Estado para armazenar apelido do usuário
  const [nome, setNome] = useState('');

  // Estado com a lista de camisas
  const [camisas, setCamisas] = useState([]);

  // Texto digitado no campo de busca
  const [texto, settexto] = useState('');

  /* ===========================
     Carregar apelido salvo no AsyncStorage
     =========================== */
  useEffect(() => {
    (async () => {
      const nomeSalvo = await AsyncStorage.getItem('apelido');
      if (nomeSalvo) setNome(nomeSalvo);
    })();
  }, []);

  /* ===========================
     Função para carregar produtos
     de acordo com o "mode" selecionado
     =========================== */
  async function carregar() {
    try {
      if (mode === 'all') {
        setCamisas(await getAllProducts());
      } else if (mode === 'byName') {
        setCamisas(await getByNameLike(texto));
      } else if (mode === 'byColor') {
        setCamisas(await getByColorLike(texto));
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Falha ao carregar produtos.');
    }
  }

  // Carrega produtos sempre que o "mode" muda
  useEffect(() => {
    carregar();
  }, [mode]);

  /* ===========================
     Função para favoritar uma camisa
     Salva no AsyncStorage em "desejos"
     =========================== */
  const favoritar = async (camisa) => {
    const salvo = await AsyncStorage.getItem('desejos');
    let listaDesejos = salvo ? JSON.parse(salvo) : [];

    const existe = listaDesejos.find((c) => c.id === camisa.id);

    if (existe) {
      Alert.alert('Atenção!', 'Essa camisa já está na lista de desejos!');
    } else {
      listaDesejos.push(camisa);
      await AsyncStorage.setItem('desejos', JSON.stringify(listaDesejos));
      Alert.alert('Parabéns!', 'Camisa adicionada à lista de desejos!');
    }
  };

  /* ===========================
     RENDERIZAÇÃO
     =========================== */
  return (
    <View style={styles.container}>
      {/* Saudação personalizada */}
      <Text style={styles.titulo}>Olá, {nome || 'Cliente'}! 😎</Text>

      {/* Barra de busca (só aparece em "byName" ou "byColor") */}
      {(mode === 'byName' || mode === 'byColor') && (
        <View style={styles.searchRow}>
          <TextInput
            value={texto}
            onChangeText={settexto}
            placeholder={
              mode === 'byName' ? 'Digite parte do nome...' : 'Digite a cor...'
            }
            style={styles.search}
          />
          <TouchableOpacity style={styles.searchBtn} onPress={carregar}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>Buscar</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Lista de produtos */}
      <FlatList
        data={camisas}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2} // exibe em 2 colunas
        columnWrapperStyle={styles.columnWrapper}
        renderItem={({ item }) => (
          <Card
            camisa={item}
            onPress={() => navigation.navigate('Details', { camisa: item })}
            onFav={() => favoritar(item)}
          />
        )}
        // Mensagem caso não tenha resultados
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', opacity: 0.6, marginTop: 24 }}>
            {mode === 'all'
              ? 'Sem produtos.'
              : 'Nenhum resultado para a busca.'}
          </Text>
        }
      />
    </View>
  );
}

/* ===========================
   ESTILOS DA TELA
=========================== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F0F4F8',
  },
  titulo: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 10,
    textAlign: 'center',
    color: '#1E3A8A',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  search: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 10,
  },
  searchBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    borderRadius: 10,
    justifyContent: 'center',
  },
});

/* ===========================
   ESTILOS DO CARD (item)
=========================== */
const itemStyles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 8,
    marginVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 4,
    paddingBottom: 8,
  },
  touchArea: {
    width: '100%',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 160,
    resizeMode: 'contain',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    marginVertical: 6,
  },
  preco: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  extra: {
    fontSize: 12,
    color: '#666',
    maxWidth: '90%',
  },
  curtir: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ff7777ff',
    margin: 5,
  },
});
