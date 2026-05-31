<script setup lang="ts">
import { useAuth } from "#imports";

const { signIn } = useAuth();

const handleLogin = async () => {
  await signIn("auth0", { callbackUrl: "/" });
};

definePageMeta({ layout: false });
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <span class="login-card__icon">⬡</span>
      <h1>MFE Platform</h1>
      <button @click="handleLogin">Sign in with Auth0</button>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f6fa;
}

.login-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 24px 0 rgba(0, 0, 0, 0.08);
  padding: 2.5rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.login-card__icon {
  font-size: 2.5rem;
  color: #36936a;
  margin-bottom: 1rem;
}

button {
  margin-top: 1.5rem;
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 6px;
  background: #36936a;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

button:hover {
  background: #287a54;
}
</style>
