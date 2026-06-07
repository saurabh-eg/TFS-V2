export function getAdminAuthToken() {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem("accessToken");
}

export function getAdminAuthHeaders(extraHeaders: HeadersInit = {}) {
  const token = getAdminAuthToken();
  const headers = new Headers(extraHeaders);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return headers;
}

function getAdminRefreshToken() {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem("refreshToken");
}

function setAdminTokens(accessToken: string, refreshToken: string) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem("accessToken", accessToken);
  window.localStorage.setItem("refreshToken", refreshToken);
}

function clearAdminTokens() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem("accessToken");
  window.localStorage.removeItem("refreshToken");
}

async function refreshAdminAccessToken() {
  const refreshToken = getAdminRefreshToken();

  if (!refreshToken) {
    return false;
  }

  const response = await fetch("/api/auth/refresh", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refreshToken }),
  });

  if (!response.ok) {
    clearAdminTokens();
    return false;
  }

  const payload = await response.json().catch(() => null);

  if (!payload?.success || !payload?.data?.accessToken || !payload?.data?.refreshToken) {
    clearAdminTokens();
    return false;
  }

  setAdminTokens(payload.data.accessToken, payload.data.refreshToken);
  return true;
}

export async function adminFetch(input: RequestInfo | URL, init: RequestInit = {}) {
  const headers = getAdminAuthHeaders(init.headers);
  const response = await fetch(input, {
    ...init,
    headers,
  });

  if (response.status !== 401) {
    return response;
  }

  const refreshed = await refreshAdminAccessToken();

  if (!refreshed) {
    return response;
  }

  return fetch(input, {
    ...init,
    headers: getAdminAuthHeaders(init.headers),
  });
}
