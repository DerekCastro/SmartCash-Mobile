import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import Title from '../components/Title';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Title>Perfil</Title>
      <Card style={{ marginTop: 8, gap: 8 }}>
        <Text style={styles.row}>Nome: Usuário SmartCash</Text>
        <Text style={styles.row}>Plano: Gratuito</Text>
        <Button onPress={() => navigation.navigate('Subscription')}>Assinar Premium</Button>
        <Button variant="ghost" onPress={() => navigation.navigate('Achievements')}>Ver Conquistas</Button>
        <Button variant="ghost" onPress={() => navigation.navigate('BankConnection')}>Conectar Banco</Button>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  row: { fontSize: 16 },
});
