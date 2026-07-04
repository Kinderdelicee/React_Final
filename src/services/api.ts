import axios from 'axios';
import type { CharactersResponse } from '../types/rickMorty';

const api = axios.create({
  baseURL: 'https://rickandmortyapi.com/api',
  timeout: 10000,
});

export async function getCharacters(page = 1): Promise<CharactersResponse> {
  const response = await api.get<CharactersResponse>('/character', {
    params: { page },
  });

  return response.data;
}
