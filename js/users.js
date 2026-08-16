/*
==================================
REFRESH USERS
==================================
*/

async function refreshUsers() {

    await Promise.all([

        loadUsers(),

        loadUserStatistics()

    ]);

}


/*
==================================
HANDLE ERROR
==================================
*/

function handleUserError(

    error

) {

    console.error(

        error

    );

    if (

        typeof showToast === "function"

    ) {

        showToast(

            error.message ||

            "Une erreur est survenue.",

            "error"

        );

    }

}


/*
==================================
INITIALIZE USERS
==================================
*/

async function initializeUsers() {

    try {

        await refreshUsers();

    }

    catch (

        error

    ) {

        handleUserError(

            error

        );

    }

}


/*
==================================
AUTO REFRESH
==================================
*/

function startUserRefresh() {

    setInterval(

        refreshUsers,

        60000

    );

}


/*
==================================
AUTO START
==================================
*/

document.addEventListener(

    "DOMContentLoaded",

    async () => {

        await initializeUsers();

        startUserRefresh();

    }

);/*
==================================
MANGA GALLERY
USERS
==================================
*/


/*
==================================
LOAD USERS
==================================
*/

async function loadUsers(

    page = 1

) {

    const response = await apiGet(

        `/users?page=${page}`

    );

    renderUsers(

        response.items

    );

    renderPagination(

        response.pagination

    );

}


/*
==================================
LOAD USER
==================================
*/

async function loadUser(

    userId

) {

    return await apiGet(

        `/users/${userId}`

    );

}


/*
==================================
SEARCH USERS
==================================
*/

async function searchUsers(

    keyword

) {

    const response = await apiGet(

        `/users/search?q=${encodeURIComponent(keyword)}`

    );

    renderUsers(

        response.items

    );

}


/*
==================================
LOAD USER STATISTICS
==================================
*/

async function loadUserStatistics() {

    const statistics = await apiGet(

        "/users/statistics"

    );

    updateUserStatistics(

        statistics

    );

}


/*
==================================
LOAD USER PROFILE
==================================
*/

async function loadUserProfile(

    userId

) {

    const profile = await apiGet(

        `/users/${userId}/profile`

    );

    renderUserProfile(

        profile

    );

}

/*
==================================
UPDATE USER
==================================
*/

async function updateUser(

    userId,

    data

) {

    return await apiPut(

        `/users/${userId}`,

        data

    );

}


/*
==================================
SUSPEND USER
==================================
*/

async function suspendUser(

    userId

) {

    return await apiPatch(

        `/users/${userId}/suspend`

    );

}


/*
==================================
ACTIVATE USER
==================================
*/

async function activateUser(

    userId

) {

    return await apiPatch(

        `/users/${userId}/activate`

    );

}


/*
==================================
ASSIGN ROLE
==================================
*/

async function assignRole(

    userId,

    roleId

) {

    return await apiPatch(

        `/users/${userId}/role`,

        {

            role_id: roleId

        }

    );

}


/*
==================================
SAVE USER
==================================
*/

async function saveUser(

    form,

    userId

) {

    const formData = new FormData(

        form

    );

    return await updateUser(

        userId,

        formData

    );

}