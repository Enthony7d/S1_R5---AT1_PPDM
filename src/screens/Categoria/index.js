import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Alert
} from 'react-native';
import {
  useNavigation,
  useFocusEffect
} from '@react-navigation/native';

import api from '../../api/api';

export default function CategoriaScreen() {

  const navigation = useNavigation();

  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function loadData() {
    try {

      const response = await api.get('/categorias');

      console.log(response.data);

      setCategorias(response.data.result);

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível carregar as categorias'
      );

    }
  }

  async function deletarCategoria(Id) {

    Alert.alert(
      'Confirmação',
      'Deseja realmente excluir esta categoria?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {

            try {

              console.log('ID:', Id);

              const response = await api.delete(
                `/categorias/${Id}`
              );

              console.log(response.data);

              Alert.alert(
                'Sucesso',
                'Categoria excluída com sucesso'
              );

              await loadData();

            } catch (error) {

              console.log('ERRO DELETE');
              console.log(error.response?.data);
              console.log(error.response?.status);

              Alert.alert(
                'Erro',
                'Não foi possível excluir a categoria'
              );

            }

          }
        }
      ]
    );
  }

  function editarCategoria(item) {

    navigation.navigate(
      'CategoriaScreenEditar',
      item
    );

  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.header}>
        <Text style={styles.titleScreen}>
          Gestão de categorias
        </Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() =>
            navigation.navigate('CategoriaScreenIncluir')
          }
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={categorias}
        keyExtractor={(item) => String(item.Id)}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <View style={styles.sideBar} />

            <View style={styles.conteudo}>

              <View style={styles.cardInner}>

                <View style={styles.cardContent}>

                  <Text style={styles.title}>
                    ID: {item.Id}
                  </Text>

                  <Text style={styles.title}>
                    Categoria: {item.Nome}
                  </Text>

                </View>

              </View>

              <View style={styles.actions}>

                <TouchableOpacity
                  style={[
                    styles.iconButton,
                    { backgroundColor: '#E3F2FD' }
                  ]}
                  onPress={() =>
                    editarCategoria(item)
                  }
                >
                  <Text style={styles.iconText}>
                    ✏️ Editar
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.iconButton,
                    { backgroundColor: '#FFEBEE' }
                  ]}
                  onPress={() =>
                    deletarCategoria(item.Id)
                  }
                >
                  <Text style={styles.iconText}>
                    🗑️ Excluir
                  </Text>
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
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  sideBar: {
    width: 6,
    backgroundColor: '#FF9800',
  },

  conteudo: {
    flex: 1,
    padding: 5,
    flexDirection: 'column',
  },

  cardInner: {
    flex: 1,
    padding: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  titleScreen: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  addButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 25,
  },

  addButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 20,
  },

  card: {
    flexDirection: 'row',
    width: '95%',
    backgroundColor: '#fff',
    borderRadius: 6,
    marginTop: 12,
    marginHorizontal: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3
    },
    elevation: 2,
  },

  cardContent: {
    marginBottom: 12,
  },

  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },

  actions: {
    flexDirection: 'row',
  },

  iconButton: {
    flex: 1,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginEnd: 5,
  },

  iconText: {
    fontWeight: '600',
  }
});