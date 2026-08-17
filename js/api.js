/*
==================================
MANGA GALLERY
API CLIENT
==================================
*/

const API_BASE_URL =
    window.location.hostname === "localhost"
        ? "http://127.0.0.1:5000/api"
        : "https://mangagallery-backend.onrender.com/api";


/*
==================================
TOKEN
==================================
*/

function getAccessToken() {

    return localStorage.getItem(
        "access_token"
    );

}


function getRefreshToken() {

    return localStorage.getItem(
        "refresh_token"
    );

}


function saveTokens(

    accessToken,

    refreshToken

) {

    if (accessToken) {

        localStorage.setItem(

            "access_token",

            accessToken

        );

    }

    if (refreshToken) {

        localStorage.setItem(

            "refresh_token",

            refreshToken

        );

    }

}


function clearTokens() {

    localStorage.removeItem(

        "access_token"

    );

    localStorage.removeItem(

        "refresh_token"

    );

}


/*
==================================
HEADERS
==================================
*/

function getHeaders(

    contentType = true

) {

    const headers = {};

    if (contentType) {

        headers["Content-Type"] =
            "application/json";

    }

    const token = getAccessToken();

    if (token) {

        headers["Authorization"] =
            `Bearer ${token}`;

    }

    return headers;

}


/*
==================================
API REQUEST
==================================
*/

async function apiRequest(

    endpoint,

    options = {}

) {

    const response = await fetch(

        API_BASE_URL + endpoint,

        {

            ...options,

            headers: {

                ...getHeaders(

                    !(options.body instanceof FormData)

                ),

                ...(options.headers || {})

            }

        }

    );

    return response;

}

/*
==================================
GET
==================================
*/

async function apiGet(

    endpoint

) {

    const response = await apiRequest(

        endpoint,

        {

            method: "GET"

        }

    );

    return await response.json();

}


/*
==================================
POST
==================================
*/

async function apiPost(

    endpoint,

    data

) {

    const response = await apiRequest(

        endpoint,

        {

            method: "POST",

            body: data instanceof FormData

                ? data

                : JSON.stringify(

                    data

                )

        }

    );

    return await response.json();

}


/*
==================================
PUT
==================================
*/

async function apiPut(

    endpoint,

    data

) {

    const response = await apiRequest(

        endpoint,

        {

            method: "PUT",

            body: JSON.stringify(

                data

            )

        }

    );

    return await response.json();

}


/*
==================================
PATCH
==================================
*/

async function apiPatch(

    endpoint,

    data

) {

    const response = await apiRequest(

        endpoint,

        {

            method: "PATCH",

            body: JSON.stringify(

                data

            )

        }

    );

    return await response.json();

}


/*
==================================
DELETE
==================================
*/

async function apiDelete(

    endpoint

) {

    const response = await apiRequest(

        endpoint,

        {

            method: "DELETE"

        }

    );

    return await response.json();

}

/*
==================================
REFRESH TOKEN
==================================
*/

async function refreshAccessToken() {

    const refreshToken = getRefreshToken();

    if (!refreshToken) {

        clearTokens();

        window.location.href = "login.html";

        return false;

    }

    try {

        const response = await fetch(

            API_BASE_URL + "/auth/refresh",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    refresh_token: refreshToken

                })

            }

        );

        if (!response.ok) {

            clearTokens();

            window.location.href = "login.html";

            return false;

        }

        const data = await response.json();

        saveTokens(

            data.access_token,

            data.refresh_token

        );

        return true;

    } catch (error) {

        console.error(error);

        return false;

    }

}


/*
==================================
CHECK RESPONSE
==================================
*/

async function handleResponse(

    response

) {

    if (response.status === 401) {

        const refreshed = await refreshAccessToken();

        if (!refreshed) {

            clearTokens();

            window.location.href = "login.html";

        }

    }

    if (!response.ok) {

        let error = {

            message: "Erreur serveur"

        };

        try {

            error = await response.json();

        } catch (_) {}

        throw new Error(

            error.message ||

            "Erreur inconnue"

        );

    }

    return await response.json();

}


/*
==================================
SERVER STATUS
==================================
*/

async function apiHealth() {

    try {

        const response = await fetch(

            API_BASE_URL +

            "/system/status"

        );

        return response.ok;

    } catch (error) {

        return false;

    }

}


/*
==================================
LOGOUT
==================================
*/

function logout() {

    clearTokens();

    window.location.href =

        "login.html";

}