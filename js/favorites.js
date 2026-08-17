const FAVORITES_KEY = "manga_gallery_favorites";

function getFavorites() {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
}

function saveFavorites(list) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(list.slice(0, 100)));
}

const favoritesList = document.getElementById("favorites-list");
const searchInput = document.getElementById("favorites-search");
const filterButtons = document.querySelectorAll(".filter-button");
const loadingView = document.getElementById("loading-view");
const emptyView = document.getElementById("empty-view");
const actionsBar = document.getElementById("favorites-actions");
let currentFilter = "all";

function renderFavorites() {
    const query = searchInput?.value.trim().toLowerCase() || "";
    const items = getFavorites().filter(item => {
        const textMatch = !query || String(item.title || "").toLowerCase().includes(query);
        const typeMatch = currentFilter === "all" || String(item.type || "").toLowerCase() === currentFilter;
        return textMatch && typeMatch;
    });

    favoritesList.innerHTML = items.length ? items.map(item => `
        <article class="favorite-card" data-id="${item.id}">
            <img src="${item.cover || 'assets/logo.png'}" alt="">
            <div>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.type || "Manga")}</p>
            </div>
            <button class="remove-favorite" data-id="${item.id}">×</button>
        </article>
    `).join("") : "";

    emptyView?.classList.toggle("hidden", items.length > 0);
    actionsBar?.classList.toggle("hidden", items.length === 0);

    document.querySelectorAll(".favorite-card").forEach(card => {
        card.addEventListener("click", event => {
            if (event.target.closest(".remove-favorite")) return;
            location.href = `manga.html?id=${encodeURIComponent(card.dataset.id)}`;
        });
    });

    document.querySelectorAll(".remove-favorite").forEach(button => {
        button.addEventListener("click", event => {
            event.stopPropagation();
            const id = button.dataset.id;
            saveFavorites(getFavorites().filter(item => String(item.id) !== String(id)));
            renderFavorites();
        });
    });
}

searchInput?.addEventListener("input", renderFavorites);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        button.classList.add("active");
        currentFilter = button.dataset.filter || "all";
        renderFavorites();
    });
});

document.getElementById("clear-favorites")?.addEventListener(
    "click",
    () => {
        saveFavorites([]);
        renderFavorites();
    }
);

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"
    }[ch]));
}

document.addEventListener("DOMContentLoaded", renderFavorites);
