<script setup lang="ts">
import { onMounted, ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { usePokemonStore } from '../stores/pokemon'
import { useCartStore } from '../stores/cart'
import { fetchPokemonById, type Pokemon } from '../services/pokemonApi'

const route = useRoute()
const pokemonStore = usePokemonStore()
const cartStore = useCartStore()

const pokemon = ref<Pokemon | null>(null)
const loading = ref(false)
const error = ref<string | null>(null)

const isInCart = computed(() => (pokemon.value ? cartStore.isInCart(pokemon.value.id) : false))

async function loadPokemon() {
  const idParam = route.params.id
  const id = Number(idParam)
  if (!Number.isFinite(id) || id <= 0) {
    error.value = 'Invalid Pokemon ID'
    return
  }

  loading.value = true
  error.value = null

  try {
    const fromStore = pokemonStore.getPokemonById(id)
    if (fromStore) {
      pokemon.value = fromStore
    } else {
      pokemon.value = await fetchPokemonById(id)
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to load Pokemon'
    console.error('Error loading Pokemon detail:', err)
  } finally {
    loading.value = false
  }
}

function handleAddToCart() {
  if (!pokemon.value) return
  cartStore.addToCart(pokemon.value)
}

onMounted(loadPokemon)

watch(
  () => route.params.id,
  () => {
    loadPokemon()
  }
)
</script>

<template>
  <div class="detail-container">
    <div v-if="loading" class="state">
      Loading Pokemon...
    </div>

    <div v-else-if="error" class="state error">
      {{ error }}
    </div>

    <div v-else-if="pokemon" class="detail-card">
      <div class="detail-image">
        <img
          :src="
            pokemon.sprites.other?.['official-artwork']?.front_default ||
            pokemon.sprites.front_default ||
            'https://via.placeholder.com/300'
          "
          :alt="pokemon.name"
        />
      </div>

      <div class="detail-content">
        <h2 class="name">{{ pokemon.name }}</h2>

        <div class="meta">
          <div class="meta-item">
            <span class="label">ID</span>
            <span class="value">#{{ pokemon.id }}</span>
          </div>
          <div class="meta-item">
            <span class="label">Types</span>
            <span class="value">
              {{ pokemon.types.map((t) => t.type.name).join(', ') }}
            </span>
          </div>
          <div class="meta-item">
            <span class="label">Height</span>
            <span class="value">{{ pokemon.height }}</span>
          </div>
          <div class="meta-item">
            <span class="label">Weight</span>
            <span class="value">{{ pokemon.weight }}</span>
          </div>
        </div>

        <div class="buy-row">
          <span class="price">\${{ pokemon.base_experience || 100 }}</span>
          <button
            class="add-btn"
            :class="{ 'in-cart': isInCart }"
            @click="handleAddToCart"
          >
            {{ isInCart ? 'In Cart' : 'Add to Cart' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail-container {
  padding: 2rem;
  display: flex;
  justify-content: center;
}

.state {
  font-size: 1.25rem;
  text-align: center;
  padding: 3rem;
}

.state.error {
  color: #e74c3c;
}

.detail-card {
  max-width: 960px;
  width: 100%;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  display: grid;
  grid-template-columns: 1.2fr 1.8fr;
  gap: 2rem;
  padding: 2rem;
}

.detail-image {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.detail-image img {
  max-width: 100%;
  max-height: 320px;
  object-fit: contain;
}

.detail-content {
  display: flex;
  flex-direction: column;
}

.name {
  margin: 0 0 1rem 0;
  font-size: 2rem;
  font-weight: 700;
  text-transform: capitalize;
}

.meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.meta-item {
  background: #f7f7f7;
  border-radius: 8px;
  padding: 0.75rem 1rem;
}

.label {
  display: block;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #888;
  margin-bottom: 0.25rem;
}

.value {
  font-weight: 600;
  text-transform: capitalize;
}

.buy-row {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.price {
  font-size: 2rem;
  font-weight: 700;
  color: #42b883;
}

.add-btn {
  padding: 0.75rem 2rem;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
  font-size: 1rem;
  white-space: nowrap;
}

.add-btn:hover {
  background: #33a372;
}

.add-btn.in-cart {
  background: #666;
  cursor: default;
}

@media (max-width: 768px) {
  .detail-container {
    padding: 1rem;
  }

  .detail-card {
    grid-template-columns: 1fr;
    padding: 1.5rem;
  }

  .buy-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .price {
    font-size: 1.6rem;
  }

  .add-btn {
    width: 100%;
    text-align: center;
  }
}
</style>

