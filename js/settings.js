/*
==================================
MANGA GALLERY
SETTINGS
==================================
*/


/*
==================================
LOAD SETTINGS
==================================
*/

async function loadSettings() {

    const settings = await apiGet(

        "/settings"

    );

    renderSettings(

        settings

    );

}


/*
==================================
LOAD TELEGRAM SETTINGS
==================================
*/

async function loadTelegramSettings() {

    const settings = await apiGet(

        "/settings/telegram"

    );

    renderTelegramSettings(

        settings

    );

}


/*
==================================
LOAD APPLICATION SETTINGS
==================================
*/

async function loadApplicationSettings() {

    const settings = await apiGet(

        "/settings/application"

    );

    renderApplicationSettings(

        settings

    );

}


/*
==================================
LOAD SETTINGS STATISTICS
==================================
*/

async function loadSettingsStatistics() {

    const statistics = await apiGet(

        "/settings/statistics"

    );

    updateSettingsStatistics(

        statistics

    );

}

/*
==================================
UPDATE SETTINGS
==================================
*/

async function updateSettings(

    data

) {

    return await apiPut(

        "/settings",

        data

    );

}


/*
==================================
UPDATE TELEGRAM
==================================
*/

async function updateTelegramSettings(

    data

) {

    return await apiPut(

        "/settings/telegram",

        data

    );

}


/*
==================================
UPDATE URLS
==================================
*/

async function updateUrls(

    miniAppUrl,

    backendUrl

) {

    return await apiPatch(

        "/settings/urls",

        {

            mini_app_url: miniAppUrl,

            backend_url: backendUrl

        }

    );

}


/*
==================================
UPDATE LANGUAGE
==================================
*/

async function updateLanguage(

    language

) {

    return await apiPatch(

        "/settings/language",

        {

            language

        }

    );

}


/*
==================================
MAINTENANCE MODE
==================================
*/

async function setMaintenanceMode(

    enabled

) {

    return await apiPatch(

        "/settings/maintenance",

        {

            enabled

        }

    );

}

/*
==================================
REFRESH SETTINGS
==================================
*/

async function refreshSettings() {

    await Promise.all([

        loadSettings(),

        loadTelegramSettings(),

        loadApplicationSettings(),

        loadSettingsStatistics()

    ]);

}


/*
==================================
HANDLE ERROR
==================================
*/

function handleSettingsError(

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
INITIALIZE SETTINGS
==================================
*/

async function initializeSettings() {

    try {

        await refreshSettings();

    }

    catch (

        error

    ) {

        handleSettingsError(

            error

        );

    }

}


/*
==================================
AUTO REFRESH
==================================
*/

function startSettingsRefresh() {

    setInterval(

        refreshSettings,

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

        await initializeSettings();

        startSettingsRefresh();

    }

);