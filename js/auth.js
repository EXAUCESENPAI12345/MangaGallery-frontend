/*
==================================
MANGA GALLERY
AUTH CLIENT
==================================
*/


/*
==================================
LOGIN
==================================
*/

async function login(

    username,

    password

) {

    const response = await apiPost(

        "/auth/login",

        {

            username,

            password

        }

    );

    if (

        response.access_token &&

        response.refresh_token

    ) {

        saveTokens(

            response.access_token,

            response.refresh_token

        );

        return true;

    }

    return false;

}


/*
==================================
CURRENT USER
==================================
*/

async function getCurrentUser() {

    return await apiGet(

        "/auth/me"

    );

}


/*
==================================
CHECK LOGIN
==================================
*/

function isAuthenticated() {

    return (

        getAccessToken() !== null

    );

}


/*
==================================
REQUIRE AUTH
==================================
*/

async function requireAuthentication() {

    if (

        !isAuthenticated()

    ) {

        logout();

        return;

    }

    const online = await apiHealth();

    if (

        !online

    ) {

        console.error(

            "Serveur indisponible."

        );

        return;

    }

}

/*
==================================
VERIFY SESSION
==================================
*/

async function verifySession() {

    if (!getAccessToken()) {

        logout();

        return false;

    }

    try {

        await getCurrentUser();

        return true;

    } catch (error) {

        const refreshed = await refreshAccessToken();

        if (!refreshed) {

            logout();

            return false;

        }

        return true;

    }

}


/*
==================================
LOAD CURRENT USER
==================================
*/

async function loadCurrentUser() {

    const user = await getCurrentUser();

    if (!user) {

        return null;

    }

    return user;

}


/*
==================================
AUTO REFRESH TOKEN
==================================
*/

function startTokenRefresh() {

    setInterval(

        async () => {

            if (

                getRefreshToken()

            ) {

                await refreshAccessToken();

            }

        },

        1000 * 60 * 10

    );

}


/*
==================================
SECURE LOGOUT
==================================
*/

async function secureLogout() {

    try {

        await apiPost(

            "/auth/logout",

            {}

        );

    } catch (error) {

        console.error(

            error

        );

    }

    logout();

}

/*
==================================
CHECK ROLE
==================================
*/

function hasRole(

    user,

    roles

) {

    if (

        !user ||

        !user.role

    ) {

        return false;

    }

    return roles.includes(

        user.role.name

    );

}


/*
==================================
PROTECT PAGE
==================================
*/

async function protectPage(

    roles = []

) {

    const validSession = await verifySession();

    if (

        !validSession

    ) {

        return;

    }

    if (

        roles.length === 0

    ) {

        return;

    }

    const user = await loadCurrentUser();

    if (

        !hasRole(

            user,

            roles

        )

    ) {

        window.location.href =

            "403.html";

    }

}


/*
==================================
INITIALIZE AUTH
==================================
*/

async function initializeAuth() {

    if (

        !isAuthenticated()

    ) {

        logout();

        return;

    }

    const validSession = await verifySession();

    if (

        !validSession

    ) {

        return;

    }

    startTokenRefresh();

}


/*
==================================
AUTO START
==================================
*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        initializeAuth();

    }

);