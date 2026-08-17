/*
Manga Gallery — public settings
*/

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("edit-profile")?.addEventListener("click", () => location.href = "profile.html");
    document.getElementById("notifications-settings")?.addEventListener("click", () => location.href = "notifications.html");
    document.getElementById("support")?.addEventListener("click", () => location.href = "support.html");
    document.getElementById("about")?.addEventListener("click", () => location.href = "about.html");
});
