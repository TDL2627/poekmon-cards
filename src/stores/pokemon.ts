import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { fetchPokemonList, fetchPokemon, type Pokemon, type PokemonListItem } from '../services/pokemonApi'

export const usePokemonStore = defineStore('pokemon', () => {
  const pokemonList = ref<PokemonListItem[]>([])
  const pokemonDetails = ref<Map<string, Pokemon>>(new Map())
  const loading = ref(false)
  const error = ref<string | null>(null)
  const currentPage = ref(1)
  const itemsPerPage = ref(20)
  const totalCount = ref(0)

  const totalPages = computed(() => Math.ceil(totalCount.value / itemsPerPage.value))
  const offset = computed(() => (currentPage.value - 1) * itemsPerPage.value)

  async function loadPokemonList(page: number = 1) {
    loading.value = true
    error.value = null
    currentPage.value = page

    try {
      const offsetValue = (page - 1) * itemsPerPage.value
      const response = await fetchPokemonList(offsetValue, itemsPerPage.value)
      
      pokemonList.value = response.results
      totalCount.value = response.count

      // Preload Pokemon details for current page
      await Promise.all(
        response.results.map(async (item) => {
          if (!pokemonDetails.value.has(item.url)) {
            try {
              const pokemon = await fetchPokemon(item.url)
              pokemonDetails.value.set(item.url, pokemon)
            } catch (err) {
              console.error(`Failed to load Pokemon ${item.name}:`, err)
            }
          }
        })
      )
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to load Pokemon'
      console.error('Error loading Pokemon list:', err)
    } finally {
      loading.value = false
    }
  }

  function getPokemonByUrl(url: string): Pokemon | undefined {
    return pokemonDetails.value.get(url)
  }

  function getPokemonById(id: number): Pokemon | undefined {
    return Array.from(pokemonDetails.value.values()).find(p => p.id === id)
  }

  return {
    pokemonList,
    pokemonDetails,
    loading,
    error,
    currentPage,
    itemsPerPage,
    totalCount,
    totalPages,
    offset,
    loadPokemonList,
    getPokemonByUrl,
    getPokemonById
  }
})
