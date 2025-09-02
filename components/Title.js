import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
export default function Title({ children, style }) {
  return <Text style={[styles.title, style]}>{children}</Text>;
}
const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: '700', color: colors.text },
});
