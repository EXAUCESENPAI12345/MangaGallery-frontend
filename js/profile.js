/*
==================================
MANGA GALLERY
PROFILE — NO ACCOUNT
==================================
*/

const tg = window.Telegram?.WebApp;
const profileImage = document.getElementById("profile-image");
const readerName = document.getElementById("reader-name");
const readerId = document.getElementById("reader-id");
const memberSince = document.getElementById("member-since");

function getLocalList(key) {
    return JSON.parse(localStorage.getItem(key) || "[]");
}

function loadProfile() {
    const user = tg?.initDataUnsafe?.user;
    if (user) {
        readerName.textContent = `${user.first_name || ""} ${user.last_name || ""}`.trim() || "Lecteur";
        readerId.textContent = user.username ? `@${user.username}` : `Telegram #${user.id}`;
        if (user.photo_url) {
            profileImage.src = user.photo_url;
            profileImage.classList.remove("hidden");
        }
    } else {
        readerName.textContent = "Lecteur Manga Gallery";
        readerId.textContent = "Mode sans compte";
    }

    const history = getLocalList("manga_gallery_history");
    const favorites = getLocalList("manga_gallery_favorites");

    document.getElementById("manga-read-count").textContent = history.length;
    document.getElementById("favorites-count").textContent = favorites.length;
    document.getElementById("chapters-read-count").textContent = history.length;
    document.getElementById("reading-time").textContent = "—";

    memberSince.textContent = "Accès public";
}

document.getElementById("edit-profile-button")?.addEventListener(
    "click",
    () => {
        if (tg?.showAlert) {
            tg.showAlert("Aucun compte n'est nécessaire sur Manga Gallery.");
        } else {
            alert("Aucun compte n'est nécessaire sur Manga Gallery.");
        }
    }
);

document.addEventListener("DOMContentLoaded", loadProfile);
