/*==================================
MANGA GALLERY
ABOUT
==================================*/

const tg = window.Telegram?.WebApp;

if(tg){

    tg.ready();

    tg.expand();

}

const backButton =
document.getElementById("back-button");

const developer =
document.getElementById("developer");

const terms =
document.getElementById("terms");

const privacy =
document.getElementById("privacy");

const credits =
document.getElementById("credits");


/*==================================
BACK
==================================*/

backButton.addEventListener(

"click",

()=>{

history.back();

}

);


/*==================================
DEVELOPER
==================================*/

developer.addEventListener(

"click",

()=>{

window.location.href =

"developer.html";

}

);


/*==================================
TERMS
==================================*/

terms.addEventListener(

"click",

()=>{

window.location.href =

"terms.html";

}

);

/*==================================
PRIVACY
==================================*/

privacy.addEventListener(

"click",

()=>{

window.location.href =

"privacy.html";

}

);


/*==================================
CREDITS
==================================*/

credits.addEventListener(

"click",

()=>{

window.location.href =

"credits.html";

}

);


/*==================================
START
==================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{

if(window.Telegram){

Telegram.WebApp.ready();

Telegram.WebApp.expand();

}

if(window.lucide){

lucide.createIcons();

}

});