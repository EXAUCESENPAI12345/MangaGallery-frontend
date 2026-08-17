/*==================================
MANGA GALLERY
APP
==================================*/

const tg = window.Telegram?.WebApp;

if (tg) {

    tg.ready();

    tg.expand();

    tg.setHeaderColor("#0B0B0B");

    tg.setBackgroundColor("#0B0B0B");

}

const splashScreen =
document.getElementById("splash-screen");

const drawer =
document.getElementById("drawer");

const drawerOverlay =
document.getElementById("drawer-overlay");

const menuButton =
document.getElementById("menu-button");

const drawerClose =
document.getElementById("drawer-close");

const drawerAvatar =
document.getElementById("drawer-avatar");

const drawerName =
document.getElementById("drawer-name");

const drawerUsername =
document.getElementById("drawer-username");


/*==================================
SPLASH SCREEN
==================================*/

window.addEventListener("load",()=>{

setTimeout(()=>{

splashScreen?.classList.add("hide");

},1800);

});


/*==================================
DRAWER
==================================*/

function openDrawer(){

drawer.classList.add("active");

drawerOverlay.classList.add("active");

document.body.style.overflow="hidden";

}

function closeDrawer(){

drawer.classList.remove("active");

drawerOverlay.classList.remove("active");

document.body.style.overflow="";

}

menuButton?.addEventListener(

"click",

openDrawer

);

drawerClose?.addEventListener(

"click",

closeDrawer

);

drawerOverlay?.addEventListener(

"click",

closeDrawer

);


/*==================================
TELEGRAM USER
==================================*/

if(

tg &&

tg.initDataUnsafe.user

){

const user = tg.initDataUnsafe.user;

drawerName.textContent =

`${user.first_name ?? ""} ${user.last_name ?? ""}`.trim();

drawerUsername.textContent =

user.username

? `@${user.username}`

: `ID ${user.id}`;

if(user.photo_url){

drawerAvatar.src = user.photo_url;

} else if (drawerAvatar) {

drawerAvatar.src = "assets/logo.png";

}

}


/*==================================
LUCIDE
==================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{

if(window.lucide){

lucide.createIcons();

}

}

);

/*==================================
HEADER SCROLL
==================================*/

const header =
document.querySelector(".top-header");

window.addEventListener("scroll",()=>{

if(window.scrollY > 20){

header?.classList.add("scrolled");

}else{

header?.classList.remove("scrolled");

}

});


/*==================================
ACTIVE NAVIGATION
==================================*/

const navItems =
document.querySelectorAll(".nav-item");

const currentPage =
window.location.pathname
.split("/")
.pop();

navItems.forEach(item=>{

const href =
item.getAttribute("href");

if(!href) return;

if(href.endsWith(currentPage)){

item.classList.add("active");

}else{

item.classList.remove("active");

}

});


/*==================================
BUTTON ANIMATION
==================================*/

document.querySelectorAll(

".icon-button,.nav-item,.drawer-item,.see-all"

).forEach(button=>{

button.addEventListener("touchstart",()=>{

button.style.transform="scale(.96)";

});

button.addEventListener("touchend",()=>{

button.style.transform="";

});

});


/*==================================
PAGE ANIMATION
==================================*/

document.body.classList.add("loaded");


/*==================================
UTILS
==================================*/

function $(selector){

return document.querySelector(selector);

}

function $$(selector){

return document.querySelectorAll(selector);

}


/*==================================
TOAST
==================================*/

function showToast(message){

const toast =
document.createElement("div");

toast.className =
"toast-message";

toast.textContent =
message;

document.body.appendChild(toast);

requestAnimationFrame(()=>{

toast.classList.add("show");

});

setTimeout(()=>{

toast.classList.remove("show");

setTimeout(()=>{

toast.remove();

},300);

},2500);

}


/*==================================
NETWORK
==================================*/

window.addEventListener("offline",()=>{

showToast("Connexion Internet perdue");

});

window.addEventListener("online",()=>{

showToast("Connexion rétablie");

});


/*==================================
READY
==================================*/

console.log(

"Manga Gallery chargé avec succès."

);