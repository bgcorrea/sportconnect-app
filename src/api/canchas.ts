import { API_BASE } from './client';
import { Cancha, PaginatedResponse } from '../types/api';

export async function fetchCanchas(): Promise<Cancha[]> {
  const response = await fetch(`${API_BASE}/canchas/`);
  if (!response.ok) {
    throw new Error(`Error al cargar canchas: ${response.status}`);
  }
  const data: PaginatedResponse<Cancha> = await response.json();
  return data.results;
}

export async function fetchCanchaDetalle(id: number): Promise<Cancha> {
  const response = await fetch(`${API_BASE}/canchas/${id}/`);
  if (!response.ok) {
    throw new Error(`Error al cargar cancha ${id}: ${response.status}`);
  }
  const data: Cancha = await response.json();
  return data;
}
