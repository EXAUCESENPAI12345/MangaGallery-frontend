/*
==================================
MANGA GALLERY
SYSTEM
==================================
*/


/*
==================================
LOAD SYSTEM INFO
==================================
*/

async function loadSystemInfo() {

    const information = await apiGet(

        "/system/info"

    );

    renderSystemInfo(

        information

    );

}


/*
==================================
SERVER STATUS
==================================
*/

async function loadServerStatus() {

    const status = await apiGet(

        "/system/status"

    );

    renderServerStatus(

        status

    );

}


/*
==================================
DATABASE STATUS
==================================
*/

async function loadDatabaseStatus() {

    const database = await apiGet(

        "/system/database"

    );

    renderDatabaseStatus(

        database

    );

}


/*
==================================
SYSTEM STATISTICS
==================================
*/

async function loadSystemStatistics() {

    const statistics = await apiGet(

        "/system/statistics"

    );

    updateSystemStatistics(

        statistics

    );

}

/*
==================================
CLEAR CACHE
==================================
*/

async function clearCache() {

    return await apiPost(

        "/system/cache/clear",

        {}

    );

}


/*
==================================
OPTIMIZE DATABASE
==================================
*/

async function optimizeDatabase() {

    return await apiPost(

        "/system/database/optimize",

        {}

    );

}


/*
==================================
CREATE BACKUP
==================================
*/

async function createBackup() {

    return await apiPost(

        "/system/backup/create",

        {}

    );

}


/*
==================================
RESTORE BACKUP
==================================
*/

async function restoreBackup(

    backupId

) {

    return await apiPost(

        "/system/backup/restore",

        {

            backup_id: backupId

        }

    );

}


/*
==================================
RESTART SERVICES
==================================
*/

async function restartServices() {

    return await apiPost(

        "/system/restart",

        {}

    );

}

/*
==================================
REFRESH SYSTEM
==================================
*/

async function refreshSystem() {

    await Promise.all([

        loadSystemInfo(),

        loadServerStatus(),

        loadDatabaseStatus(),

        loadSystemStatistics()

    ]);

}


/*
==================================
HANDLE ERROR
==================================
*/

function handleSystemError(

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

            "Une erreur système est survenue.",

            "error"

        );

    }

}


/*
==================================
INITIALIZE SYSTEM
==================================
*/

async function initializeSystem() {

    try {

        await refreshSystem();

    }

    catch (

        error

    ) {

        handleSystemError(

            error

        );

    }

}


/*
==================================
AUTO REFRESH
==================================
*/

function startSystemRefresh() {

    setInterval(

        refreshSystem,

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

        await initializeSystem();

        startSystemRefresh();

    }

);