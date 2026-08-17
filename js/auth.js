/*
==================================
MANGA GALLERY
AUTH COMPATIBILITY
==================================

Public frontend does not require an account.
*/

async function login(email, password) {
    const response = await apiPost("/auth/login", { email, password });
    const data = extractObject(response);
    if (data.access_token) {
        saveTokens(data.access_token, data.refresh_token);
        return true;
    }
    return false;
}

async function getCurrentUser() {
    return extractObject(await apiGet("/auth/me")).user || null;
}

function isAuthenticated() {
    return !!getAccessToken();
}

async function verifySession() {
    if (!isAuthenticated()) return false;
    try {
        await getCurrentUser();
        return true;
    } catch (_) {
        return false;
    }
}

function logout() {
    clearTokens();
    location.href = "index.html";
}

async function secureLogout() {
    try { await apiPost("/auth/logout", {}); } catch (_) {}
    logout();
}

window.login = login;
window.getCurrentUser = getCurrentUser;
window.isAuthenticated = isAuthenticated;
window.verifySession = verifySession;
window.secureLogout = secureLogout;
