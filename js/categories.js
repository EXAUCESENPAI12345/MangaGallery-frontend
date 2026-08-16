/*
==================================
MANGA GALLERY
CATEGORIES
==================================
*/


/*
==================================
LOAD CATEGORIES
==================================
*/

async function loadCategories(

    page = 1

) {

    const response = await apiGet(

        `/categories?page=${page}`

    );

    renderCategories(

        response.items

    );

    renderPagination(

        response.pagination

    );

}


/*
==================================
LOAD CATEGORY
==================================
*/

async function loadCategory(

    categoryId

) {

    return await apiGet(

        `/categories/${categoryId}`

    );

}


/*
==================================
SEARCH CATEGORIES
==================================
*/

async function searchCategories(

    keyword

) {

    const response = await apiGet(

        `/categories/search?q=${encodeURIComponent(keyword)}`

    );

    renderCategories(

        response.items

    );

}


/*
==================================
CATEGORY STATISTICS
==================================
*/

async function loadCategoryStatistics() {

    const statistics = await apiGet(

        "/categories/statistics"

    );

    updateCategoryStatistics(

        statistics

    );

}

/*
==================================
CREATE CATEGORY
==================================
*/

async function createCategory(

    data

) {

    return await apiPost(

        "/categories",

        data

    );

}


/*
==================================
UPDATE CATEGORY
==================================
*/

async function updateCategory(

    categoryId,

    data

) {

    return await apiPut(

        `/categories/${categoryId}`,

        data

    );

}


/*
==================================
DELETE CATEGORY
==================================
*/

async function deleteCategory(

    categoryId

) {

    return await apiDelete(

        `/categories/${categoryId}`

    );

}


/*
==================================
SAVE CATEGORY
==================================
*/

async function saveCategory(

    form,

    categoryId = null

) {

    const formData = new FormData(

        form

    );

    if (

        categoryId

    ) {

        return await updateCategory(

            categoryId,

            formData

        );

    }

    return await createCategory(

        formData

    );

}

/*
==================================
REFRESH CATEGORIES
==================================
*/

async function refreshCategories() {

    await Promise.all([

        loadCategories(),

        loadCategoryStatistics()

    ]);

}


/*
==================================
HANDLE ERROR
==================================
*/

function handleCategoryError(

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
INITIALIZE CATEGORIES
==================================
*/

async function initializeCategories() {

    try {

        await refreshCategories();

    }

    catch (

        error

    ) {

        handleCategoryError(

            error

        );

    }

}


/*
==================================
AUTO REFRESH
==================================
*/

function startCategoryRefresh() {

    setInterval(

        refreshCategories,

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

        await initializeCategories();

        startCategoryRefresh();

    }

);