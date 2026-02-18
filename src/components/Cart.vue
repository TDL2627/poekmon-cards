<script setup lang="ts">
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()

function handleQuantityChange(pokemonId: number, newQuantity: number) {
  cartStore.updateQuantity(pokemonId, newQuantity)
}
</script>

<template>
  <div class="cart-container">
    <div class="cart-header">
      <h2>Shopping Cart</h2>
      <button v-if="cartStore.items.length > 0" @click="cartStore.clearCart()" class="clear-btn">
        Clear Cart
      </button>
    </div>

    <div v-if="cartStore.items.length === 0" class="empty-cart">
      <p>Your cart is empty</p>
    </div>

    <div v-else class="cart-items">
      <div v-for="item in cartStore.items" :key="item.pokemon.id" class="cart-item">
        <div class="item-image">
          <img 
            :src="item.pokemon.sprites.other?.['official-artwork']?.front_default || item.pokemon.sprites.front_default || 'https://via.placeholder.com/100'"
            :alt="item.pokemon.name"
          />
        </div>
        
        <div class="item-details">
          <h3 class="item-name">{{ item.pokemon.name }}</h3>
          <p class="item-price">${{ (item.pokemon.base_experience || 100) * item.quantity }}</p>
        </div>

        <div class="item-quantity">
          <button 
            @click="handleQuantityChange(item.pokemon.id, item.quantity - 1)"
            class="qty-btn"
          >
            -
          </button>
          <span class="qty-value">{{ item.quantity }}</span>
          <button 
            @click="handleQuantityChange(item.pokemon.id, item.quantity + 1)"
            class="qty-btn"
          >
            +
          </button>
        </div>

        <button 
          @click="cartStore.removeFromCart(item.pokemon.id)"
          class="remove-btn"
        >
          Remove
        </button>
      </div>
    </div>

    <div v-if="cartStore.items.length > 0" class="cart-footer">
      <div class="cart-total">
        <span class="total-label">Total:</span>
        <span class="total-amount">${{ cartStore.totalPrice }}</span>
      </div>
      <button class="checkout-btn">Checkout</button>
    </div>
  </div>
</template>

<style scoped>
.cart-container {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.cart-header h2 {
  margin: 0;
  font-size: 2rem;
}

.clear-btn {
  padding: 0.5rem 1rem;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}

.clear-btn:hover {
  background: #c0392b;
}

.empty-cart {
  text-align: center;
  padding: 3rem;
  color: #666;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.item-image {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
}

.item-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.item-details {
  flex: 1;
}

.item-name {
  margin: 0 0 0.25rem 0;
  font-size: 1.125rem;
  text-transform: capitalize;
}

.item-price {
  margin: 0;
  color: #42b883;
  font-weight: 600;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.qty-btn {
  width: 32px;
  height: 32px;
  background: #f0f0f0;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-btn:hover {
  background: #e0e0e0;
}

.qty-value {
  min-width: 30px;
  text-align: center;
  font-weight: 600;
}

.remove-btn {
  padding: 0.5rem 1rem;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}

.remove-btn:hover {
  background: #c0392b;
}

.cart-footer {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cart-total {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.total-label {
  font-size: 1.25rem;
  font-weight: 600;
}

.total-amount {
  font-size: 2rem;
  font-weight: 700;
  color: #42b883;
}

.checkout-btn {
  padding: 0.75rem 2rem;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.125rem;
  font-weight: 600;
  cursor: pointer;
}

.checkout-btn:hover {
  background: #33a372;
}
</style>
