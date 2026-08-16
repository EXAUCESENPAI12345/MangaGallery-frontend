/*
==================================
MANGA GALLERY
MANGAS
==================================
*/


/*
==================================
LOAD MANGAS
==================================
*/

async function loadMangas(

    page = 1

) {

    const response = await apiGet(

        `/mangas?page=${page}`

    );

    renderMangas(

        response.items

    );

    renderPagination(

        response.pagination

    );

}


/*
==================================
LOAD ONE MANGA
==================================
*/

async function loadManga(

    mangaId

) {

    return await apiGet(

        `/mangas/${mangaId}`

    );

}


/*
==================================
SEARCH MANGAS
==================================
*/

async function searchMangas(

    keyword

) {

    const response = await apiGet(

        `/mangas/search?q=${encodeURIComponent(keyword)}`

    );

    renderMangas(

        response.items

    );

}


/*
==================================
LOAD CATEGORIES
==================================
*/

async function loadCategories() {

    const categories = await apiGet(

        "/categories"

    );

    populateCategories(

        categories

    );

}


/*
==================================
LOAD STATISTICS
==================================
*/

async function loadMangaStatistics() {

    const statistics = await apiGet(

        "/mangas/statistics"

    );

    updateMangaStatistics(

        statistics

    );

}

/*
==================================
CREATE MANGA
==================================
*/

async function createManga(

    data

) {

    return await apiPost(

        "/mangas",

        data

    );

}


/*
==================================
UPDATE MANGA
==================================
*/

async function updateManga(

    mangaId,

    data

) {

    return await apiPut(

        `/mangas/${mangaId}`,

        data

    );

}


/*
==================================
DELETE MANGA
==================================
*/

async function deleteManga(

    mangaId

) {

    return await apiDelete(

        `/mangas/${mangaId}`

    );

}


/*
==================================
UPLOAD COVER
==================================
*/

async function uploadCover(

    mangaId,

    file

) {

    const formData = new FormData();

    formData.append(

        "cover",

        file

    );

    return await apiPost(

        `/mangas/${mangaId}/cover`,

        formData

    );

}


/*
==================================
SAVE MANGA
==================================
*/

async function saveManga(

    form,

    mangaId = null

) {

    const data = new FormData(

        form

    );

    if (

        mangaId

    ) {

        return await updateManga(

            mangaId,

            data

        );

    }

    return await createManga(

        data

    );

}

/*
==================================
REFRESH MANGAS
==================================
*/

async function refreshMangas() {

    await Promise.all([

        loadMangas(),

        loadMangaStatistics(),

        loadCategories()

    ]);

}


/*
==================================
HANDLE ERROR
==================================
*/

function handleMangaError(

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
INITIALIZE MANGAS
==================================
*/

async function initializeMangas() {

    try {

        await refreshMangas();

    }

    catch (

        error

    ) {

        handleMangaError(

            error

        );

    }

}


/*
==================================
AUTO REFRESH
==================================
*/

function startMangaRefresh() {

    setInterval(

        refreshMangas,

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

        await initializeMangas();

        startMangaRefresh();

    }

);