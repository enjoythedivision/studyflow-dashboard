const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5067")
  .trim()
  .replace(/\/+$/, "");

export function getAuthHeaders() {
  const token = localStorage.getItem("accessToken");

  if (!token) {
    return {};
  }

  return {
    Authorization: `Bearer ${token}`,
  };
}

export async function register(email, password) {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  if (!response.ok) {
    const data = await response.json();
    const message = data.errors
      ? Object.values(data.errors).flat().join("\n")
      : "Failed to create account.";

    throw new Error(message);
  }
}

export async function login(email, password) {
  const response = await fetch(`${API_URL}/login?useCookies=false`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Invalid email or password");
    }
    throw new Error("Couldn't log in. Please try again later.");
  }

  const data = await response.json();

  if (data.accessToken) {
    localStorage.setItem("accessToken", data.accessToken);
  }
}

export async function getCurrentUser() {
  const response = await authFetch(`${API_URL}/manage/info`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Failed to load user");
  }

  return response.json();
}

export async function authFetch(url, options) {
  const response = await fetch(url, options);

  if (response.status === 401) {
    await logout();
    window.dispatchEvent(new Event("session-expired"));
    const error = new Error("Session expired, please log in again.");
    error.status = 401;
    throw error;
  }

  return response;
}

export async function logout() {
  localStorage.removeItem("accessToken");
}
