export interface Pokemon {
  id: number
  name: string
  sprites: {
    front_default: string
    other: {
      'official-artwork': {
        front_default: string
      }
    }
  }
  types: Array<{
    type: {
      name: string
    }
  }>
  weight: number
  height: number
  base_experience: number
}

export interface PokemonListItem {
  name: string
  url: string
}

export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

const API_BASE_URL = 'https://pokeapi.co/api/v2'

export async function fetchPokemonList(offset: number = 0, limit: number = 20): Promise<PokemonListResponse> {
  const response = await fetch(`${API_BASE_URL}/pokemon?offset=${offset}&limit=${limit}`)
  if (!response.ok) {
    throw new Error('Failed to fetch Pokemon list')
  }
  return response.json()
}

export async function fetchPokemon(url: string): Promise<Pokemon> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Failed to fetch Pokemon')
  }
  return response.json()
}

export async function fetchPokemonById(id: number): Promise<Pokemon> {
  const response = await fetch(`${API_BASE_URL}/pokemon/${id}`)
  if (!response.ok) {
    throw new Error('Failed to fetch Pokemon')
  }
  return response.json()
}
