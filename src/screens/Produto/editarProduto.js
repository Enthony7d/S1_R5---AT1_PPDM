import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';

import { Picker } from '@react-native-picker/picker';
import api from '../../api/api';

export default function ProdutoScreenEditar() {

  const route = useRoute();
  const navigation = useNavigation();

  const [idProduto, setIdProduto] = useState(0);
  const [nomeProduto, setNomeProduto] = useState('');
  const [valorProduto, setValorProduto] = useState('');
  const [categoriaId, setCategoriaId] = useState(''); // 🔥 string controlada
  const [categorias, setCategorias] = useState([]);
  const [caminhoImagem, setCaminhoImagem] = useState('');

  useEffect(() => {

    if (route.params) {
      setIdProduto(route.params.Id);
      setNomeProduto(route.params.Nome);
      setValorProduto(String(route.params.Valor));

      // 🔥 FORÇA STRING (resolve picker bug)
      setCategoriaId(String(route.params.IdCategoria));

      setCaminhoImagem(route.params.CaminhoImagem || '');
    }

    loadCategorias();
  }, []);

  async function loadCategorias() {
    try {
      const response = await api.get('/categorias');
      setCategorias(response.data.result);
    } catch (error) {
      Alert.alert('Erro', 'Erro ao carregar categorias');
    }
  }

  async function salvar() {

    const idCat = parseInt(categoriaId); // 🔥 FORÇA INT REAL

    if (!nomeProduto || nomeProduto.trim().length < 3) {
      return Alert.alert('Erro', 'Nome inválido');
    }

    if (!idCat || isNaN(idCat)) {
      return Alert.alert('Erro', 'Selecione uma categoria válida');
    }

    if (!valorProduto || parseFloat(valorProduto) <= 0) {
      return Alert.alert('Erro', 'Valor inválido');
    }

    try {

      await api.put(`/produtos?id=${idProduto}`, {
        Nome: nomeProduto,
        Valor: parseFloat(valorProduto),
        IdCategoria: idCat,

        // backend obrigatório
        CaminhoImagem: caminhoImagem || 'sem-imagem.png'
      });

      Alert.alert('Sucesso', 'Produto atualizado');
      navigation.goBack();

    } catch (error) {
      console.log('ERRO:', error.response?.data || error);
      Alert.alert('Erro', 'Falha ao atualizar produto');
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Editar Produto</Text>

      <StatusBar style="auto" />

      <TextInput
        value={String(idProduto)}
        editable={false}
        style={styles.input}
      />

      <TextInput
        value={nomeProduto}
        onChangeText={setNomeProduto}
        style={styles.input}
      />

      <TextInput
        value={valorProduto}
        keyboardType="numeric"
        onChangeText={(text) =>
          setValorProduto(text.replace(/[^0-9.]/g, ''))
        }
        style={styles.input}
      />

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={categoriaId}
          onValueChange={(value) => setCategoriaId(String(value))}
        >
          <Picker.Item label="Selecione categoria" value="" />

          {categorias.map((c) => (
            <Picker.Item
              key={c.Id}
              label={c.Nome}
              value={String(c.Id)}
            />
          ))}
        </Picker>
      </View>

      <View style={styles.actions}>

        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancel}>
          <Text>Cancelar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={salvar} style={styles.save}>
          <Text style={{ color: '#fff' }}>Salvar</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', backgroundColor: '#fff' },
  titulo: { marginTop: 25, marginBottom: 25 },
  input: {
    width: '95%',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 10,
    marginBottom: 15
  },
  pickerContainer: {
    width: '95%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 15
  },
  actions: { flexDirection: 'row' },
  cancel: { backgroundColor: '#eee', padding: 10, marginRight: 10 },
  save: { backgroundColor: '#4CAF50', padding: 10 }
});