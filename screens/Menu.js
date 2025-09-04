// screens/Menu.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Menu({ navigation }) {
  const apelido = AsyncStorage.getItem('apelido');

  return (
    <View style={estilos.container}>
      {/* Esse título vai tentar mostrar a Promise no lugar do apelido */}
      <Text style={estilos.titulo}>Bem vindo, {apelido}</Text>

      {/* Botão para listar todas as camisetas */}
      <TouchableOpacity
        style={estilos.item}
        onPress={() => navigation.navigate('ListaProdutos', { mode: 'all' })}>
        <Text style={estilos.textoItem}>1 - Listar todas as camisetas</Text>
      </TouchableOpacity>

      {/* Botão para inserir uma nova camiseta */}
      <TouchableOpacity
        style={estilos.item}
        onPress={() => navigation.navigate('InserirCamisa')}>
        <Text style={estilos.textoItem}>2 - Inserir Camiseta</Text>
      </TouchableOpacity>

      {/* Botão para listar camisetas filtrando por nome (LIKE no banco) */}
      <TouchableOpacity
        style={estilos.item}
        onPress={() =>
          navigation.navigate('ListaProdutos', { mode: 'byName' })
        }>
        <Text style={estilos.textoItem}>3 - Listar por nome</Text>
      </TouchableOpacity>

      {/* Botão para listar camisetas filtrando por cor */}
      <TouchableOpacity
        style={estilos.item}
        onPress={() =>
          navigation.navigate('ListaProdutos', { mode: 'byColor' })
        }>
        <Text style={estilos.textoItem}>4 - Listar por cores</Text>
      </TouchableOpacity>

      {/* Botão especial para ir à lista de desejos */}
      <TouchableOpacity
        style={[estilos.item, { backgroundColor: '#FDE68A' }]}
        onPress={() => navigation.navigate('ListaDesejos')}>
        <Text style={[estilos.textoItem, { color: '#92400E' }]}>
          ⭐ Lista de Desejos
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// 🎨 Estilos da tela
const estilos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F0F4F8',
    gap: 12,
  },
  titulo: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1E3A8A',
    textAlign: 'center',
    marginVertical: 8,
  },
  item: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  textoItem: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
});
