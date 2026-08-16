/*==================================
MANGA GALLERY
READER
==================================*/

const tg = window.Telegram?.WebApp;

if (tg) {

    tg.ready();

    tg.expand();

}

const mangaTitle =
document.getElementById("manga-title");

const chapterTitle =
document.getElementById("chapter-title");

const readerPages =
document.getElementById("reader-pages");

const loadingView =
document.getElementById("reader-loading");

const favoriteButton =
document.getElementById("favorite-button");

const menuButton =
document.getElementById("settings-button");

const readerMenu =
document.getElementById("reader-menu");

const backToTop =
document.getElementById("back-to-top");

let chapterData = null;


/*==================================
PARAMS
==================================*/

const params = new URLSearchParams(

window.location.search

);

const mangaId =

params.get("id");


/*==================================
LOADING
==================================*/

function showLoading(){

loadingView.classList.remove("hidden");

readerPages.classList.add("hidden");

}

function hideLoading(){

loadingView.classList.add("hidden");

readerPages.classList.remove("hidden");

}


/*==================================
LOAD CHAPTER
==================================*/

async function loadChapter(){

showLoading();

/*
Le backend chargera ici :

- manga
- chapitre
- pages
- navigation

*/

hideLoading();

}


/*==================================
RENDER
==================================*/


"beforeend",

`

<img

src="${page}"

loading="lazy"

alt="Page du manga">

`

);

});

}

/*==================================
CHAPTER NAVIGATION
==================================*/

document
.getElementById("previous-chapter")
.addEventListener("click",()=>{

if(!chapterData?.previous){

return;

}

window.location.href=

`reader.html?id=${chapterData.previous}`;

});


document
.getElementById("next-chapter")
.addEventListener("click",()=>{

if(!chapterData?.next){

return;

}

window.location.href=

`reader.html?id=${chapterData.next}`;

});


/*==================================
FAVORITE
==================================*/

favoriteButton.addEventListener(

"click",

()=>{

favoriteButton.classList.toggle("active");

favoriteButton.innerHTML=

favoriteButton.classList.contains("active")

? '<i data-lucide="heart-off"></i>'

: '<i data-lucide="heart"></i>';

lucide.createIcons();

}

);


/*==================================
READER MENU
==================================*/

menuButton.addEventListener(

"click",

()=>{

readerMenu.classList.toggle("hidden");

}

);

document.addEventListener(

"click",

(event)=>{

if(

!readerMenu.contains(event.target)

&&

!menuButton.contains(event.target)

){

readerMenu.classList.add("hidden");

}

}

);


/*==================================
FULLSCREEN
==================================*/

document
.getElementById("fullscreen-button")
.addEventListener("click",()=>{

if(!document.fullscreenElement){

document.documentElement.requestFullscreen();

}else{

document.exitFullscreen();

}

});


/*==================================
BOOKMARK
==================================*/

document
.getElementById("bookmark-button")
.addEventListener("click",()=>{

localStorage.setItem(

`reader-${mangaId}`,

chapterData.chapter

);

});


/*==================================
BACK TO TOP
==================================*/

backToTop.addEventListener(

"click",

()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


/*==================================
AUTO HIDE HEADER
==================================*/

let lastScroll = 0;

const header =

document.querySelector(".reader-header");

window.addEventListener(

"scroll",

()=>{

const current =

window.scrollY;

if(current > lastScroll && current > 100){

header.style.transform=

"translateY(-100%)";

}else{

header.style.transform=

"translateY(0)";

}

lastScroll = current;

});


/*==================================
START
==================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{

loadChapter();

if(window.lucide){

lucide.createIcons();

}

}
);