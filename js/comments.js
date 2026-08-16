/*
==================================
MANGA GALLERY
COMMENTS
==================================
*/


/*
==================================
LOAD COMMENTS
==================================
*/

async function loadComments(

    page = 1

) {

    const response = await apiGet(

        `/comments?page=${page}`

    );

    renderComments(

        response.items

    );

    renderPagination(

        response.pagination

    );

}


/*
==================================
LOAD COMMENT
==================================
*/

async function loadComment(

    commentId

) {

    return await apiGet(

        `/comments/${commentId}`

    );

}


/*
==================================
SEARCH COMMENTS
==================================
*/

async function searchComments(

    keyword

) {

    const response = await apiGet(

        `/comments/search?q=${encodeURIComponent(keyword)}`

    );

    renderComments(

        response.items

    );

}


/*
==================================
LOAD COMMENT STATISTICS
==================================
*/

async function loadCommentStatistics() {

    const statistics = await apiGet(

        "/comments/statistics"

    );

    updateCommentStatistics(

        statistics

    );

}


/*
==================================
LOAD REPORTED COMMENTS
==================================
*/

async function loadReportedComments() {

    const comments = await apiGet(

        "/comments/reported"

    );

    renderReportedComments(

        comments

    );

}

/*
==================================
APPROVE COMMENT
==================================
*/

async function approveComment(

    commentId

) {

    return await apiPatch(

        `/comments/${commentId}/approve`

    );

}


/*
==================================
HIDE COMMENT
==================================
*/

async function hideComment(

    commentId

) {

    return await apiPatch(

        `/comments/${commentId}/hide`

    );

}


/*
==================================
DELETE COMMENT
==================================
*/

async function deleteComment(

    commentId

) {

    return await apiDelete(

        `/comments/${commentId}`

    );

}


/*
==================================
HANDLE REPORT
==================================
*/

async function handleCommentReport(

    commentId,

    action

) {

    return await apiPatch(

        `/comments/${commentId}/report`,

        {

            action

        }

    );

}


/*
==================================
SAVE COMMENT
==================================
*/

async function saveComment(

    commentId,

    data

) {

    return await apiPut(

        `/comments/${commentId}`,

        data

    );

}

/*
==================================
REFRESH COMMENTS
==================================
*/

async function refreshComments() {

    await Promise.all([

        loadComments(),

        loadCommentStatistics(),

        loadReportedComments()

    ]);

}


/*
==================================
HANDLE ERROR
==================================
*/

function handleCommentError(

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
INITIALIZE COMMENTS
==================================
*/

async function initializeComments() {

    try {

        await refreshComments();

    }

    catch (

        error

    ) {

        handleCommentError(

            error

        );

    }

}


/*
==================================
AUTO REFRESH
==================================
*/

function startCommentRefresh() {

    setInterval(

        refreshComments,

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

        await initializeComments();

        startCommentRefresh();

    }

);