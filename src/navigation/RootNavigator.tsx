import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '../screens/LoginScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { DetalleScreen } from '../screens/DetalleScreen';
import { colors } from '../theme/colors';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Detalle: { id: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Canchas disponibles' }} />
      <Stack.Screen name="Detalle" component={DetalleScreen} options={{ title: 'Detalle de cancha' }} />
    </Stack.Navigator>
  );
}
