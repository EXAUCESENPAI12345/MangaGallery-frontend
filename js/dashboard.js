/*
==================================
MANGA GALLERY
DASHBOARD
==================================
*/


/*
==================================
LOAD STATISTICS
==================================
*/

async function loadStatistics() {

    const statistics = await apiGet(

        "/dashboard/statistics"

    );

    updateStatistics(

        statistics

    );

}


/*
==================================
UPDATE STATISTICS
==================================
*/

function updateStatistics(

    data

) {

    document.getElementById(

        "totalMangas"

    ).textContent =

        data.total_mangas;

    document.getElementById(

        "totalChapters"

    ).textContent =

        data.total_chapters;

    document.getElementById(

        "totalUsers"

    ).textContent =

        data.total_users;

    document.getElementById(

        "totalComments"

    ).textContent =

        data.total_comments;

    document.getElementById(

        "totalReports"

    ).textContent =

        data.total_reports;

}


/*
==================================
LOAD RECENT ACTIVITY
==================================
*/

async function loadRecentActivity() {

    const activities = await apiGet(

        "/dashboard/activity"

    );

    renderRecentActivity(

        activities

    );

}


/*
==================================
LOAD NOTIFICATIONS
==================================
*/

async function loadNotifications() {

    const notifications = await apiGet(

        "/notifications"

    );

    renderNotifications(

        notifications

    );

}

/*
==================================
LOAD CHARTS
==================================
*/

async function loadCharts() {

    const charts = await apiGet(

        "/dashboard/charts"

    );

    renderCharts(

        charts

    );

}


/*
==================================
REAL TIME STATISTICS
==================================
*/

async function refreshDashboard() {

    await Promise.all([

        loadStatistics(),

        loadRecentActivity(),

        loadNotifications(),

        loadCharts(),

        loadLatestUsers(),

        loadLatestMangas()

    ]);

}


/*
==================================
LATEST USERS
==================================
*/

async function loadLatestUsers() {

    const users = await apiGet(

        "/users/latest"

    );

    renderLatestUsers(

        users

    );

}


/*
==================================
LATEST MANGAS
==================================
*/

async function loadLatestMangas() {

    const mangas = await apiGet(

        "/mangas/latest"

    );

    renderLatestMangas(

        mangas

    );

}


/*
==================================
AUTO REFRESH
==================================
*/

function startDashboardRefresh() {

    setInterval(

        refreshDashboard,

        60000

    );

}

/*
==================================
INITIALIZE DASHBOARD
==================================
*/

async function initializeDashboard() {

    try {

        await refreshDashboard();

        startDashboardRefresh();

    } catch (error) {

        console.error(

            error

        );

        showDashboardError(

            error.message

        );

    }

}


/*
==================================
SERVER STATUS
==================================
*/

async function checkServerStatus() {

    const online = await apiHealth();

    const indicator = document.getElementById(

        "serverStatus"

    );

    if (!indicator) {

        return;

    }

    indicator.textContent = online

        ? "En ligne"

        : "Hors ligne";

    indicator.className = online

        ? "status-online"

        : "status-offline";

}


/*
==================================
DASHBOARD ERROR
==================================
*/

function showDashboardError(

    message

) {

    const container = document.getElementById(

        "dashboardError"

    );

    if (!container) {

        return;

    }

    container.textContent = message;

    container.style.display = "block";

}


/*
==================================
AUTO START
==================================
*/

document.addEventListener(

    "DOMContentLoaded",

    async () => {

        await checkServerStatus();

        await initializeDashboard();

    }

);