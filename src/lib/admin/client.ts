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
