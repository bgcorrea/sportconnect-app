export interface Deporte {
  id: number;
  name: string;
  descripcion: string;
  min_jugadores: number;
  max_jugadores: number;
}

export interface Cancha {
  id: number;
  name: string;
  descripcion: string;
  precio_hora: string;
  deporte: Deporte;
  activa: boolean;
  direccion: string;
  capacidad: number;
  imagen: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
