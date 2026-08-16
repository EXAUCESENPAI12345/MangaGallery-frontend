/*==================================
MANGA GALLERY
MANGA
==================================*/

const tg = window.Telegram?.WebApp;

if (tg) {

    tg.ready();

    tg.expand();

}

const mangaCover =
document.getElementById("manga-cover");

const mangaTitle =
document.getElementById("manga-title");

const mangaMeta =
document.getElementById("manga-meta");

const mangaDescription =
document.getElementById("manga-description");

const mangaAuthor =
document.getElementById("manga-author");

const mangaStatus =
document.getElementById("manga-status");

const mangaType =
document.getElementById("manga-type");

const mangaRating =
document.getElementById("manga-rating");

const mangaGenres =
document.getElementById("manga-genres");

const chapterList =
document.getElementById("chapter-list");

const relatedList =
document.getElementById("related-list");

const loadingView =
document.getElementById("loading-view");

const emptyView =
document.getElementById("empty-view");

const favoriteButton =
document.getElementById("favorite-button");

const startReadingButton =
document.getElementById("start-reading");

let mangaData = null;


/*==================================
PARAMÈTRES
==================================*/

const params =
new URLSearchParams(window.location.search);

const mangaId =
params.get("id");


/*==================================
LOADING
==================================*/

function showLoading(){

loadingView.classList.remove("hidden");

emptyView.classList.add("hidden");

}

function hideLoading(){

loadingView.classList.add("hidden");

}


/*==================================
LOAD MANGA
==================================*/

async function loadManga(){

showLoading();

/*

Le backend chargera ici :

- Informations du manga
- Genres
- Chapitres
- Recommandations

*/

hideLoading();

}


/*==================================
RENDER
==================================*/

function renderManga(data){

if(!data) return;

mangaData = data;

mangaTitle.textContent =
data.title || "";

mangaDescription.textContent =
data.description || "";

mangaAuthor.textContent =
data.author || "";

mangaStatus.textContent =
data.status || "";

mangaType.textContent =
data.type || "";

mangaRating.textContent =
data.rating || "";

}

/*==================================
GENRES
==================================*/

function renderGenres(genres){

mangaGenres.innerHTML = "";

if(!Array.isArray(genres)) return;

genres.forEach(genre=>{

const element = document.createElement("span");

element.className = "genre-item";

element.textContent = genre;

mangaGenres.appendChild(element);

});

}


/*==================================
CHAPTERS
==================================*/

function renderChapters(chapters){

chapterList.innerHTML = "";

if(!Array.isArray(chapters)) return;

chapters.forEach(chapter=>{

const item = document.createElement("button");

item.className = "chapter-item";

item.dataset.chapter = chapter.id;

item.innerHTML = `

<span class="chapter-title">

${chapter.title || ""}

</span>

<span class="chapter-date">

${chapter.date || ""}

</span>

`;

item.addEventListener("click",()=>{

window.location.href =

`reader.html?id=${encodeURIComponent(mangaId)}&chapter=${encodeURIComponent(chapter.id)}`;

});

chapterList.appendChild(item);

});

}


/*==================================
RELATED
==================================*/

function renderRelated(list){

relatedList.innerHTML = "";

if(!Array.isArray(list)) return;

list.forEach(item=>{

const card = document.createElement("button");

card.className = "related-card";

card.dataset.id = item.id;

card.addEventListener("click",()=>{

window.location.href =

`manga.html?id=${encodeURIComponent(item.id)}`;

});

relatedList.appendChild(card);

});

}


/*==================================
FAVORITE
==================================*/

favoriteButton.addEventListener("click",()=>{

favoriteButton.classList.toggle("active");

});


/*==================================
START READING
==================================*/

startReadingButton.addEventListener("click",()=>{

if(!mangaData) return;

window.location.href =

`reader.html?id=${encodeURIComponent(mangaId)}`;

});


/*==================================
SHARE
==================================*/

document.getElementById("share-button")

.addEventListener("click",()=>{

if(navigator.share){

navigator.share({

title:mangaTitle.textContent,

text:mangaDescription.textContent

}).catch(()=>{});

}

});


/*==================================
EMPTY
==================================*/

function showEmpty(message=""){

loadingView.classList.add("hidden");

emptyView.classList.remove("hidden");

document.getElementById("empty-message").textContent = message;

}


/*==================================
START
==================================*/

document.addEventListener("DOMContentLoaded",()=>{

loadManga();

if(window.lucide){

lucide.createIcons();

}

});