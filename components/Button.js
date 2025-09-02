import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
export default function Button({ children, onPress, variant='primary', style }) {
  const isGhost = variant === 'ghost';
  return (
    <TouchableOpacity onPress={onPress} style={[styles.btn, isGhost ? styles.ghost : styles.primary, style]}>
      <Text style={[styles.label, isGhost ? styles.ghostLabel : styles.primaryLabel]}>{children}</Text>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  btn: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12, alignItems: 'center' },
  primary: { backgroundColor: colors.primary },
  primaryLabel: { color: 'white', fontWeight: '700' },
  ghost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.border },
  ghostLabel: { color: colors.text, fontWeight: '600' },
});
