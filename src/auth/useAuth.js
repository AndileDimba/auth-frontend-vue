import { reactive } from "vue";
import api, { setAuthToken } from "../services/services";

const state = reactive({
  token: localStorage.getItem("token") || null,
  user: JSON.parse(localStorage.getItem("user_info") || "{}"),
});

if (state.token) setAuthToken(state.token);

export async function login(email, password) {
  const res = await api.post("/auth/login", { email, password });
  const token = res.data.access_token;
  localStorage.setItem("token", token);
  setAuthToken(token);
  state.token = token;

  // Fetch user info immediately after login
  const userRes = await api.get("/me");
  localStorage.setItem("user_info", JSON.stringify(userRes.data));
  state.user = userRes.data;

  return res.data;
}

export async function register(user) {
  const res = await api.post("/auth/register", user);
  return res.data;
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user_info");
  setAuthToken(null);
  state.token = null;
  state.user = {};
}

export default state;