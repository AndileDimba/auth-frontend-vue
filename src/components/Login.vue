<template>
  <form @submit.prevent="submit">
    <input v-model="email" placeholder="email" type="email" autocomplete="username" />
    <input v-model="password" placeholder="password" type="password" autocomplete="current-password" />
    <button :disabled="loading">
      <span v-if="loading">Signing in…</span>
      <span v-else>Login</span>
    </button>
    <div v-if="error" class="error">{{ error }}</div>
  </form>
</template>

<script>
import { ref, onMounted } from "vue";
import { login } from "../auth/useAuth";
import { useRouter } from "vue-router";

export default {
  setup() {
    const email = ref("");
    const password = ref("");
    const error = ref(null);
    const loading = ref(false);
    const router = useRouter();

    // If already logged in, redirect to dashboard
    onMounted(() => {
      if (localStorage.getItem("token")) {
        router.replace("/dashboard");
      }
    });

    async function submit() {
      error.value = null;
      if (!email.value || !password.value) {
        error.value = "Email and password are required.";
        return;
      }

      loading.value = true;
      try {
        await login(email.value, password.value);
        router.push("/dashboard");
      } catch (e) {
        error.value = e?.response?.data?.detail || e?.message || "Login failed";
      } finally {
        loading.value = false;
      }
    }

    return { email, password, submit, error, loading };
  }
};
</script>

<style scoped>
.error { color: #b00020; margin-top: 0.5rem; }
button[disabled] { opacity: 0.6; cursor: not-allowed; }
</style>