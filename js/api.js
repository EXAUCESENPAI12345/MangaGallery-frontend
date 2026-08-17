/*
==================================
MANGA GALLERY
PUBLIC API CLIENT
==================================

Backend:
https://mangagallery-backend.onrender.com

Public frontend does not require an account.
JWT helpers are kept only for future authenticated features.
*/

const API_BASE_URL =
    "https://mangagallery-backend.onrender.com/api";

function getAccessToken() {
    return localStorage.getItem("access_token") || "";
}

function getRefreshToken() {
    return localStorage.getItem("refresh_token") || "";
}

function saveTokens(accessToken, refreshToken) {
    if (accessToken) localStorage.setItem("access_token", accessToken);
    if (refreshToken) localStorage.setItem("refresh_token", refreshToken);
}

function clearTokens() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
}

function buildUrl(endpoint, params = {}) {
    const clean = String(endpoint || "").replace(/^\/+/, "");
    const url = new URL(`${API_BASE_URL.replace(/\/+$/, "")}/${clean}`);
    Object.entries(params || {}).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
            url.searchParams.set(key, value);
        }
    });
    return url.toString();
}

async function apiRequest(endpoint, options = {}, params = {}) {
    const headers = {
        Accept: "application/json",
        ...(options.headers || {})
    };

    const hasJsonBody =
        options.body !== undefined &&
        !(options.body instanceof FormData);

    if (hasJsonBody) {
        headers["Content-Type"] = "application/json";
    }

    const token = getAccessToken();
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(buildUrl(endpoint, params), {
        ...options,
        headers
    });

    let body = null;
    try {
        body = await response.json();
    } catch (_) {
        body = null;
    }

    if (!response.ok) {
        const message =
            body?.message ||
            body?.error?.message ||
            body?.error ||
            `Erreur API (${response.status})`;

        throw new Error(message);
    }

    return body;
}

async function apiGet(endpoint, params = {}) {
    return apiRequest(endpoint, { method: "GET" }, params);
}

async function apiPost(endpoint, data) {
    return apiRequest(
        endpoint,
        {
            method: "POST",
            body: data instanceof FormData ? data : JSON.stringify(data ?? {})
        }
    );
}

async function apiPut(endpoint, data) {
    return apiRequest(
        endpoint,
        {
            method: "PUT",
            body: data instanceof FormData ? data : JSON.stringify(data ?? {})
        }
    );
}

async function apiPatch(endpoint, data) {
    return apiRequest(
        endpoint,
        {
            method: "PATCH",
            body: data instanceof FormData ? data : JSON.stringify(data ?? {})
        }
    );
}

async function apiDelete(endpoint) {
    return apiRequest(endpoint, { method: "DELETE" });
}

async function apiHealth() {
    try {
        const response = await fetch(
            "https://mangagallery-backend.onrender.com/health"
        );
        return response.ok;
    } catch (_) {
        return false;
    }
}

/*
Normalise les réponses des routes publiques:
- []
- {items: [...]}
- {data: [...]}
- {data: {items: [...]}}
*/
function extractItems(payload) {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.items)) return payload.items;
    if (Array.isArray(payload?.results)) return payload.results;
    if (Array.isArray(payload?.data)) return payload.data;
    if (Array.isArray(payload?.data?.items)) return payload.data.items;
    if (Array.isArray(payload?.data?.results)) return payload.data.results;
    return [];
}

function extractObject(payload) {
    if (payload?.data && typeof payload.data === "object" && !Array.isArray(payload.data)) {
        return payload.data;
    }
    return payload || {};
}

/*
Compatibility helpers:
certaines anciennes pages utilisaient response.items.
*/
window.MANGA_GALLERY_API = {
    baseUrl: API_BASE_URL,
    get: apiGet,
    post: apiPost,
    put: apiPut,
    patch: apiPatch,
    delete: apiDelete
};

window.api = window.MANGA_GALLERY_API;

window.apiGet = apiGet;
window.apiPost = apiPost;
window.apiPut = apiPut;
window.apiPatch = apiPatch;
window.apiDelete = apiDelete;

window.getAccessToken = getAccessToken;
window.getRefreshToken = getRefreshToken;
window.saveTokens = saveTokens;
window.clearTokens = clearTokens;
window.apiHealth = apiHealth;
window.extractItems = extractItems;
window.extractObject = extractObject;
