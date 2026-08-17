/*
==================================
MANGA GALLERY
SEARCH
==================================
*/

const searchInput = document.getElementById("search-input");
const clearSearch = document.getElementById("clear-search");
const trendingSlider = document.getElementById("trending-slider");
const resultsList = document.getElementById("results-list");
const loadingView = document.getElementById("loading-view");
const emptyView = document.getElementById("empty-view");
const resultCount = document.getElementById("results-count");
const categoryCards = document.querySelectorAll(".category-card");

let mangas = [];
let filteredMangas = [];
let activeCategory = new URLSearchParams(location.search).get("category") || "all";

function showLoading() {
    loadingView?.classList.remove("hidden");
    resultsList?.classList.add("hidden");
    emptyView?.classList.add("hidden");
}

function hideLoading() {
    loadingView?.classList.add("hidden");
    resultsList?.classList.remove("hidden");
}

function mapManga(item) {
    const category = Array.isArray(item.categories)
        ? item.categories.map(x => x.name || x.title || x).join(" ")
        : (item.category || item.category_name || "");

    return {
        ...item,
        id: item.id,
        title: item.title || item.name || "Sans titre",
        author: item.author || item.author_name || "",
        cover: item.cover_url || item.cover || item.image || "assets/logo.png",
        chapter: item.latest_chapter || item.chapter || item.chapter_count || "",
        rating: item.rating ?? item.score ?? "",
        category: category.toLowerCase(),
        type: String(item.type || "manga").toLowerCase()
    };
}

function extractSearchResults(payload) {
    return extractItems(payload).map(mapManga);
}

async function loadSearch() {
    showLoading();

    try {
        const params = {};
        const q = searchInput?.value.trim() || "";
        if (q) params.q = q;
        const payload = await apiGet("/mangas/search", params);

        mangas = extractSearchResults(payload);
        filteredMangas = [...mangas];

        renderTrending(mangas.slice(0, 8));
        renderResults(filteredMangas);
    } catch (error) {
        try {
            const fallback = await apiGet("/mangas", { page: 1 });
            mangas = extractSearchResults(fallback);
            filteredMangas = [...mangas];
            renderTrending(mangas.slice(0, 8));
            renderResults(filteredMangas);
        } catch (fallbackError) {
            console.error("Search API:", error, fallbackError);
            mangas = [];
            filteredMangas = [];
            renderResults([]);
        }
    } finally {
        hideLoading();
    }
}

function renderTrending(list) {
    if (!trendingSlider) return;
    trendingSlider.innerHTML = list.map(item => `
        <div class="trending-card"
             onclick="location.href='manga.html?id=${encodeURIComponent(item.id)}'">
            <div class="trending-cover">
                <img src="${item.cover}" alt="${escapeHtml(item.title)}"
                     onerror="this.src='assets/logo.png'">
            </div>
            <div class="trending-info">
                <h3 class="trending-title">${escapeHtml(item.title)}</h3>
                ${item.rating !== "" ? `
                <div class="trending-rating">
                    <i data-lucide="star"></i>
                    <span>${escapeHtml(item.rating)}</span>
                </div>` : ""}
            </div>
        </div>
    `).join("");
    if (window.lucide) lucide.createIcons();
}

function renderResults(list) {
    if (!resultsList) return;

    resultCount.textContent =
        `${list.length} résultat${list.length > 1 ? "s" : ""}`;

    if (!list.length) {
        resultsList.innerHTML = "";
        emptyView?.classList.remove("hidden");
        return;
    }

    emptyView?.classList.add("hidden");
    resultsList.classList.remove("hidden");

    resultsList.innerHTML = list.map(item => `
        <div class="result-card">
            <div class="result-cover">
                <img src="${item.cover}" alt="${escapeHtml(item.title)}"
                     onerror="this.src='assets/logo.png'">
            </div>
            <div class="result-content">
                <h3 class="result-title">${escapeHtml(item.title)}</h3>
                <p class="result-chapter">
                    ${item.chapter ? `Chapitre ${escapeHtml(item.chapter)}` : "Disponible"}
                </p>
                <div class="result-footer">
                    ${item.rating !== "" ? `
                    <div class="result-rating">
                        <i data-lucide="star"></i>
                        <span>${escapeHtml(item.rating)}</span>
                    </div>` : ""}
                    <button class="read-button" data-id="${encodeURIComponent(item.id)}">
                        <i data-lucide="book-open"></i>
                        <span>Voir</span>
                    </button>
                </div>
            </div>
        </div>
    `).join("");

    document.querySelectorAll(".read-button").forEach(button => {
        button.onclick = () => {
            location.href = `manga.html?id=${button.dataset.id}`;
        };
    });

    if (window.lucide) lucide.createIcons();
}

function applyFilters() {
    const value = searchInput?.value.trim().toLowerCase() || "";

    filteredMangas = mangas.filter(item => {
        const matchesText =
            !value ||
            item.title.toLowerCase().includes(value) ||
            item.author.toLowerCase().includes(value);

        const matchesCategory =
            activeCategory === "all" ||
            item.category.includes(activeCategory.toLowerCase()) ||
            item.type.includes(activeCategory.toLowerCase());

        return matchesText && matchesCategory;
    });

    renderResults(filteredMangas);
}

searchInput?.addEventListener("input", applyFilters);

clearSearch?.addEventListener("click", () => {
    searchInput.value = "";
    activeCategory = "all";
    categoryCards.forEach(card => card.classList.remove("active"));
    applyFilters();
    searchInput.focus();
});

categoryCards.forEach(card => {
    const value = card.dataset.category || "all";
    if (value === activeCategory) card.classList.add("active");

    card.addEventListener("click", () => {
        categoryCards.forEach(item => item.classList.remove("active"));
        card.classList.add("active");
        activeCategory = value;
        applyFilters();
    });
});

document.getElementById("discover-button")?.addEventListener("click", () => {
    searchInput.value = "";
    activeCategory = "all";
    categoryCards.forEach(card => card.classList.remove("active"));
    applyFilters();
});

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"
    }[ch]));
}

document.addEventListener("DOMContentLoaded", loadSearch);
