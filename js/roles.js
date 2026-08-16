/*
==================================
MANGA GALLERY
ROLES
==================================
*/


/*
==================================
LOAD ROLES
==================================
*/

async function loadRoles(

    page = 1

) {

    const response = await apiGet(

        `/roles?page=${page}`

    );

    renderRoles(

        response.items

    );

    renderPagination(

        response.pagination

    );

}


/*
==================================
LOAD ROLE
==================================
*/

async function loadRole(

    roleId

) {

    return await apiGet(

        `/roles/${roleId}`

    );

}


/*
==================================
SEARCH ROLES
==================================
*/

async function searchRoles(

    keyword

) {

    const response = await apiGet(

        `/roles/search?q=${encodeURIComponent(keyword)}`

    );

    renderRoles(

        response.items

    );

}


/*
==================================
LOAD ROLE STATISTICS
==================================
*/

async function loadRoleStatistics() {

    const statistics = await apiGet(

        "/roles/statistics"

    );

    updateRoleStatistics(

        statistics

    );

}


/*
==================================
LOAD PERMISSIONS
==================================
*/

async function loadPermissions() {

    const permissions = await apiGet(

        "/roles/permissions"

    );

    renderPermissions(

        permissions

    );

}

/*
==================================
CREATE ROLE
==================================
*/

async function createRole(

    data

) {

    return await apiPost(

        "/roles",

        data

    );

}


/*
==================================
UPDATE ROLE
==================================
*/

async function updateRole(

    roleId,

    data

) {

    return await apiPut(

        `/roles/${roleId}`,

        data

    );

}


/*
==================================
DELETE ROLE
==================================
*/

async function deleteRole(

    roleId

) {

    return await apiDelete(

        `/roles/${roleId}`

    );

}


/*
==================================
UPDATE PERMISSIONS
==================================
*/

async function updateRolePermissions(

    roleId,

    permissions

) {

    return await apiPatch(

        `/roles/${roleId}/permissions`,

        {

            permissions

        }

    );

}


/*
==================================
ASSIGN ROLE
==================================
*/

async function assignUserRole(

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
REFRESH ROLES
==================================
*/

async function refreshRoles() {

    await Promise.all([

        loadRoles(),

        loadRoleStatistics(),

        loadPermissions()

    ]);

}


/*
==================================
HANDLE ERROR
==================================
*/

function handleRoleError(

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
INITIALIZE ROLES
==================================
*/

async function initializeRoles() {

    try {

        await refreshRoles();

    }

    catch (

        error

    ) {

        handleRoleError(

            error

        );

    }

}


/*
==================================
AUTO REFRESH
==================================
*/

function startRoleRefresh() {

    setInterval(

        refreshRoles,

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

        await initializeRoles();

        startRoleRefresh();

    }

);