import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { fetchCanchas } from '../api/canchas';
import { Cancha } from '../types/api';
import { CanchaCard } from '../components/CanchaCard';
import { colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const [canchas, setCanchas] = useState<Cancha[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCanchas = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchCanchas();
      setCanchas(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error desconocido');
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    loadCanchas().finally(() => setLoading(false));
  }, [loadCanchas]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadCanchas();
    setRefreshing(false);
  }, [loadCanchas]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <Text style={styles.statusText}>Cargando canchas...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.retryText} onPress={() => loadCanchas()}>Reintentar</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={canchas}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <CanchaCard
          cancha={item}
          onPress={() => navigation.navigate('Detalle', { id: item.id })}
        />
      )}
      contentContainerStyle={styles.list}
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={colors.accent}
          colors={[colors.accent]}
        />
      }
      ListEmptyComponent={
        <View style={styles.centered}>
          <Text style={styles.statusText}>No hay canchas disponibles.</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    paddingVertical: 12,
  },
  centered: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  statusText: {
    color: colors.textSecondary,
    fontSize: 15,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 12,
  },
  retryText: {
    color: colors.accent,
    fontSize: 15,
    fontWeight: '600',
  },
});
