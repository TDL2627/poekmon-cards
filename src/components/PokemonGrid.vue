<script setup lang="ts">
import { onMounted, watch, computed } from 'vue'
import { usePokemonStore } from '../stores/pokemon'
import PokemonCard from './PokemonCard.vue'

const pokemonStore = usePokemonStore()

const visiblePages = computed(() => {
  const total = pokemonStore.totalPages
  const current = pokemonStore.currentPage
  const maxVisible = 7

  if (total <= maxVisible) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  let start = current - 3
  let end = current + 3

  if (start < 1) {
    end += 1 - start
    start = 1
  }

  if (end > total) {
    start -= end - total
    end = total
  }

  start = Math.max(start, 1)

  const pages: number[] = []
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})

onMounted(() => {
  pokemonStore.loadPokemonList(1)
})

watch(() => pokemonStore.currentPage, (newPage) => {
  pokemonStore.loadPokemonList(newPage)
})

function goToPage(page: number) {
  if (page >= 1 && page <= pokemonStore.totalPages) {
    pokemonStore.loadPokemonList(page)
  }
}
</script>

<template>
  <div class="pokemon-grid-container">
    <div v-if="pokemonStore.loading" class="loading">
      Loading Pokemon...
    </div>
    
    <div v-else-if="pokemonStore.error" class="error">
      {{ pokemonStore.error }}
      <button @click="pokemonStore.loadPokemonList(pokemonStore.currentPage)" class="retry-btn">
        Retry
      </button>
    </div>

    <div v-else>
      <div class="pokemon-grid">
        <template v-for="item in pokemonStore.pokemonList" :key="item.url">
          <PokemonCard
            v-if="pokemonStore.getPokemonByUrl(item.url)"
            :pokemon="pokemonStore.getPokemonByUrl(item.url)!"
          />
        </template>
      </div>

      <div class="pagination" v-if="pokemonStore.totalPages > 1">
        <button
          @click="goToPage(pokemonStore.currentPage - 1)"
          :disabled="pokemonStore.currentPage === 1"
          class="page-btn"
        >
          Previous
        </button>
        
        <div class="page-numbers">
          <button
            v-for="page in visiblePages"
            :key="page"
            @click="goToPage(page)"
            :class="['page-number', { active: page === pokemonStore.currentPage }]"
          >
            {{ page }}
          </button>
        </div>

        <button
          @click="goToPage(pokemonStore.currentPage + 1)"
          :disabled="pokemonStore.currentPage === pokemonStore.totalPages"
          class="page-btn"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pokemon-grid-container {
  padding: 2rem;
}

.loading, .error {
  text-align: center;
  padding: 3rem;
  font-size: 1.25rem;
}

.error {
  color: #e74c3c;
}

.retry-btn {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.pokemon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin-top: 2rem;
}

.page-btn {
  padding: 0.5rem 1rem;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}

.page-btn:hover:not(:disabled) {
  background: #33a372;
}

.page-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.page-numbers {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;
}

.page-number {
  padding: 0.5rem 0.75rem;
  background: white;
  color: #333;
  border: 2px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  min-width: 40px;
}

@media (max-width: 600px) {
  .pokemon-grid-container {
    padding: 1rem;
  }

  .page-btn {
    padding: 0.4rem 0.75rem;
    font-size: 0.85rem;
  }

  .page-number {
    padding: 0.35rem 0.6rem;
    min-width: 34px;
    font-size: 0.85rem;
  }
}

.page-number:hover {
  border-color: #42b883;
  color: #42b883;
}

.page-number.active {
  background: #42b883;
  color: white;
  border-color: #42b883;
}
</style>
