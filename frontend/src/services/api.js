const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://10.37.55.58:9080";
export async function apiRequest(path, options = {}) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers: {
            ...(options.body instanceof FormData
                ? {}
                : { "Content-Type": "application/json" }),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        },
    });

    const contentType = response.headers.get("content-type");

    const data = response.status === 204
        ? null
        : contentType?.includes("application/json")
            ? await response.json()
            : await response.text();

    if (!response.ok) {
        throw new Error(
            typeof data === "object" && data?.detail
                ? data.detail
                : typeof data === "object" && data?.message
                    ? data.message
                    : typeof data === "string" && data
                        ? data
                        : "API request failed"
        );
    }

    return data;
}

