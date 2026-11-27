/**
 * Admin API helpers for the browser.
 *
 * The session lives in httpOnly cookies set by /api/auth/login, so page
 * scripts never see or store a token. Same-origin fetches send the cookies
 * automatically; adminFetch also renews an expired session once and retries.
 */

// Tokens used to be kept in localStorage; remove any left behind by older versions.
if (typeof window !== "undefined") {
  try {
    window.localStorage.removeItem("accessToken");
    window.localStorage.removeItem("refreshToken");
  } catch {
    // storage unavailable: nothing to clean up
  }
}

/** Kept for existing callers; auth now rides on cookies, so this only passes headers through. */
export function getAdminAuthHeaders(extraHeaders: HeadersInit = {}) {
  return new Headers(extraHeaders);
}

let refreshing: Promise<boolean> | null = null;

/** Renews the session from the refresh cookie. Concurrent callers share one request. */
export function refreshAdminSession(): Promise<boolean> {
  if (!refreshing) {
    refreshing = fetch("/api/auth/refresh", { method: "POST", credentials: "same-origin" })
      .then((res) => res.ok)
      .catch(() => false)
      .finally(() => {
        refreshing = null;
      });
  }
  return refreshing;
}

export async function adminFetch(input: RequestInfo | URL, init: RequestInit = {}) {
  const request = () => fetch(input, { ...init, credentials: "same-origin" });
  const response = await request();
  if (response.status !== 401) return response;

  const refreshed = await refreshAdminSession();
  return refreshed ? request() : response;
}

export async function adminLogout() {
  await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" }).catch(() => null);
}
