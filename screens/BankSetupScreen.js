import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import Title from '../components/Title';

export default function BankSetupScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Title>Configuração</Title>
      <Card style={{ marginTop: 8, gap: 8 }}>
        <Text>Categoria padrão: Essenciais</Text>
        <Text>Sincronização automática: Ativada</Text>
        <Button onPress={() => navigation.popToTop()}>Concluir</Button>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
