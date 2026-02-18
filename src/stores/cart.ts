import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { Pokemon } from '../services/pokemonApi'

export interface CartItem {
  pokemon: Pokemon
  quantity: number
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  const itemCount = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0)
  })

  const totalPrice = computed(() => {
    return items.value.reduce((total, item) => {
      const price = item.pokemon.base_experience || 100
      return total + (price * item.quantity)
    }, 0)
  })

  function addToCart(pokemon: Pokemon) {
    const existingItem = items.value.find(item => item.pokemon.id === pokemon.id)
    
    if (existingItem) {
      existingItem.quantity++
    } else {
      items.value.push({
        pokemon,
        quantity: 1
      })
    }
  }

  function removeFromCart(pokemonId: number) {
    const index = items.value.findIndex(item => item.pokemon.id === pokemonId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  function updateQuantity(pokemonId: number, quantity: number) {
    const item = items.value.find(item => item.pokemon.id === pokemonId)
    if (item) {
      if (quantity <= 0) {
        removeFromCart(pokemonId)
      } else {
        item.quantity = quantity
      }
    }
  }

  function clearCart() {
    items.value = []
  }

  function isInCart(pokemonId: number): boolean {
    return items.value.some(item => item.pokemon.id === pokemonId)
  }

  return {
    items,
    itemCount,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart
  }
})
