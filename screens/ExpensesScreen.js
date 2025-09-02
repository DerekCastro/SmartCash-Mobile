import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput } from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import Title from '../components/Title';
import { colors } from '../theme';

export default function ExpensesScreen() {
  const [items, setItems] = useState([{ id: '1', title: 'Mercado', value: 120.5, category: 'Alimentação' }]);
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [category, setCategory] = useState('');

  const add = () => {
    if (!title || !value) return;
    setItems(x => [...x, { id: String(Date.now()), title, value: Number(value), category }]);
    setTitle(''); setValue(''); setCategory('');
  };

  return (
    <View style={styles.container}>
      <Title>Gastos</Title>
      <Card style={{ marginTop: 8 }}>
        <View style={{ gap: 8 }}>
          <TextInput placeholder="Descrição" value={title} onChangeText={setTitle} style={styles.input} />
          <TextInput placeholder="Valor (R$)" value={value} onChangeText={setValue} style={styles.input} keyboardType="numeric" />
          <TextInput placeholder="Categoria" value={category} onChangeText={setCategory} style={styles.input} />
          <Button onPress={add}>Adicionar</Button>
        </View>
      </Card>

      <FlatList
        style={{ marginTop: 12 }}
        data={items}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.rowTitle}>{item.title} • {item.category}</Text>
            <Text style={styles.amount}>R$ {item.value.toFixed(2)}</Text>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 12 },
  rowTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  amount: { fontWeight: '800', color: colors.text },
});
