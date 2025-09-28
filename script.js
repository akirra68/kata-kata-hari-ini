const QUOTES_JSON = 'data/quotes.json';

/* DOM cache */
const card = document.getElementById('quote-card');
const quoteEl = document.getElementById('quote');
const authorEl = document.getElementById('author');
const roleEl = document.getElementById('role');
const imgEl = document.getElementById('author-img');
const btnGenerate = document.getElementById('generate-btn');
const btnCopy = document.getElementById('copy-btn');
const btnFav = document.getElementById('fav-btn');
const themeToggle = document.getElementById('theme-toggle');
const toastEl = document.getElementById('toast');
const spinner = document.getElementById('spinner');

const sidebar = document.getElementById('sidebar');
const favList = document.getElementById('fav-list');
const toggleSidebarBtn = document.getElementById('toggle-sidebar');
const closeSidebarBtn = document.getElementById('close-sidebar');

/* state */
let quotes = [];
let currentQuote = null;
let favorites = JSON.parse(localStorage.getItem('kkhi_favorites') || '[]');

/* THEME */
function initTheme() {
    const saved = localStorage.getItem('kkhi_theme');
    const dark = saved === 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    themeToggle.innerText = dark ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-pressed', dark);
}
themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('kkhi_theme', next);
    themeToggle.innerText = next === 'dark' ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-pressed', next === 'dark');
});

/* TOAST */
function showToast(text, ms = 1600) {
    toastEl.innerText = text;
    toastEl.classList.add('show');
    setTimeout(() => toastEl.classList.remove('show'), ms);
}

/* LOAD QUOTES */
async function loadQuotes() {
    try {
        spinner.classList.add('show');
        const res = await fetch(QUOTES_JSON, { cache: 'no-store' });
        if (!res.ok) throw new Error('Network not ok');
        quotes = await res.json();
    } catch (err) {
        console.error('Gagal memuat quotes:', err);
        quoteEl.innerText = 'Gagal memuat data kutipan.';
    } finally {
        spinner.classList.remove('show');
    }
}

/* DISPLAY QUOTE */
function displayQuote(obj) {
    if (!obj) return;
    currentQuote = obj;
    quoteEl.innerText = `“${obj.quote}”`;
    authorEl.innerText = obj.author || '';
    roleEl.innerText = obj.role || '';
    if (obj.image) imgEl.src = obj.image;
    else imgEl.removeAttribute('src');
    card.classList.add('has-quote');
    updateFavButton();
}

/* RANDOM QUOTE */
function showRandom() {
    if (!quotes.length) return showToast('Data kutipan kosong');
    const rand = quotes[Math.floor(Math.random() * quotes.length)];
    displayQuote(rand);
}

/* COPY */
async function copyQuote() {
    if (!currentQuote) return showToast('Belum ada kutipan untuk disalin');
    const text = `${quoteEl.innerText}\n— ${authorEl.innerText}${roleEl.innerText ? ', ' + roleEl.innerText : ''}`;
    try {
        await navigator.clipboard.writeText(text);
        showToast('Tersalin ke clipboard');
    } catch {
        showToast('Gagal menyalin');
    }
}

/* FAVORIT */
function updateFavButton() {
    if (!currentQuote) {
        btnFav.innerText = '☆ Favorit';
        return;
    }
    const exists = favorites.some(f => f.quote === currentQuote.quote && f.author === currentQuote.author);
    btnFav.innerText = exists ? '★ Favorit' : '☆ Favorit';
}
btnFav.addEventListener('click', () => {
    if (!currentQuote) return showToast('Tidak ada kutipan untuk difavoritkan');
    const idx = favorites.findIndex(f => f.quote === currentQuote.quote && f.author === currentQuote.author);
    if (idx >= 0) {
        favorites.splice(idx, 1);
        showToast('Dihapus dari favorit');
    } else {
        favorites.push({ ...currentQuote, date: new Date().toISOString() });
        showToast('Ditambahkan ke favorit');
    }
    localStorage.setItem('kkhi_favorites', JSON.stringify(favorites));
    updateFavButton();
    renderFavorites();
});

/* SIDEBAR */
function openSidebar() { document.body.classList.add('sidebar-open'); sidebar.setAttribute('aria-hidden', 'false'); }
function closeSidebar() { document.body.classList.remove('sidebar-open'); sidebar.setAttribute('aria-hidden', 'true'); }
function toggleSidebar() { document.body.classList.contains('sidebar-open') ? closeSidebar() : openSidebar(); }
toggleSidebarBtn.addEventListener('click', e => { e.stopPropagation(); toggleSidebar(); });
closeSidebarBtn.addEventListener('click', e => { e.stopPropagation(); closeSidebar(); });

/* RENDER FAVORITES */
function renderFavorites() {
    favList.innerHTML = '';
    const list = [...favorites].reverse();
    if (!list.length) {
        favList.innerHTML = '<li class="fav-item"><div class="fav-left"><span class="fav-quote">Belum ada favorit.</span></div></li>';
        return;
    }
    list.forEach((f, idx) => {
        const li = document.createElement('li');
        li.className = 'fav-item';
        const no = idx + 1;
        const timeStr = new Date(f.date || Date.now()).toLocaleString('id-ID');
        li.innerHTML = `
      <div class="fav-left" data-idx="${idx}">
        <div><span class="fav-num">${no}.</span><span class="fav-quote">“${escapeHtml(truncate(f.quote, 120))}”</span></div>
        <div class="fav-meta">— ${escapeHtml(f.author || '')}${f.role ? ', ' + escapeHtml(f.role) : ''} · ${escapeHtml(timeStr)}</div>
      </div>
      <div><button class="fav-remove" title="Hapus favorit" aria-label="Hapus favorit">✖</button></div>
    `;
        li.querySelector('.fav-left').addEventListener('click', () => {
            const originalIndex = favorites.length - 1 - idx;
            const item = favorites[originalIndex];
            if (item) displayQuote(item);
            closeSidebar();
        });
        li.querySelector('.fav-remove').addEventListener('click', (ev) => {
            ev.stopPropagation();
            const originalIndex = favorites.length - 1 - idx;
            favorites.splice(originalIndex, 1);
            localStorage.setItem('kkhi_favorites', JSON.stringify(favorites));
            renderFavorites();
            updateFavButton();
            showToast('Dihapus dari favorit');
        });
        favList.appendChild(li);
    });
}

/* Helpers */
function truncate(str, len = 120) { return str && str.length > len ? str.slice(0, len - 1) + '…' : (str || ''); }
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }

/* Events */
btnGenerate.addEventListener('click', showRandom);
btnCopy.addEventListener('click', copyQuote);

/* Init */
initTheme();
loadQuotes();
renderFavorites();
card.classList.remove('has-quote');
