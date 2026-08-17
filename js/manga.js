/*
==================================
MANGA GALLERY
MANGA DETAIL
==================================
*/

const params = new URLSearchParams(window.location.search);
const mangaId = params.get("id");

const mangaCover = document.getElementById("manga-cover");
const mangaTitle = document.getElementById("manga-title");
const mangaMeta = document.getElementById("manga-meta");
const mangaDescription = document.getElementById("manga-description");
const mangaAuthor = document.getElementById("manga-author");
const mangaStatus = document.getElementById("manga-status");
const mangaType = document.getElementById("manga-type");
const mangaRating = document.getElementById("manga-rating");
const mangaGenres = document.getElementById("manga-genres");
const chapterList = document.getElementById("chapter-list");
const relatedList = document.getElementById("related-list");
const loadingView = document.getElementById("loading-view");
const emptyView = document.getElementById("empty-view");
const favoriteButton = document.getElementById("favorite-button");
const startReadingButton = document.getElementById("start-reading");

let mangaData = null;

function normaliseItem(data) {
    const categories = data?.categories || data?.genres || data?.category || [];
    return {
        ...data,
        title: data?.title || data?.name || "Sans titre",
        cover: data?.cover_url || data?.cover || data?.image || "assets/logo.png",
        description: data?.description || data?.synopsis || "",
        author: data?.author || data?.author_name || "",
        status: data?.status || "Disponible",
        type: data?.type || "Manga",
        rating: data?.rating ?? data?.score ?? "",
        categories: Array.isArray(categories) ? categories : [categories].filter(Boolean)
    };
}

function getFavorites() {
    return JSON.parse(localStorage.getItem("manga_gallery_favorites") || "[]");
}

function setFavorites(list) {
    localStorage.setItem("manga_gallery_favorites", JSON.stringify(list));
}

function isFavorite(id) {
    return getFavorites().some(item => String(item.id) === String(id));
}

function setFavoriteState() {
    if (!favoriteButton) return;
    favoriteButton.classList.toggle("active", isFavorite(mangaId));
}

async function loadManga() {
    if (!mangaId) {
        showEmpty("Manga introuvable.");
        return;
    }

    loadingView?.classList.remove("hidden");
    emptyView?.classList.add("hidden");

    try {
        const payload = await apiGet(`/mangas/${encodeURIComponent(mangaId)}`);
        const data = extractObject(payload);

        if (!data || !data.id && !data.title && !data.name) {
            throw new Error("Manga introuvable.");
        }

        mangaData = normaliseItem(data);
        renderManga(mangaData);

        try {
            const chapterPayload = await apiGet("/chapters", {
                manga_id: mangaId,
                page: 1
            });
            renderChapters(extractItems(chapterPayload));
        } catch (chapterError) {
            console.warn("Chapitres:", chapterError);
            renderChapters([]);
        }

        try {
            const relatedPayload = await apiGet("/mangas", { page: 1 });
            const related = extractItems(relatedPayload)
                .filter(item => String(item.id) !== String(mangaId))
                .slice(0, 6)
                .map(normaliseItem);
            renderRelated(related);
        } catch (_) {
            renderRelated([]);
        }
    } catch (error) {
        showEmpty(error.message || "Contenu indisponible.");
    } finally {
        loadingView?.classList.add("hidden");
    }
}

function renderManga(data) {
    mangaTitle.textContent = data.title;
    mangaDescription.textContent = data.description;
    mangaAuthor.textContent = data.author || "—";
    mangaStatus.textContent = data.status;
    mangaType.textContent = data.type;
    mangaRating.textContent = data.rating === "" ? "—" : data.rating;

    if (mangaCover) {
        mangaCover.innerHTML = `
            <img src="${data.cover}" alt="${escapeHtml(data.title)}"
                 onerror="this.src='assets/logo.png'">
        `;
    }

    if (mangaMeta) {
        mangaMeta.innerHTML = `
            <span>${escapeHtml(data.status)}</span>
            <span>${escapeHtml(data.type)}</span>
        `;
    }

    renderGenres(data.categories);
    setFavoriteState();
}

function renderGenres(genres) {
    mangaGenres.innerHTML = "";
    genres.forEach(genre => {
        const name = typeof genre === "object"
            ? (genre.name || genre.title || "")
            : genre;
        if (!name) return;
        const element = document.createElement("span");
        element.className = "genre-item";
        element.textContent = name;
        mangaGenres.appendChild(element);
    });
}

function renderChapters(chapters) {
    chapterList.innerHTML = "";

    if (!chapters.length) {
        chapterList.innerHTML =
            `<p class="empty-view">Aucun chapitre publié pour le moment.</p>`;
        return;
    }

    chapters.forEach(chapter => {
        const id = chapter.id;
        const item = document.createElement("button");
        item.className = "chapter-item";
        item.innerHTML = `
            <span class="chapter-title">
                ${escapeHtml(chapter.title || `Chapitre ${chapter.number ?? chapter.chapter_number ?? id}`)}
            </span>
            <span class="chapter-date">
                ${escapeHtml(chapter.created_at || chapter.date || "")}
            </span>
        `;
        item.addEventListener("click", () => {
            location.href =
                `reader.html?id=${encodeURIComponent(mangaId)}&chapter=${encodeURIComponent(id)}`;
        });
        chapterList.appendChild(item);
    });
}

function renderRelated(list) {
    relatedList.innerHTML = list.map(item => `
        <button class="related-card" onclick="location.href='manga.html?id=${encodeURIComponent(item.id)}'">
            <img src="${item.cover}" alt="${escapeHtml(item.title)}"
                 onerror="this.src='assets/logo.png'">
            <span>${escapeHtml(item.title)}</span>
        </button>
    `).join("");
}

favoriteButton?.addEventListener("click", () => {
    if (!mangaData) return;
    const list = getFavorites();
    const index = list.findIndex(item => String(item.id) === String(mangaData.id));

    if (index >= 0) {
        list.splice(index, 1);
    } else {
        list.unshift({
            id: mangaData.id,
            title: mangaData.title,
            cover: mangaData.cover,
            type: mangaData.type,
            rating: mangaData.rating
        });
    }

    setFavorites(list.slice(0, 100));
    setFavoriteState();
});

startReadingButton?.addEventListener("click", () => {
    if (!mangaData) return;
    const firstChapter = chapterList.querySelector("[data-chapter-id]")?.dataset.chapterId;
    location.href =
        firstChapter
            ? `reader.html?id=${encodeURIComponent(mangaId)}&chapter=${encodeURIComponent(firstChapter)}`
            : `reader.html?id=${encodeURIComponent(mangaId)}`;
});

document.getElementById("share-button")?.addEventListener("click", async () => {
    if (!navigator.share) return;
    try {
        await navigator.share({
            title: mangaTitle.textContent,
            text: mangaDescription.textContent,
            url: location.href
        });
    } catch (_) {}
});

document.getElementById("go-home")?.addEventListener(
    "click",
    () => location.href = "index.html"
);

function showEmpty(message) {
    loadingView?.classList.add("hidden");
    emptyView?.classList.remove("hidden");
    document.getElementById("empty-message").textContent = message;
}

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"
    }[ch]));
}

document.addEventListener("DOMContentLoaded", () => {
    loadManga();
    if (window.lucide) lucide.createIcons();
});
