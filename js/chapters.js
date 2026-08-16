/*
==================================
MANGA GALLERY
CHAPTERS
==================================
*/


/*
==================================
LOAD CHAPTERS
==================================
*/

async function loadChapters(

    mangaId,

    page = 1

) {

    const response = await apiGet(

        `/chapters?manga_id=${mangaId}&page=${page}`

    );

    renderChapters(

        response.items

    );

    renderPagination(

        response.pagination

    );

}


/*
==================================
LOAD ONE CHAPTER
==================================
*/

async function loadChapter(

    chapterId

) {

    return await apiGet(

        `/chapters/${chapterId}`

    );

}


/*
==================================
SEARCH CHAPTERS
==================================
*/

async function searchChapters(

    keyword

) {

    const response = await apiGet(

        `/chapters/search?q=${encodeURIComponent(keyword)}`

    );

    renderChapters(

        response.items

    );

}


/*
==================================
LOAD CHAPTER STATISTICS
==================================
*/

async function loadChapterStatistics() {

    const statistics = await apiGet(

        "/chapters/statistics"

    );

    updateChapterStatistics(

        statistics

    );

}


/*
==================================
LOAD CHAPTER PAGES
==================================
*/

async function loadChapterPages(

    chapterId

) {

    const pages = await apiGet(

        `/chapters/${chapterId}/pages`

    );

    renderChapterPages(

        pages

    );

}

/*
==================================
CREATE CHAPTER
==================================
*/

async function createChapter(

    data

) {

    return await apiPost(

        "/chapters",

        data

    );

}


/*
==================================
UPDATE CHAPTER
==================================
*/

async function updateChapter(

    chapterId,

    data

) {

    return await apiPut(

        `/chapters/${chapterId}`,

        data

    );

}


/*
==================================
DELETE CHAPTER
==================================
*/

async function deleteChapter(

    chapterId

) {

    return await apiDelete(

        `/chapters/${chapterId}`

    );

}


/*
==================================
UPLOAD CHAPTER PAGES
==================================
*/

async function uploadChapterPages(

    chapterId,

    files

) {

    const formData = new FormData();

    for (

        const file of files

    ) {

        formData.append(

            "pages",

            file

        );

    }

    return await apiPost(

        `/chapters/${chapterId}/pages`,

        formData

    );

}


/*
==================================
SAVE CHAPTER
==================================
*/

async function saveChapter(

    form,

    chapterId = null

) {

    const formData = new FormData(

        form

    );

    if (

        chapterId

    ) {

        return await updateChapter(

            chapterId,

            formData

        );

    }

    return await createChapter(

        formData

    );

}

/*
==================================
PREVIEW CHAPTER
==================================
*/

function previewChapterPages(

    files

) {

    renderChapterPreview(

        files

    );

}


/*
==================================
REFRESH CHAPTERS
==================================
*/

async function refreshChapters(

    mangaId

) {

    await Promise.all([

        loadChapters(

            mangaId

        ),

        loadChapterStatistics()

    ]);

}


/*
==================================
HANDLE ERROR
==================================
*/

function handleChapterError(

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
INITIALIZE CHAPTERS
==================================
*/

async function initializeChapters(

    mangaId

) {

    try {

        await refreshChapters(

            mangaId

        );

    }

    catch (

        error

    ) {

        handleChapterError(

            error

        );

    }

}


/*
==================================
AUTO REFRESH
==================================
*/

function startChapterRefresh(

    mangaId

) {

    setInterval(

        () =>

            refreshChapters(

                mangaId

            ),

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

        const mangaId = new URLSearchParams(

            window.location.search

        ).get(

            "manga"

        );

        if (

            mangaId

        ) {

            await initializeChapters(

                mangaId

            );

            startChapterRefresh(

                mangaId

            );

        }

    }

);