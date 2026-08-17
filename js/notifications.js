/*
Manga Gallery — public notifications
*/

function loadPublicNotifications() {
    const list = document.getElementById("notifications-list");
    const empty = document.getElementById("empty-view");
    if (list) {
        list.innerHTML = `
            <div class="empty-view">
                <div class="empty-icon">🔔</div>
                <h3>Aucune notification</h3>
                <p>Les informations importantes seront affichées ici.</p>
            </div>
        `;
    }
    empty?.classList.add("hidden");
    document.getElementById("notifications-actions")?.classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", loadPublicNotifications);
