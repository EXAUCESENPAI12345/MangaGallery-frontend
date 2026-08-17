/*
==================================
MANGA GALLERY
READER
==================================
*/

const readerParams = new URLSearchParams(window.location.search);
const mangaId = readerParams.get("id");
let chapterId = readerParams.get("chapter");
let chapterData = null;

const mangaTitle = document.getElementById("manga-title");
const chapterTitle = document.getElementById("chapter-title");
const readerPages = document.getElementById("reader-pages");
const loadingView = document.getElementById("reader-loading");
const favoriteButton = document.getElementById("favorite-button");
const menuButton = document.getElementById("settings-button");
const readerMenu = document.getElementById("reader-menu");
const backToTop = document.getElementById("back-to-top");

function setLoading(value) {
    loadingView?.classList.toggle("hidden", !value);
    readerPages?.classList.toggle("hidden", value);
}

function rememberHistory(chapter, manga) {
    if (!manga) return;

    const history = JSON.parse(
        localStorage.getItem("manga_gallery_history") || "[]"
    ).filter(item => String(item.id) !== String(manga.id));

    history.unshift({
        id: manga.id,
        title: manga.title || manga.name || "Manga",
        cover: manga.cover_url || manga.cover || manga.image || "assets/logo.png",
        type: manga.type || "manga",
        chapter: chapter?.title || chapter?.number || chapter?.chapter_number || ""
    });

    localStorage.setItem(
        "manga_gallery_history",
        JSON.stringify(history.slice(0, 100))
    );
}

async function loadChapter() {
    if (!mangaId) {
        setLoading(false);
        return;
    }

    setLoading(true);

    try {
        const chaptersPayload = await apiGet("/chapters", {
            manga_id: mangaId,
            page: 1
        });

        const chapters = extractItems(chaptersPayload);

        if (!chapterId) {
            chapterId = chapters[0]?.id;
        }

        if (!chapterId) {
            throw new Error("Aucun chapitre disponible.");
        }

        const chapterPayload = await apiGet(`/chapters/${encodeURIComponent(chapterId)}`);
        const chapter = extractObject(chapterPayload);
        const readPayload = await apiGet(`/chapters/${encodeURIComponent(chapterId)}/read`);
        const readData = extractObject(readPayload);

        // pages are returned by chapter.to_dict() in the /read response.
        const pages = Array.isArray(readData.pages)
            ? readData.pages
            : (Array.isArray(chapter.pages) ? chapter.pages : []);

        chapterData = {
            ...chapter,
            ...readData,
            pages
        };

        const mangaPayload = await apiGet(`/mangas/${encodeURIComponent(mangaId)}`);
        const manga = extractObject(mangaPayload);

        mangaTitle.textContent = manga.title || manga.name || "Manga";
        chapterTitle.textContent =
            chapter.title ||
            `Chapitre ${chapter.number ?? chapter.chapter_number ?? chapterId}`;

        readerPages.innerHTML = pages.length
            ? pages.map(page => {
                const src = typeof page === "string"
                    ? page
                    : (page.image_url || page.url || page.image || page.path || "");
                return src
                    ? `<img src="${src}" loading="lazy" alt="Page du manga"
                           onerror="this.style.display='none'">`
                    : "";
            }).join("")
            : `<div class="empty-view"><h3>Pages indisponibles</h3><p>Ce chapitre n'a pas encore de pages publiées.</p></div>`;

        rememberHistory(chapter, manga);
        setLoading(false);
    } catch (error) {
        console.error("Reader:", error);
        readerPages.innerHTML =
            `<div class="empty-view"><h3>Lecture indisponible</h3><p>${escapeHtml(error.message)}</p></div>`;
        setLoading(false);
    }
}

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"
    }[ch]));
}

document.getElementById("previous-chapter")?.addEventListener(
    "click",
    () => {
        if (chapterData?.previous?.id) {
            location.href = `reader.html?id=${encodeURIComponent(mangaId)}&chapter=${encodeURIComponent(chapterData.previous.id)}`;
        }
    }
);

document.getElementById("next-chapter")?.addEventListener(
    "click",
    () => {
        if (chapterData?.next?.id) {
            location.href = `reader.html?id=${encodeURIComponent(mangaId)}&chapter=${encodeURIComponent(chapterData.next.id)}`;
        }
    }
);

favoriteButton?.addEventListener("click", () => {
    window.location.href = `manga.html?id=${encodeURIComponent(mangaId)}`;
});

menuButton?.addEventListener("click", () => {
    readerMenu?.classList.toggle("hidden");
});

document.addEventListener("click", event => {
    if (
        readerMenu &&
        menuButton &&
        !readerMenu.contains(event.target) &&
        !menuButton.contains(event.target)
    ) {
        readerMenu.classList.add("hidden");
    }
});

document.getElementById("fullscreen-button")?.addEventListener(
    "click",
    () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.();
        } else {
            document.exitFullscreen?.();
        }
    }
);

document.getElementById("bookmark-button")?.addEventListener(
    "click",
    () => {
        if (chapterId) {
            localStorage.setItem(
                `manga_gallery_bookmark_${mangaId}`,
                chapterId
            );
            if (typeof showToast === "function") {
                showToast("Chapitre enregistré.");
            }
        }
    }
);

backToTop?.addEventListener(
    "click",
    () => window.scrollTo({ top: 0, behavior: "smooth" })
);

document.addEventListener("DOMContentLoaded", () => {
    loadChapter();
    if (window.lucide) lucide.createIcons();
});
