import { StatusBar } from 'expo-status-bar';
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
import { useNavigation } from '@react-navigation/native';
import api from '../../api/api';

export default function ProdutoScreenIncluir() {

  const navigation = useNavigation();

  const [nome, setNome] = useState('');
  const [valor, setValor] = useState('');
  const [categoriaId, setCategoriaId] = useState(null);
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    loadCategorias();
  }, []);

  async function loadCategorias() {
    const res = await api.get('/categorias');
    setCategorias(res.data.result);
  }

  async function salvar() {

    if (!nome || nome.trim().length < 3)
      return Alert.alert('Erro', 'Nome inválido');

    if (!categoriaId)
      return Alert.alert('Erro', 'Selecione categoria');

    if (!valor || parseFloat(valor) <= 0)
      return Alert.alert('Erro', 'Valor inválido');

    try {
      await api.post('/produtos', {
        Nome: nome,
        Valor: parseFloat(valor),
        IdCategoria: categoriaId,

        // 🔥 obrigatório no backend
        CaminhoImagem: 'default.png'
      });

      Alert.alert('Sucesso', 'Produto criado');
      navigation.goBack();

    } catch (error) {
      Alert.alert('Erro', 'Falha ao salvar');
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Incluir Produto</Text>

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="Valor"
        value={valor}
        keyboardType="numeric"
        onChangeText={(t) => setValor(t.replace(/[^0-9.]/g, ''))}
        style={styles.input}
      />

      <View style={styles.picker}>
        <Picker selectedValue={categoriaId} onValueChange={setCategoriaId}>
          <Picker.Item label="Selecione categoria" value={null} />
          {categorias.map(c => (
            <Picker.Item key={c.Id} label={c.Nome} value={c.Id} />
          ))}
        </Picker>
      </View>

      <TouchableOpacity onPress={salvar} style={styles.btn}>
        <Text style={{ color: '#fff' }}>Salvar</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', backgroundColor: '#fff' },
  titulo: { margin: 20, fontSize: 18 },
  input: {
    width: '95%',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8
  },
  picker: {
    width: '95%',
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10
  },
  btn: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8
  }
});