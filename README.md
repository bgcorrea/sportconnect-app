# SportConnect App

App móvil MVP para reserva de canchas deportivas, construida con React Native + Expo.

## Stack

| Tecnología | Versión |
|---|---|
| Expo SDK | 54.0.33 |
| React Native | 0.76.x (bundled con Expo 54) |
| TypeScript | 5.x |
| React Navigation | 7 (native-stack) |
| Node.js | 20.20.2 |

## Backend

API REST Django desplegada en Railway:
**https://sportconnect.up.railway.app/api/v1/**

Repositorio backend Django: <!-- agregar URL del repo cuando esté disponible -->

## Pantallas del MVP

- **Login** — mock, acepta cualquier credencial no vacía
- **Home** — lista de canchas con pull-to-refresh
- **Detalle** — info completa de una cancha

## Levantar en local

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar servidor de desarrollo con túnel (necesario para WSL2 + celular)
ANDROID_HOME="" ANDROID_SDK_ROOT="" npx expo start --tunnel
```

Luego escanear el QR con **Expo Go** en el celular.

> En WSL2 es necesario limpiar `ANDROID_HOME` para evitar un error de ADB al iniciar.

## Credenciales demo

| Campo | Valor |
|---|---|
| Email | `demo` |
| Contraseña | `sportconnect2026` |

## Estructura

```
src/
  api/          # cliente fetch (client.ts, canchas.ts)
  components/   # CanchaCard, CanchaImagePlaceholder
  navigation/   # RootNavigator (Stack)
  screens/      # LoginScreen, HomeScreen, DetalleScreen
  theme/        # colors.ts + mapeo deporte → color/emoji
  types/        # interfaces API (Cancha, Deporte, PaginatedResponse)
```
