// This file enables TypeScript to recognize Nuxt 3 auto-imported composables in <script setup>.
declare module 'vue' {
  interface ComponentCustomProperties {
    $route: ReturnType<typeof useRoute>;
  }
}

export {};

declare global {
  const useRoute: typeof import('vue-router')['useRoute'];
  const ref: typeof import('vue')['ref'];
  const computed: typeof import('vue')['computed'];
  const onMounted: typeof import('vue')['onMounted'];
  const onBeforeUnmount: typeof import('vue')['onBeforeUnmount'];
  const definePageMeta: typeof import('nuxt/dist/pages/runtime/composables')['definePageMeta'];
  const useRuntimeConfig: typeof import('nuxt/app')['useRuntimeConfig'];
  // Add more composables as needed
}
