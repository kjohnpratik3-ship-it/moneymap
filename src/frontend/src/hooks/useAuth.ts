import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export function useAuth() {
  const {
    login,
    clear,
    loginStatus,
    identity,
    isInitializing,
    isLoggingIn,
    isLoginSuccess,
  } = useInternetIdentity();

  const isAuthenticated = isLoginSuccess || !!identity;
  const isLoading = isInitializing || isLoggingIn;

  return {
    login,
    logout: clear,
    loginStatus,
    isAuthenticated,
    isLoading,
    identity,
    principalText: identity?.getPrincipal().toText() ?? null,
  };
}
