/*
==================================
MANGA GALLERY
NO ACCOUNT REQUIRED
==================================
*/

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("register-form");
    if (form) {
        form.innerHTML = `
            <div class="empty-view" style="display:block;text-align:center">
                <div class="empty-icon">✓</div>
                <h3>Aucun compte n'est nécessaire</h3>
                <p>Manga Gallery est accessible sans inscription.</p>
                <button type="button" class="primary-button"
                        onclick="location.href='index.html'">
                    Accéder à Manga Gallery
                </button>
            </div>
        `;
    }
});
