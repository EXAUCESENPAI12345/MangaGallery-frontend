/*
==================================
MANGA GALLERY
CATALOG
==================================
*/

const grid = document.getElementById("catalog-grid");
const search = document.getElementById("catalog-search");
const qs = new URLSearchParams(location.search);
const requestedType = (qs.get("type") || "").toLowerCase();

let catalogItems = [];

function mapItem(item) {
    return {
        ...item,
        title: item.title || item.name || "Sans titre",
        cover: item.cover_url || item.cover || item.image || "assets/logo.png",
        type: String(item.type || "manga").toLowerCase(),
        rating: item.rating ?? item.score ?? "",
        chapter: item.latest_chapter || item.chapter || item.chapter_count || ""
    };
}

function render(items) {
    if (!items.length) {
        grid.innerHTML = `
            <div class="empty-view">
                <h3>Aucun manga trouvé</h3>
                <p>Le panneau Admin pourra en ajouter depuis le backend.</p>
            </div>`;
        return;
    }

    grid.innerHTML = items.map(item => `
        <article class="manga-card" onclick="location.href='manga.html?id=${encodeURIComponent(item.id)}'">
            <div class="manga-cover">
                <img src="${item.cover}" alt="${escapeHtml(item.title)}"
                     onerror="this.src='assets/logo.png'">
                ${item.rating !== "" ? `
                <div class="manga-rating">
                    <i data-lucide="star"></i>
                    <span>${escapeHtml(item.rating)}</span>
                </div>` : ""}
            </div>
            <div class="manga-info">
                <h3 class="manga-title">${escapeHtml(item.title)}</h3>
                <p class="manga-chapter">${item.chapter ? `Chapitre ${escapeHtml(item.chapter)}` : "Disponible"}</p>
                <div class="manga-meta">
                    <span class="manga-status">${escapeHtml(item.status || "Disponible")}</span>
                    <span class="manga-type">${escapeHtml(item.type)}</span>
                </div>
            </div>
        </article>
    `).join("");

    if (window.lucide) lucide.createIcons();
}

function filter() {
    const q = search?.value.trim().toLowerCase() || "";
    render(catalogItems.filter(item => {
        const typeMatch = !requestedType || item.type.includes(requestedType);
        const textMatch = !q || String(item.title).toLowerCase().includes(q);
        return typeMatch && textMatch;
    }));
}

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"
    }[ch]));
}

async function loadCatalog() {
    try {
        const payload = await apiGet("/mangas", { page: 1 });
        catalogItems = extractItems(payload).map(mapItem);
        document.getElementById("catalog-subtitle").textContent =
            requestedType ? `Type : ${requestedType}` : `${catalogItems.length} manga(s) chargé(s)`;
        filter();
    } catch (error) {
        grid.innerHTML = `<div class="empty-view"><h3>Backend indisponible</h3><p>${escapeHtml(error.message)}</p></div>`;
    }
}

search?.addEventListener("input", filter);
document.addEventListener("DOMContentLoaded", loadCatalog);
