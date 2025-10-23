<template>
  <div class="dashboard">
    <header class="dash-header">
      <h2>Dashboard</h2>
      <div class="actions">
        <span class="email" v-if="user.email">Signed in as: {{ user.email }}</span>
        <button @click="logoutUser">Logout</button>
      </div>
    </header>

    <section class="content">
      <p>Welcome to your dashboard.</p>

      <div class="user-info" v-if="!editing">
        <p><strong>Name:</strong> {{ user.name || "Not set" }}</p>
        <p><strong>Username:</strong> {{ user.username || "Not set" }}</p>
        <button @click="startEditing">Update profile</button>
      </div>

      <form v-else @submit.prevent="submitUpdate">
        <label>
          Name:
          <input v-model="form.name" type="text" required />
        </label>
        <label>
          Username:
          <input v-model="form.username" type="text" required />
        </label>
        <button type="submit" :disabled="updating">
          <span v-if="updating">Updating…</span>
          <span v-else>Submit</span>
        </button>
        <button type="button" @click="cancelEditing" :disabled="updating">Cancel</button>
      </form>

      <div v-if="result" class="result">{{ result }}</div>
      <div v-if="error" class="error">{{ error }}</div>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import api from "../services/services";
import authState, { logout } from "../auth/useAuth";
import { useRouter } from "vue-router";

const router = useRouter();
const user = authState.user;

const editing = ref(false);
const updating = ref(false);
const result = ref(null);
const error = ref(null);

const form = ref({
  name: user.name || "",
  username: user.username || "",
});

function logoutUser() {
  logout();
  router.push("/login");
}

function startEditing() {
  editing.value = true;
  result.value = null;
  error.value = null;
  // Prefill form with current user info
  form.value.name = user.name || "";
  form.value.username = user.username || "";
}

function cancelEditing() {
  editing.value = false;
  result.value = null;
  error.value = null;
}

async function submitUpdate() {
  error.value = null;
  result.value = null;
  updating.value = true;
  try {
    const payload = {
      name: form.value.name,
      username: form.value.username,
    };
    await api.patch("/user/update", payload);
    result.value = "Profile updated";
    editing.value = false;

    // Update local user info and localStorage
    authState.user.name = form.value.name;
    authState.user.username = form.value.username;
    localStorage.setItem("user_info", JSON.stringify(authState.user));
  } catch (err) {
    error.value = err?.response?.data?.detail || err?.message || "Update failed";
  } finally {
    updating.value = false;
  }
}
</script>

<style scoped>
.dash-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}
.actions {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.email {
  font-size: 0.9rem;
  color: #444;
}
button {
  padding: 0.4rem 0.7rem;
}
.content {
  padding: 0.5rem 0;
}
.demo {
  margin-top: 1rem;
}
.result {
  color: green;
  margin-top: 0.5rem;
}
.error {
  color: #b00020;
  margin-top: 0.5rem;
}
label {
  display: block;
  margin-bottom: 0.5rem;
}
input {
  width: 100%;
  padding: 0.3rem;
  margin-top: 0.2rem;
  box-sizing: border-box;
}
form button {
  margin-right: 0.5rem;
}
</style>