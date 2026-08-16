/*==================================
MANGA GALLERY
SEARCH
==================================*/

const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

const searchInput = document.getElementById("search-input");
const clearSearch = document.getElementById("clear-search");

const trendingSlider = document.getElementById("trending-slider");
const resultsList = document.getElementById("results-list");

const loadingView = document.getElementById("loading-view");
const emptyView = document.getElementById("empty-view");

const resultCount = document.getElementById("results-count");

const categoryCards =
document.querySelectorAll(".category-card");

let mangas = [];
let filteredMangas = [];
let activeCategory = "all";


/*==================================
LOADING
==================================*/

function showLoading(){

loadingView.classList.remove("hidden");

resultsList.classList.add("hidden");

emptyView.classList.add("hidden");

}

function hideLoading(){

loadingView.classList.add("hidden");

resultsList.classList.remove("hidden");

}


/*==================================
LOAD DATA
==================================*/

async function loadSearch(){

showLoading();

try{

const response =
await fetch("/api/search");

const data =
await response.json();

mangas = data.results;

filteredMangas = [...mangas];

renderTrending(data.trending);

renderResults(filteredMangas);

hideLoading();

}catch(error){

console.error(error);

showEmpty();

}

}


/*==================================
TRENDING
==================================*/

function renderTrending(list){

trendingSlider.innerHTML = "";

list.forEach(item=>{

trendingSlider.insertAdjacentHTML(

"beforeend",

`
<div class="trending-card">

<div class="trending-cover">

<img
src="${item.cover}"
alt="${item.title}">

</div>

<div class="trending-info">

<h3 class="trending-title">

${item.title}

</h3>

<div class="trending-rating">

<i data-lucide="star"></i>

<span>${item.rating}</span>

</div>

</div>

</div>

`

);

});

lucide.createIcons();

}


/*==================================
SEARCH
==================================*/

searchInput.addEventListener(

"input",

()=>{

const value =
searchInput.value
.trim()
.toLowerCase();

filteredMangas =
mangas.filter(item=>{

const matchTitle =
item.title
.toLowerCase()
.includes(value);

const matchAuthor =
item.author
.toLowerCase()
.includes(value);

if(activeCategory==="all"){

return matchTitle || matchAuthor;

}

return (

(matchTitle || matchAuthor)

&&

item.category===activeCategory

);

});

renderResults(filteredMangas);

}

);


clearSearch.addEventListener(

"click",

()=>{

searchInput.value="";

filteredMangas=[...mangas];

renderResults(filteredMangas);

searchInput.focus();

}

);

/*==================================
RESULTS
==================================*/

function renderResults(list){

resultsList.innerHTML = "";

resultCount.textContent =
`${list.length} résultat${list.length > 1 ? "s" : ""}`;

if(list.length === 0){

showEmpty();

return;

}

emptyView.classList.add("hidden");

resultsList.classList.remove("hidden");

list.forEach(item=>{

resultsList.insertAdjacentHTML(

"beforeend",

`
<div class="result-card">

<div class="result-cover">

<img
src="${item.cover}"
alt="${item.title}">

</div>

<div class="result-content">

<h3 class="result-title">

${item.title}

</h3>

<p class="result-chapter">

Chapitre ${item.chapter}

</p>

<div class="result-footer">

<div class="result-rating">

<i data-lucide="star"></i>

<span>${item.rating}</span>

</div>

<button
class="read-button"
data-id="${item.id}">

<i data-lucide="book-open"></i>

<span>Lire</span>

</button>

</div>

</div>

</div>
`

);

});

lucide.createIcons();

bindReadButtons();

}


/*==================================
READ
==================================*/

function bindReadButtons(){

document
.querySelectorAll(".read-button")
.forEach(button=>{

button.onclick=()=>{

const id=
button.dataset.id;

window.location.href=
`reader.html?id=${id}`;

};

});

}


/*==================================
CATEGORY
==================================*/

categoryCards.forEach(card=>{

card.addEventListener("click",()=>{

categoryCards.forEach(item=>{

item.classList.remove("active");

});

card.classList.add("active");

activeCategory=
card.dataset.category;

searchInput.dispatchEvent(

new Event("input")

);

});

});


/*==================================
EMPTY
==================================*/

function showEmpty(){

loadingView.classList.add("hidden");

resultsList.classList.add("hidden");

emptyView.classList.remove("hidden");

}


/*==================================
DISCOVER
==================================*/

document
.getElementById("discover-button")
.addEventListener("click",()=>{

searchInput.value="";

activeCategory="all";

categoryCards.forEach(card=>{

card.classList.remove("active");

});

filteredMangas=[...mangas];

renderResults(filteredMangas);

});


/*==================================
START
==================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{

loadSearch();

if(window.lucide){

lucide.createIcons();

}

}
);