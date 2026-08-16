/*==================================
MANGA GALLERY
HISTORY
==================================*/

const tg = window.Telegram?.WebApp;

if(tg){

    tg.ready();

    tg.expand();

}

const historyList =
document.getElementById("history-list");

const searchInput =
document.getElementById("history-search");

const filterButtons =
document.querySelectorAll(".filter-button");

const loadingView =
document.getElementById("loading-view");

const emptyView =
document.getElementById("empty-view");

const actionsBar =
document.getElementById("history-actions");

let historyData = [];

let currentFilter = "all";


/*==================================
LOADING
==================================*/

function showLoading(){

loadingView.classList.remove("hidden");

emptyView.classList.add("hidden");

historyList.innerHTML = "";

}


function hideLoading(){

loadingView.classList.add("hidden");

}


/*==================================
LOAD HISTORY
==================================*/

async function loadHistory(){

showLoading();

/*

Le backend chargera ici :

- L'historique
- La progression
- Les chapitres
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

renderHistory();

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

renderHistory();

}

);

});


/*==================================
RENDER
==================================*/

function renderHistory(){

historyList.innerHTML = "";

/*

Les cartes seront générées ici
à partir des données du backend.

*/

}

/*==================================
CONTINUE READING
==================================*/

function continueReading(mangaId){

window.location.href =

`reader.html?id=${encodeURIComponent(mangaId)}`;

}


/*==================================
REMOVE HISTORY
==================================*/

function removeHistory(itemId){

/*

Le backend supprimera ici
l'élément sélectionné
de l'historique.

*/

}


/*==================================
CLEAR HISTORY
==================================*/

document
.getElementById("clear-history")
.addEventListener("click",()=>{

/*

Le backend supprimera ici
tout l'historique
de lecture.

*/

});


/*==================================
EMPTY
==================================*/

function showEmpty(message=""){

loadingView.classList.add("hidden");

historyList.innerHTML = "";

actionsBar.classList.add("hidden");

emptyView.classList.remove("hidden");

document.getElementById(

"empty-message"

).textContent = message;

}


/*==================================
DISPLAY ACTIONS
==================================*/

function updateActions(hasHistory){

if(hasHistory){

actionsBar.classList.remove("hidden");

}else{

actionsBar.classList.add("hidden");

}

}


/*==================================
START
==================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{

loadHistory();

if(window.lucide){

lucide.createIcons();

}

});