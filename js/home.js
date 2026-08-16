/*==================================
MANGA GALLERY
HOME
==================================*/

const heroSlider =
document.getElementById("hero-slider");

const continueContainer =
document.getElementById("continue-container");

const popularContainer =
document.getElementById("popular-container");

const latestContainer =
document.getElementById("latest-container");

const webtoonContainer =
document.getElementById("webtoon-container");

const recommendedContainer =
document.getElementById("recommended-container");


async function loadHome(){

try{

const response =
await fetch("/api/home");

if(!response.ok){

throw new Error("Erreur API");

}

const data =
await response.json();

renderHero(data.hero);

renderContinue(data.continueReading);

renderPopular(data.popular);

renderLatest(data.latest);

renderWebtoons(data.webtoons);

renderRecommended(data.recommended);

}catch(error){

console.error(error);

}

}


function renderHero(list){

heroSlider.innerHTML="";

list.forEach(item=>{

heroSlider.insertAdjacentHTML(

"beforeend",

`
<div class="swiper-slide">

<div class="hero-card">

<img
src="${item.cover}"
alt="${item.title}">

<div class="hero-overlay">

<h2>${item.title}</h2>

<p>${item.description}</p>

<a
href="pages/reader.html?id=${item.id}"
class="hero-button">

<i data-lucide="play"></i>

<span>Lire</span>

</a>

</div>

</div>

</div>
`

);

});

lucide.createIcons();

}


function createCard(item){

return `

<div
class="manga-card"
onclick="location.href='pages/manga.html?id=${item.id}'">

<div class="manga-cover">

<img
src="${item.cover}"
alt="${item.title}">

<span class="manga-badge">

${item.badge}

</span>

<div class="manga-rating">

<i data-lucide="star"></i>

<span>${item.rating}</span>

</div>

</div>

<div class="manga-info">

<h3 class="manga-title">

${item.title}

</h3>

<p class="manga-chapter">

${item.chapter}

</p>

<div class="manga-meta">

<span class="manga-status">

${item.status}

</span>

<span class="manga-type">

${item.type}

</span>

</div>

</div>

</div>

`;

}

/*==================================
HOME RENDER
==================================*/

function renderContinue(list){

continueContainer.innerHTML="";

list.forEach(item=>{

continueContainer.insertAdjacentHTML(

"beforeend",

createCard(item)

);

});

lucide.createIcons();

}

function renderPopular(list){

popularContainer.innerHTML="";

list.forEach(item=>{

popularContainer.insertAdjacentHTML(

"beforeend",

createCard(item)

);

});

lucide.createIcons();

}

function renderLatest(list){

latestContainer.innerHTML="";

list.forEach(item=>{

latestContainer.insertAdjacentHTML(

"beforeend",

createCard(item)

);

});

lucide.createIcons();

}

function renderWebtoons(list){

webtoonContainer.innerHTML="";

list.forEach(item=>{

webtoonContainer.insertAdjacentHTML(

"beforeend",

createCard(item)

);

});

lucide.createIcons();

}

function renderRecommended(list){

recommendedContainer.innerHTML="";

list.forEach(item=>{

recommendedContainer.insertAdjacentHTML(

"beforeend",

createCard(item)

);

});

lucide.createIcons();

}


/*==================================
SWIPER
==================================*/

function initHeroSlider(){

new Swiper(".heroSwiper",{

loop:true,

speed:700,

spaceBetween:20,

grabCursor:true,

autoplay:{

delay:4000,

disableOnInteraction:false

},

pagination:{

el:".swiper-pagination",

clickable:true

}

});

}


/*==================================
INITIALISATION
==================================*/

document.addEventListener(

"DOMContentLoaded",

async()=>{

await loadHome();

initHeroSlider();

}

);