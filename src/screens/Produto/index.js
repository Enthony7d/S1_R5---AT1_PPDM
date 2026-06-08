import { StatusBar } from 'expo-status-bar';
import { useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Alert
} from 'react-native';

import { useNavigation, useFocusEffect } from '@react-navigation/native';
import api from '../../api/api';

export default function ProdutoScreen() {

  const navigation = useNavigation();
  const [produtos, setProdutos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function loadData() {
    try {
      const response = await api.get('/produtos');
      setProdutos(response.data.result);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os produtos');
    }
  }

  async function deletarProduto(Id) {
    Alert.alert(
      'Confirmação',
      'Deseja realmente excluir este produto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await api.delete(`/produtos/${Id}`);
              Alert.alert('Sucesso', 'Produto excluído');
              loadData();
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir');
            }
          }
        }
      ]
    );
  }

  function editarProduto(item) {
    navigation.navigate('ProdutoScreenEditar', {
      Id: item.Id,
      Nome: item.Nome,
      Valor: item.Valor,
      IdCategoria: item.IdCategoria,
      CaminhoImagem: item.CaminhoImagem || 'default.png'
    });
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.header}>
        <Text style={styles.titleScreen}>Gestão de produtos</Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('ProdutoScreenIncluir')}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.Id)}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <View style={styles.conteudo}>
              <Text style={styles.title}>ID: {item.Id}</Text>
              <Text style={styles.title}>Produto: {item.Nome}</Text>
              <Text style={styles.title}>
                Valor R$: {parseFloat(item.Valor).toFixed(2)}
              </Text>
              <Text style={styles.title}>
                Categoria ID: {item.IdCategoria}
              </Text>

              <View style={styles.actions}>

                <TouchableOpacity
                  style={[styles.btn, { backgroundColor: '#E3F2FD' }]}
                  onPress={() => editarProduto(item)}
                >
                  <Text>✏️ Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.btn, { backgroundColor: '#FFEBEE' }]}
                  onPress={() => deletarProduto(item.Id)}
                >
                  <Text>🗑️ Excluir</Text>
                </TouchableOpacity>

              </View>

            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16
  },
  titleScreen: { fontSize: 18, fontWeight: 'bold' },
  addButton: {
    backgroundColor: '#4CAF50',
    padding: 8,
    borderRadius: 20
  },
  addButtonText: { color: '#fff', fontSize: 18 },

  card: {
    margin: 10,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
    elevation: 2
  },

  conteudo: { padding: 10 },

  title: {
    fontSize: 14,
    fontWeight: '600'
  },

  actions: {
    flexDirection: 'row',
    marginTop: 10
  },

  btn: {
    padding: 10,
    marginRight: 10,
    borderRadius: 6
  }
});