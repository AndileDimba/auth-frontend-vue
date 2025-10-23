<template>
  <div id="app">
    <header>
      <nav>
        <router-link to="/login">Login</router-link>
        <router-link v-if="isAuthed" to="/dashboard">Dashboard</router-link>

      </nav>
    </header>

    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { computed } from "vue";

const isAuthed = computed(() => !!localStorage.getItem("token"));


</script>

<style>
#app { font-family: Avenir, Helvetica, Arial, sans-serif; padding: 1rem; }
nav { display: flex; gap: 1rem; margin-bottom: 1rem; }
</style>
