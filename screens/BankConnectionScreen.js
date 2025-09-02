import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import Title from '../components/Title';

export default function BankConnectionScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Title>Conectar Banco</Title>
      <Card style={{ marginTop: 8, gap: 8 }}>
        <Text>Opção 1: Conexão direta</Text>
        <Text>Opção 2: Importar extrato (OFX/CSV)</Text>
        <Button onPress={() => navigation.navigate('BankAccount')}>Continuar</Button>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
