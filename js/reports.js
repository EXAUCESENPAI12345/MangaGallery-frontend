/*
==================================
MANGA GALLERY
REPORTS
==================================
*/


/*
==================================
LOAD REPORTS
==================================
*/

async function loadReports(

    page = 1

) {

    const response = await apiGet(

        `/reports?page=${page}`

    );

    renderReports(

        response.items

    );

    renderPagination(

        response.pagination

    );

}


/*
==================================
LOAD REPORT
==================================
*/

async function loadReport(

    reportId

) {

    return await apiGet(

        `/reports/${reportId}`

    );

}


/*
==================================
SEARCH REPORTS
==================================
*/

async function searchReports(

    keyword

) {

    const response = await apiGet(

        `/reports/search?q=${encodeURIComponent(keyword)}`

    );

    renderReports(

        response.items

    );

}


/*
==================================
LOAD REPORT STATISTICS
==================================
*/

async function loadReportStatistics() {

    const statistics = await apiGet(

        "/reports/statistics"

    );

    updateReportStatistics(

        statistics

    );

}


/*
==================================
LOAD PENDING REPORTS
==================================
*/

async function loadPendingReports() {

    const reports = await apiGet(

        "/reports/pending"

    );

    renderPendingReports(

        reports

    );

}

/*
==================================
APPROVE REPORT
==================================
*/

async function approveReport(

    reportId

) {

    return await apiPatch(

        `/reports/${reportId}/approve`

    );

}


/*
==================================
REJECT REPORT
==================================
*/

async function rejectReport(

    reportId

) {

    return await apiPatch(

        `/reports/${reportId}/reject`

    );

}


/*
==================================
DELETE REPORT
==================================
*/

async function deleteReport(

    reportId

) {

    return await apiDelete(

        `/reports/${reportId}`

    );

}


/*
==================================
UPDATE REPORT
==================================
*/

async function updateReport(

    reportId,

    data

) {

    return await apiPut(

        `/reports/${reportId}`,

        data

    );

}


/*
==================================
SAVE REPORT
==================================
*/

async function saveReport(

    reportId,

    data

) {

    return await updateReport(

        reportId,

        data

    );

}

/*
==================================
REFRESH REPORTS
==================================
*/

async function refreshReports() {

    await Promise.all([

        loadReports(),

        loadReportStatistics(),

        loadPendingReports()

    ]);

}


/*
==================================
HANDLE ERROR
==================================
*/

function handleReportError(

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
INITIALIZE REPORTS
==================================
*/

async function initializeReports() {

    try {

        await refreshReports();

    }

    catch (

        error

    ) {

        handleReportError(

            error

        );

    }

}


/*
==================================
AUTO REFRESH
==================================
*/

function startReportRefresh() {

    setInterval(

        refreshReports,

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

        await initializeReports();

        startReportRefresh();

    }

);