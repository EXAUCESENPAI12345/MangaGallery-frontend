/*==================================
MANGA GALLERY
FAVORITES
==================================*/

const tg = window.Telegram?.WebApp;

if(tg){

    tg.ready();

    tg.expand();

}

const favoritesList =
document.getElementById("favorites-list");

const searchInput =
document.getElementById("favorites-search");

const filterButtons =
document.querySelectorAll(".filter-button");

const loadingView =
document.getElementById("loading-view");

const emptyView =
document.getElementById("empty-view");

const actionsBar =
document.getElementById("favorites-actions");

let favoritesData = [];

let currentFilter = "all";


/*==================================
LOADING
==================================*/

function showLoading(){

loadingView.classList.remove("hidden");

emptyView.classList.add("hidden");

favoritesList.innerHTML = "";

}


function hideLoading(){

loadingView.classList.add("hidden");

}


/*==================================
LOAD FAVORITES
==================================*/

async function loadFavorites(){

showLoading();

/*

Le backend chargera ici :

- Les favoris
- Le type
- Les couvertures
- Les informations

*/

hideLoading();

}


/*==================================
SEARCH
==================================*/

searchInput.addEventListener(

"input",

()=>{

renderFavorites();

}

);


/*==================================
FILTERS
==================================*/

filterButtons.forEach(button=>{

button.addEventListener(

"click",

()=>{

filterButtons.forEach(item=>{

item.classList.remove("active");

});

button.classList.add("active");

currentFilter =

button.dataset.filter;

renderFavorites();

}

);

});


/*==================================
RENDER
==================================*/

function renderFavorites(){

favoritesList.innerHTML = "";

/*

Les cartes seront créées ici
à partir des données du backend.

*/

}

/*==================================
REMOVE FAVORITE
==================================*/

function removeFavorite(itemId){

/*

Le backend supprimera ici
le favori sélectionné.

*/

}


/*==================================
CLEAR FAVORITES
==================================*/

document
.getElementById("clear-favorites")
.addEventListener("click",()=>{

/*

Le backend supprimera ici
tous les favoris.

*/

});


/*==================================
EMPTY
==================================*/

function showEmpty(message=""){

loadingView.classList.add("hidden");

favoritesList.innerHTML = "";

actionsBar.classList.add("hidden");

emptyView.classList.remove("hidden");

document.getElementById(

"empty-message"

).textContent = message;

}


/*==================================
DISPLAY ACTIONS
==================================*/

function updateActions(hasFavorites){

if(hasFavorites){

actionsBar.classList.remove("hidden");

}else{

actionsBar.classList.add("hidden");

}

}


/*==================================
OPEN MANGA
==================================*/

function openManga(mangaId){

window.location.href =

`manga.html?id=${encodeURIComponent(mangaId)}`;

}


/*==================================
START
==================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{

loadFavorites();

if(window.lucide){

lucide.createIcons();

}

});