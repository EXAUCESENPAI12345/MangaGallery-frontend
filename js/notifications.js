/*
==================================
MANGA GALLERY
NOTIFICATIONS
==================================
*/


/*
==================================
LOAD NOTIFICATIONS
==================================
*/

async function loadNotifications(

    page = 1

) {

    const response = await apiGet(

        `/notifications?page=${page}`

    );

    renderNotifications(

        response.items

    );

    renderPagination(

        response.pagination

    );

}


/*
==================================
LOAD NOTIFICATION
==================================
*/

async function loadNotification(

    notificationId

) {

    return await apiGet(

        `/notifications/${notificationId}`

    );

}


/*
==================================
LOAD USER NOTIFICATIONS
==================================
*/

async function loadUserNotifications(

    userId

) {

    const notifications = await apiGet(

        `/users/${userId}/notifications`

    );

    renderUserNotifications(

        notifications

    );

}


/*
==================================
LOAD GLOBAL NOTIFICATIONS
==================================
*/

async function loadGlobalNotifications() {

    const notifications = await apiGet(

        "/notifications/global"

    );

    renderGlobalNotifications(

        notifications

    );

}


/*
==================================
LOAD NOTIFICATION STATISTICS
==================================
*/

async function loadNotificationStatistics() {

    const statistics = await apiGet(

        "/notifications/statistics"

    );

    updateNotificationStatistics(

        statistics

    );

}

/*
==================================
CREATE NOTIFICATION
==================================
*/

async function createNotification(

    data

) {

    return await apiPost(

        "/notifications",

        data

    );

}


/*
==================================
MARK AS READ
==================================
*/

async function markNotificationAsRead(

    notificationId

) {

    return await apiPatch(

        `/notifications/${notificationId}/read`

    );

}


/*
==================================
DELETE NOTIFICATION
==================================
*/

async function deleteNotification(

    notificationId

) {

    return await apiDelete(

        `/notifications/${notificationId}`

    );

}


/*
==================================
UPDATE NOTIFICATION
==================================
*/

async function updateNotification(

    notificationId,

    data

) {

    return await apiPut(

        `/notifications/${notificationId}`,

        data

    );

}


/*
==================================
SAVE NOTIFICATION
==================================
*/

async function saveNotification(

    notificationId,

    data

) {

    return await updateNotification(

        notificationId,

        data

    );

}

/*
==================================
REFRESH NOTIFICATIONS
==================================
*/

async function refreshNotifications() {

    await Promise.all([

        loadNotifications(),

        loadNotificationStatistics(),

        loadGlobalNotifications()

    ]);

}


/*
==================================
HANDLE ERROR
==================================
*/

function handleNotificationError(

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
INITIALIZE NOTIFICATIONS
==================================
*/

async function initializeNotifications() {

    try {

        await refreshNotifications();

    }

    catch (

        error

    ) {

        handleNotificationError(

            error

        );

    }

}


/*
==================================
AUTO REFRESH
==================================
*/

function startNotificationRefresh() {

    setInterval(

        refreshNotifications,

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

        await initializeNotifications();

        startNotificationRefresh();

    }

);