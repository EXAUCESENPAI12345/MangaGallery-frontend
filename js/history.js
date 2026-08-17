const HISTORY_KEY = "manga_gallery_history";

function getHistory() {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
}

function saveHistory(list) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 100)));
}

const historyList = document.getElementById("history-list");
const searchInput = document.getElementById("history-search");
const filterButtons = document.querySelectorAll(".filter-button");
const loadingView = document.getElementById("loading-view");
const emptyView = document.getElementById("empty-view");
const actionsBar = document.getElementById("history-actions");
let currentFilter = "all";

function renderHistory() {
    const q = searchInput?.value.trim().toLowerCase() || "";
    const items = getHistory().filter(item => {
        const textMatch = !q || String(item.title || "").toLowerCase().includes(q);
        return textMatch;
    });

    historyList.innerHTML = items.length ? items.map(item => `
        <article class="history-card" data-id="${item.id}">
            <img src="${item.cover || 'assets/logo.png'}" alt="">
            <div>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${item.chapter ? `Chapitre ${escapeHtml(item.chapter)}` : "Lecture récente"}</p>
            </div>
            <button class="continue-reading" data-id="${item.id}">Lire</button>
        </article>
    `).join("") : "";

    emptyView?.classList.toggle("hidden", items.length > 0);
    actionsBar?.classList.toggle("hidden", items.length === 0);

    document.querySelectorAll(".continue-reading").forEach(button => {
        button.addEventListener("click", event => {
            event.stopPropagation();
            location.href = `reader.html?id=${encodeURIComponent(button.dataset.id)}`;
        });
    });
}

searchInput?.addEventListener("input", renderHistory);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        button.classList.add("active");
        currentFilter = button.dataset.filter || "all";
        renderHistory();
    });
});

document.getElementById("clear-history")?.addEventListener(
    "click",
    () => {
        saveHistory([]);
        renderHistory();
    }
);

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"
    }[ch]));
}

document.addEventListener("DOMContentLoaded", renderHistory);
