/*
==================================
MANGA GALLERY
MEDIA
==================================
*/


/*
==================================
LOAD MEDIA
==================================
*/

async function loadMedia(

    page = 1

) {

    const response = await apiGet(

        `/media?page=${page}`

    );

    renderMedia(

        response.items

    );

    renderPagination(

        response.pagination

    );

}


/*
==================================
LOAD ONE MEDIA
==================================
*/

async function loadMediaItem(

    mediaId

) {

    return await apiGet(

        `/media/${mediaId}`

    );

}


/*
==================================
SEARCH MEDIA
==================================
*/

async function searchMedia(

    keyword

) {

    const response = await apiGet(

        `/media/search?q=${encodeURIComponent(keyword)}`

    );

    renderMedia(

        response.items

    );

}


/*
==================================
LOAD MEDIA STATISTICS
==================================
*/

async function loadMediaStatistics() {

    const statistics = await apiGet(

        "/media/statistics"

    );

    updateMediaStatistics(

        statistics

    );

}


/*
==================================
LOAD MEDIA TYPES
==================================
*/

async function loadMediaTypes() {

    const types = await apiGet(

        "/media/types"

    );

    renderMediaTypes(

        types

    );

}

/*
==================================
UPLOAD MEDIA
==================================
*/

async function uploadMedia(

    files

) {

    const formData = new FormData();

    for (

        const file of files

    ) {

        formData.append(

            "files",

            file

        );

    }

    return await apiPost(

        "/media/upload",

        formData

    );

}


/*
==================================
PREVIEW MEDIA
==================================
*/

function previewMedia(

    files

) {

    renderMediaPreview(

        files

    );

}


/*
==================================
RENAME MEDIA
==================================
*/

async function renameMedia(

    mediaId,

    filename

) {

    return await apiPatch(

        `/media/${mediaId}/rename`,

        {

            filename

        }

    );

}


/*
==================================
DELETE MEDIA
==================================
*/

async function deleteMedia(

    mediaId

) {

    return await apiDelete(

        `/media/${mediaId}`

    );

}


/*
==================================
DOWNLOAD MEDIA
==================================
*/

async function downloadMedia(

    mediaId

) {

    window.open(

        `${API_BASE_URL}/media/${mediaId}/download`,

        "_blank"

    );

}

/*
==================================
REFRESH MEDIA
==================================
*/

async function refreshMedia() {

    await Promise.all([

        loadMedia(),

        loadMediaStatistics(),

        loadMediaTypes()

    ]);

}


/*
==================================
HANDLE ERROR
==================================
*/

function handleMediaError(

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
INITIALIZE MEDIA
==================================
*/

async function initializeMedia() {

    try {

        await refreshMedia();

    }

    catch (

        error

    ) {

        handleMediaError(

            error

        );

    }

}


/*
==================================
AUTO REFRESH
==================================
*/

function startMediaRefresh() {

    setInterval(

        refreshMedia,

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

        await initializeMedia();

        startMediaRefresh();

    }

);