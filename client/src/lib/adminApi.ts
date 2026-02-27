const getToken = () => localStorage.getItem("admin_token") || "";

async function adminFetch(url: string, options: RequestInit = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...options.headers,
    },
  });
  if (res.status === 401) {
    localStorage.removeItem("admin_token");
    window.location.href = "/admin/login";
    throw new Error("Unauthorized");
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Request failed" }));
    throw new Error(err.message || "Request failed");
  }
  return res.json();
}

export const adminApi = {
  // Auth
  login: (username: string, password: string) =>
    fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    }).then(async (r) => {
      if (!r.ok) throw new Error("Invalid credentials");
      return r.json();
    }),

  // Generic CRUD
  getAll: (resource: string) => adminFetch(`/api/admin/${resource}`),
  create: (resource: string, data: any) =>
    adminFetch(`/api/admin/${resource}`, { method: "POST", body: JSON.stringify(data) }),
  update: (resource: string, id: number, data: any) =>
    adminFetch(`/api/admin/${resource}/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (resource: string, id: number) =>
    adminFetch(`/api/admin/${resource}/${id}`, { method: "DELETE" }),
  markRead: (id: number) =>
    adminFetch(`/api/admin/contact-submissions/${id}/read`, { method: "PUT" }),
};