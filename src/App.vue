<script setup lang="ts">
import { useCartStore } from './stores/cart'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const cartStore = useCartStore()
const route = useRoute()
</script>

<template>
  <div class="app">
    <header class="app-header">
      <RouterLink to="/" class="logo-link">
        <h1 class="logo">Pokemon Card Store</h1>
      </RouterLink>
      <nav class="nav">
        <RouterLink
          to="/"
          class="nav-btn"
          :class="{ active: route.name === 'shop' }"
        >
          Shop
        </RouterLink>
        <RouterLink
          to="/cart"
          class="nav-btn"
          :class="{ active: route.name === 'cart' }"
        >
          Cart ({{ cartStore.itemCount }})
        </RouterLink>
      </nav>
    </header>

    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background: #f5f5f5;
  color: #333;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo-link {
  text-decoration: none;
}

.logo {
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav {
  display: flex;
  gap: 0.5rem;
}

.nav-btn {
  padding: 0.5rem 1rem;
  background: transparent;
  border: 2px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
}

.nav-btn:hover {
  border-color: #42b883;
  color: #42b883;
}

.nav-btn.active {
  background: #42b883;
  color: white;
  border-color: #42b883;
}

.app-main {
  flex: 1;
  padding-bottom: 2rem;
}
</style>
