import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../components/Card';
import Title from '../components/Title';

export default function AchievementsScreen() {
  return (
    <View style={styles.container}>
      <Title>Conquistas</Title>
      <Card style={{ marginTop: 8 }}><Text>• Primeira meta criada</Text></Card>
      <Card style={{ marginTop: 8 }}><Text>• 7 dias de controle de gastos</Text></Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
