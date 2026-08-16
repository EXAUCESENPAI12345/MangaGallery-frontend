/*==================================
MANGA GALLERY
PROFILE
==================================*/

const tg = window.Telegram?.WebApp;

if (tg) {

    tg.ready();

    tg.expand();

}

const profileImage =
document.getElementById("profile-image");

const readerName =
document.getElementById("reader-name");

const readerId =
document.getElementById("reader-id");

const memberSince =
document.getElementById("member-since");

const loadingView =
document.getElementById("loading-view");

const emptyView =
document.getElementById("empty-view");

const editProfileButton =
document.getElementById("edit-profile-button");

let profileData = null;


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
LOAD PROFILE
==================================*/

async function loadProfile(){

showLoading();

/*

Le backend chargera ici :

- Photo de profil
- Nom de lecteur
- ID du lecteur
- Date d'inscription
- Statistiques
- Activité récente

*/

hideLoading();

}


/*==================================
RENDER PROFILE
==================================*/

function renderProfile(data){

if(!data) return;

profileData = data;

readerName.textContent =
data.reader_name || "";

readerId.textContent =
data.reader_id || "";

memberSince.textContent =
data.member_since || "";

if(data.profile_photo){

profileImage.src =
data.profile_photo;

profileImage.classList.remove("hidden");

}

}

/*==================================
STATISTICS
==================================*/

function renderStatistics(stats){

if(!stats) return;

document.getElementById("manga-read-count").textContent =
stats.manga_read ?? "";

document.getElementById("favorites-count").textContent =
stats.favorites ?? "";

document.getElementById("chapters-read-count").textContent =
stats.chapters_read ?? "";

document.getElementById("reading-time").textContent =
stats.reading_time ?? "";

}


/*==================================
RECENT ACTIVITY
==================================*/

function renderRecentActivity(activity){

const container =
document.getElementById("recent-activity");

container.innerHTML = "";

if(!Array.isArray(activity)){

return;

}

activity.forEach(item=>{

const card =
document.createElement("div");

card.className = "activity-card";

card.dataset.id = item.id;

card.addEventListener("click",()=>{

window.location.href =

`manga.html?id=${encodeURIComponent(item.id)}`;

});

container.appendChild(card);

});

}


/*==================================
EDIT PROFILE
==================================*/

editProfileButton.addEventListener(

"click",

()=>{

window.location.href =

"edit-profile.html";

});


/*==================================
EMPTY
==================================*/

function showEmpty(message=""){

loadingView.classList.add("hidden");

emptyView.classList.remove("hidden");

document.getElementById(

"empty-message"

).textContent = message;

}


/*==================================
START
==================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{

loadProfile();

if(window.lucide){

lucide.createIcons();

}

});