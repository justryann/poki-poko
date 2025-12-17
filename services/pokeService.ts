
import { Pokemon } from '../types';

const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

export async function fetchPokemonData(id: number): Promise<Pokemon> {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) throw new Error('Failed to fetch Pokemon');
  const data = await response.json();
  
  return {
    id: data.id,
    name: capitalize(data.name),
    image: data.sprites.other['official-artwork'].front_default || data.sprites.front_default,
  };
}

export async function fetchRandomWrongNames(count: number, excludeId: number, maxId: number): Promise<string[]> {
  const wrongIds: number[] = [];
  while (wrongIds.length < count) {
    const randomId = Math.floor(Math.random() * maxId) + 1;
    if (randomId !== excludeId && !wrongIds.includes(randomId)) {
      wrongIds.push(randomId);
    }
  }

  const names = await Promise.all(
    wrongIds.map(async (id) => {
      const response = await fetch(`${BASE_URL}/${id}`);
      const data = await response.json();
      return capitalize(data.name);
    })
  );

  return names;
}
