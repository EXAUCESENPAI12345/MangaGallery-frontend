/*==================================
MANGA GALLERY
SUPPORT
==================================*/

const tg = window.Telegram?.WebApp;

if(tg){

    tg.ready();

    tg.expand();

}

const backButton =
document.getElementById("back-button");

const contactSupport =
document.getElementById("contact-support");

const faq =
document.getElementById("faq");

const reportProblem =
document.getElementById("report-problem");

const featureRequest =
document.getElementById("feature-request");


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
CONTACT SUPPORT
==================================*/

contactSupport.addEventListener(

"click",

()=>{

/*

Le backend ouvrira ici
le support.

*/

}

);


/*==================================
FAQ
==================================*/

faq.addEventListener(

"click",

()=>{

window.location.href =

"faq.html";

}

);

/*==================================
REPORT PROBLEM
==================================*/

reportProblem.addEventListener(

"click",

()=>{

/*

Le backend ouvrira ici
le formulaire de signalement.

*/

}

);


/*==================================
FEATURE REQUEST
==================================*/

featureRequest.addEventListener(

"click",

()=>{

/*

Le backend ouvrira ici
le formulaire de suggestion.

*/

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