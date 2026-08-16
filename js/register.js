/*==================================
MANGA GALLERY
REGISTER
==================================*/

const tg = window.Telegram?.WebApp;

if (tg) {

    tg.ready();

    tg.expand();

}

const registerForm =
document.getElementById("register-form");

const readerName =
document.getElementById("reader-name");

const password =
document.getElementById("password");

const confirmPassword =
document.getElementById("confirm-password");

const createAccount =
document.getElementById("create-account");

const photoInput =
document.getElementById("photo-input");

const profilePreview =
document.getElementById("profile-preview");

const changePhoto =
document.getElementById("change-photo");

let profileImage = null;


/*==================================
VALIDATION
==================================*/

function validateForm(){

const valid =

readerName.value.trim() !== "" &&

password.value.trim() !== "" &&

confirmPassword.value.trim() !== "" &&

password.value === confirmPassword.value;

createAccount.disabled = !valid;

}

readerName.addEventListener("input",validateForm);

password.addEventListener("input",validateForm);

confirmPassword.addEventListener("input",validateForm);


/*==================================
PHOTO
==================================*/

changePhoto.addEventListener("click",()=>{

photoInput.click();

});

photoInput.addEventListener("change",()=>{

const file = photoInput.files[0];

if(!file) return;

profileImage = file;

profilePreview.src = URL.createObjectURL(file);

profilePreview.classList.remove("hidden");

});

/*==================================
CREATE ACCOUNT
==================================*/

registerForm.addEventListener(

"submit",

async(event)=>{

event.preventDefault();

if(createAccount.disabled){

return;

}

createAccount.disabled = true;

/*

Le backend créera ici le compte avec :

- ID Telegram
- Nom de lecteur
- Photo de profil
- Mot de passe sécurisé

*/

localStorage.setItem(

"mg_account_created",

"true"

);

window.location.replace(

"index.html"

);

});


/*==================================
AUTO CHECK
==================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{

if(

localStorage.getItem(

"mg_account_created"

)==="true"

){

window.location.replace(

"index.html"

);

return;

}

validateForm();

if(window.lucide){

lucide.createIcons();

}

});