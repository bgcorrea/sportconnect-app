import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { fetchCanchaDetalle } from '../api/canchas';
import { Cancha } from '../types/api';
import { CanchaImagePlaceholder } from '../components/CanchaImagePlaceholder';
import { colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Detalle'>;

function formatPrecio(precioStr: string): string {
  const valor = parseFloat(precioStr);
  return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(valor);
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

export function DetalleScreen({ route }: Props) {
  const { id } = route.params;
  const [cancha, setCancha] = useState<Cancha | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCanchaDetalle(id)
      .then(setCancha)
      .catch((e) => setError(e instanceof Error ? e.message : 'Error desconocido'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <Text style={styles.statusText}>Cargando...</Text>
      </View>
    );
  }

  if (error || !cancha) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error ?? 'No se encontró la cancha.'}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <CanchaImagePlaceholder deporteName={cancha.deporte.name} size="large" />

      <Text style={styles.nombre}>{cancha.name}</Text>
      <Text style={styles.deporte}>{cancha.deporte.name}</Text>

      <View style={styles.card}>
        <InfoRow label="Precio" value={`${formatPrecio(cancha.precio_hora)} / hr`} />
        <InfoRow label="Dirección" value={cancha.direccion} />
        <InfoRow label="Capacidad" value={`${cancha.capacidad} personas`} />
        <InfoRow label="Estado" value={cancha.activa ? 'Disponible' : 'No disponible'} />
        <InfoRow label="Jugadores" value={`${cancha.deporte.min_jugadores} – ${cancha.deporte.max_jugadores}`} />
      </View>

      {cancha.descripcion ? (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Descripción</Text>
          <Text style={styles.descripcion}>{cancha.descripcion}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  centered: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  nombre: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 4,
  },
  deporte: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 16,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#ffffff10',
  },
  label: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  value: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'right',
    flex: 1,
    marginLeft: 12,
  },
  sectionTitle: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  descripcion: {
    color: colors.textPrimary,
    fontSize: 14,
    lineHeight: 22,
  },
  statusText: {
    color: colors.textSecondary,
    fontSize: 15,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 15,
    textAlign: 'center',
  },
});
