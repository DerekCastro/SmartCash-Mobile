import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import Title from '../components/Title';

export default function BankAccountScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Title>Conta Bancária</Title>
      <Card style={{ marginTop: 8, gap: 8 }}>
        <Text>Banco: DemoBank</Text>
        <Text>Agência: 0001 • Conta: 12345-6</Text>
        <Button onPress={() => navigation.navigate('BankSetup')}>Prosseguir</Button>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
