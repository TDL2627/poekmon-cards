<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import type { Pokemon } from '../services/pokemonApi'

const props = defineProps<{
  pokemon: Pokemon
}>()

const cartStore = useCartStore()
const router = useRouter()

const imageUrl = computed(() => {
  return props.pokemon.sprites.other?.['official-artwork']?.front_default 
    || props.pokemon.sprites.front_default 
    || 'https://via.placeholder.com/200'
})

const price = computed(() => {
  return props.pokemon.base_experience || 100
})

const types = computed(() => {
  return props.pokemon.types.map(t => t.type.name).join(', ')
})

const isInCart = computed(() => cartStore.isInCart(props.pokemon.id))

function handleAddToCart() {
  if (isInCart.value) {
    cartStore.removeFromCart(props.pokemon.id)
  } else {
    cartStore.addToCart(props.pokemon)
  }
}

function goToDetail() {
  router.push({ name: 'pokemon-detail', params: { id: props.pokemon.id } })
}
</script>

<template>
  <div class="pokemon-card" @click="goToDetail">
    <div class="card-image">
      <img :src="imageUrl" :alt="pokemon.name" />
    </div>
    <div class="card-content">
      <h3 class="pokemon-name">{{ pokemon.name }}</h3>
      <p class="pokemon-types">{{ types }}</p>
      <div class="card-footer">
        <span class="price">R{{ price }}</span>
        <button 
          class="add-to-cart-btn" 
          :class="{ 'in-cart': isInCart }"
          @click.stop="handleAddToCart"
        >
          {{ isInCart ? 'Remove from Cart' : 'Add to Cart' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pokemon-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
  cursor: pointer;
}

.pokemon-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.card-image {
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.card-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.card-content {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.pokemon-name {
  margin: 0 0 0.5rem 0;
  font-size: 1.25rem;
  font-weight: 600;
  text-transform: capitalize;
  color: #333;
}

.pokemon-types {
  margin: 0 0 1rem 0;
  font-size: 0.875rem;
  color: #666;
  text-transform: capitalize;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #42b883;
}

.add-to-cart-btn {
  padding: 0.5rem 1rem;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.add-to-cart-btn:hover {
  background: #33a372;
}

.add-to-cart-btn.in-cart {
  background: #666;
  cursor: default;
}
</style>
