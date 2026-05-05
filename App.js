import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet
} from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [dadosSalvos, setDadosSalvos] = useState({});

  // MELHORIA 1 - Formatação em Real (BRL)
  const formatarPreco = (valor) => {
    const numero = valor.replace(/\D/g, '');

    if (!numero) {
      setPreco('');
      return;
    }

    const formatado = (Number(numero) / 100).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });

    setPreco(formatado);
  };

  // MELHORIA 3 - Simulação de scanner preservando dados
  const abrirScanner = () => {
    const dados = { nome, preco };
    setDadosSalvos(dados);

    setTimeout(() => {
      setNome(dados.nome);
      setPreco(dados.preco);
      alert('Voltou do scanner com dados preservados');
    }, 1000);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* MELHORIA 4 + correção teclado */}
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.titulo}>Cadastro de Produto</Text>

        <Text>Nome</Text>
        <TextInput
          value={nome}
          onChangeText={setNome}
          style={styles.input}
          placeholder="Digite o nome"
        />

        <Text>Preço</Text>
        <TextInput
          value={preco}
          onChangeText={formatarPreco}
          keyboardType="numeric"
          style={styles.input}
          placeholder="R$ 0,00"
        />

        <View style={{ marginTop: 10 }}>
          <Button title="Abrir Scanner" onPress={abrirScanner} />
        </View>

        <View style={{ marginTop: 10 }}>
          <Button title="Salvar Produto" onPress={() => alert('Produto salvo')} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center'
  },
  titulo: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 5
  }
});