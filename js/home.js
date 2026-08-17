/*
==================================
MANGA GALLERY
HOME
==================================
*/

const heroSlider = document.getElementById("hero-slider");
const continueContainer = document.getElementById("continue-container");
const popularContainer = document.getElementById("popular-container");
const latestContainer = document.getElementById("latest-container");
const webtoonContainer = document.getElementById("webtoon-container");
const recommendedContainer = document.getElementById("recommended-container");
const updatesContainer = document.getElementById("updates-container");

function toMangaItem(item) {
    const categories = item.categories || item.genres || item.category || [];
    return {
        ...item,
        title: item.title || item.name || "Sans titre",
        cover: item.cover_url || item.cover || item.image || item.thumbnail || "assets/logo.png",
        description: item.description || item.synopsis || "",
        rating: item.rating ?? item.score ?? "",
        chapter: item.latest_chapter || item.chapter || item.chapter_count || "",
        type: item.type || "manga",
        status: item.status || "Disponible",
        author: item.author || item.author_name || "",
        categories: Array.isArray(categories) ? categories : [categories].filter(Boolean)
    };
}

function normaliseMangas(payload) {
    return extractItems(payload).map(toMangaItem);
}

function emptyMessage(container, message = "Aucun manga disponible pour le moment.") {
    if (!container) return;
    container.innerHTML = `
        <div class="empty-view">
            <div class="empty-icon">📚</div>
            <h3>${message}</h3>
            <p>Les mangas seront ajoutés depuis le panneau d'administration.</p>
        </div>
    `;
}

function createCard(item) {
    return `
        <article class="manga-card"
            onclick="location.href='manga.html?id=${encodeURIComponent(item.id)}'">
            <div class="manga-cover">
                <img src="${item.cover}" alt="${escapeHtml(item.title)}"
                     onerror="this.src='assets/logo.png'">
                ${item.badge ? `<span class="manga-badge">${escapeHtml(item.badge)}</span>` : ""}
                ${item.rating !== "" ? `
                    <div class="manga-rating">
                        <i data-lucide="star"></i>
                        <span>${escapeHtml(item.rating)}</span>
                    </div>` : ""}
            </div>
            <div class="manga-info">
                <h3 class="manga-title">${escapeHtml(item.title)}</h3>
                <p class="manga-chapter">
                    ${item.chapter ? `Chapitre ${escapeHtml(item.chapter)}` : "Disponible"}
                </p>
                <div class="manga-meta">
                    <span class="manga-status">${escapeHtml(item.status)}</span>
                    <span class="manga-type">${escapeHtml(item.type)}</span>
                </div>
            </div>
        </article>
    `;
}

function renderList(container, list) {
    if (!container) return;
    if (!list.length) {
        emptyMessage(container);
        return;
    }
    container.innerHTML = list.map(createCard).join("");
    if (window.lucide) lucide.createIcons();
}

function renderHero(list) {
    if (!heroSlider) return;

    const heroes = list.slice(0, 4);
    heroSlider.innerHTML = heroes.length
        ? heroes.map(item => `
            <div class="swiper-slide">
                <div class="hero-card">
                    <img src="${item.cover}" alt="${escapeHtml(item.title)}"
                         onerror="this.src='assets/logo.png'">
                    <div class="hero-overlay">
                        <h2>${escapeHtml(item.title)}</h2>
                        <p>${escapeHtml(item.description)}</p>
                        <a href="manga.html?id=${encodeURIComponent(item.id)}"
                           class="hero-button">
                            <i data-lucide="play"></i>
                            <span>Voir le manga</span>
                        </a>
                    </div>
                </div>
            </div>
        `).join("")
        : "";

    if (window.lucide) lucide.createIcons();
}

function renderContinue() {
    const history = JSON.parse(
        localStorage.getItem("manga_gallery_history") || "[]"
    );
    renderList(continueContainer, history.slice(0, 6).map(toMangaItem));
}

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"
    }[ch]));
}

async function loadHome() {
    try {
        const payload = await apiGet("/mangas", { page: 1 });
        const mangas = normaliseMangas(payload);

        renderHero(mangas);
        renderContinue();

        const popular = [...mangas].sort(
            (a, b) => Number(b.rating || 0) - Number(a.rating || 0)
        );

        const latest = [...mangas].reverse();
        const webtoons = mangas.filter(
            item => String(item.type).toLowerCase().includes("webtoon")
        );

        renderList(popularContainer, popular.slice(0, 12));
        renderList(latestContainer, latest.slice(0, 12));
        renderList(
            webtoonContainer,
            webtoons.slice(0, 12)
        );
        renderList(
            recommendedContainer,
            popular.slice(0, 8)
        );
        renderList(
            updatesContainer,
            latest.slice(0, 8)
        );
    } catch (error) {
        console.error("Home API:", error);
        [
            popularContainer,
            latestContainer,
            webtoonContainer,
            recommendedContainer,
            updatesContainer
        ].forEach(container => emptyMessage(container, "Backend indisponible."));
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    await loadHome();

    if (window.Swiper && document.querySelector(".heroSwiper")) {
        new Swiper(".heroSwiper", {
            loop: true,
            speed: 700,
            spaceBetween: 20,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            }
        });
    }
});
