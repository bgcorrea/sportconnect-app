import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Cancha } from '../types/api';
import { colors } from '../theme/colors';
import { CanchaImagePlaceholder } from './CanchaImagePlaceholder';

interface Props {
  cancha: Cancha;
  onPress: () => void;
}

function formatPrecio(precioStr: string): string {
  const valor = parseFloat(precioStr);
  return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(valor);
}

export function CanchaCard({ cancha, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <CanchaImagePlaceholder deporteName={cancha.deporte.name} size="small" />
      <View style={styles.info}>
        <Text style={styles.nombre} numberOfLines={1}>{cancha.name}</Text>
        <Text style={styles.deporte}>{cancha.deporte.name}</Text>
        <Text style={styles.precio}>{formatPrecio(cancha.precio_hora)} / hr</Text>
        <Text style={styles.direccion} numberOfLines={1}>{cancha.direccion}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  info: {
    flex: 1,
  },
  nombre: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  deporte: {
    color: colors.accent,
    fontSize: 13,
    marginBottom: 4,
  },
  precio: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  direccion: {
    color: colors.textSecondary,
    fontSize: 12,
  },
});
