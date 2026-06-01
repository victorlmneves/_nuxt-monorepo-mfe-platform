// Nuxt 3 auto-imports defineNuxtRouteMiddleware, navigateTo, and useAuth in middleware
import { useAuthStore } from "~/stores/auth";
import type { RouteLocationNormalized } from "vue-router";

const HOME_ROUTE = "/";
const LOGIN_ROUTE = "/login";

export default defineNuxtRouteMiddleware(
  async (to: RouteLocationNormalized) => {
    if (to.path.startsWith("/api/auth")) return;

    const { status } = useAuth();
    const auth = useAuthStore();

    if (status.value === "loading") return;

    if (status.value === "authenticated") {
      await auth.syncFromSession();
    }

    const publicRoutes = [LOGIN_ROUTE];
    if (status.value !== "authenticated" && !publicRoutes.includes(to.path)) {
      return navigateTo(LOGIN_ROUTE);
    }

    if (status.value === "authenticated" && to.path === LOGIN_ROUTE) {
      return navigateTo(HOME_ROUTE);
    }
  },
);
