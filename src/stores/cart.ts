import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Pokemon } from '../services/pokemonApi'

export interface CartItem {
  pokemon: Pokemon
  quantity: number
}

const STORAGE_KEY = 'pokemon-card-store-cart'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[]
        if (Array.isArray(parsed)) {
          items.value = parsed
        }
      }
    } catch (err) {
      console.error('Failed to read cart from localStorage', err)
    }
  }

  watch(
    items,
    (newItems) => {
      if (typeof window === 'undefined') return
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems))
      } catch (err) {
        console.error('Failed to save cart to localStorage', err)
      }
    },
    { deep: true }
  )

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
    if (existingItem) return

    items.value.push({
      pokemon,
      quantity: 1,
    })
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
        item.quantity = 1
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
