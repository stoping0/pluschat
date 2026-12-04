/* PlusChat — статичный фронтенд. API: https://pluschat.ydanyaroblox638.workers.dev */
'use strict';

const API = 'https://pluschat.ydanyaroblox638.workers.dev';
const TOKEN_KEY = 'pluschat_token';
const SETTINGS_KEY = 'pluschat_settings';
const LOGO_DATA_URI = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AABFzklEQVR4nO3deZxd5X3n+c9zzl1qL62lKu27ENolVoHBdsDBxk5sjDG77Uln6cl00t3zmtdMx9NJxwlxv9JxxtMeb3G84IV4icF4A+/EYGMMSCA2CQFCCLTvqu0u5zzzx3OOqiS0lESV7j33+b5fr0LU1XZUde75fZ/dWGstIiIi4pWg1hcgIiIi554CgIiIiIcUAERERDykACAiIuIhBQAREREPKQCIiIh4SAFARETEQwoAIiIiHlIAEBER8ZACgIiIiIcUAERERDykACAiIuIhBQAREREPKQCIiIh4SAFARETEQwoAIiIiHlIAEBER8ZACgIiIiIcUAERERDykACAiIuIhBQAREREPKQCIiIh4SAFARETEQwoAIiIiHlIAEBER8ZACgIiIiIcUAERERDykACAiIuIhBQAREREPKQCIiIh4SAFARETEQwoAIiIiHlIAEBER8ZACgIiIiIcUAERERDykACAiIuIhBQAREREPKQCIiIh4SAFARETEQwoAIiIiHlIAEBER8ZACgIiIiIcUAERERDykACAiIuIhBQAREREPKQCIiIh4SAFARETEQwoAIiIiHlIAEBER8ZACgIiIiIcUAERERDykACAiIuIhBQAREREPKQCIiIh4SAFARETEQwoAIiIiHlIAEBER8ZACgIiIiIcUAERERDykACAiIuIhBQAREREPKQCIiIh4SAFARETEQwoAIiIiHlIAEBER8ZACgIiIiIcUAERERDykACAiIuIhBQAREREPKQCIiIh4SAFARETEQwoAIiIiHlIAEBER8ZACgIiIiIcUAERERDykACAiIuIhBQAREREPKQCIiIh4SAFARETEQwoAIiIiHlIAEBER8ZACgIiIiIcUAERERDykACAiIuIhBQAREREPKQCIiIh4SAFARETEQwoAIiIiHlIAEBER8ZACgIiIiIcUAERERDykACAiIuIhBQAREREPKQCIiIh4SAFARETEQwoAIiIiHlIAEBER8VCu1hcgDc5awA77f4Z9Puz/RV7HgEl+BDBm2OvmJL9HREZKAUDeuLTIH/0R96MJIAgZeoDX7Aql0cQR2JhjQoIxKByIjJyx1qoJJiNn7bEF3wDBKXJkVIaBQ9B/CAZ7odzvPkp9Qz9GFT20ZYgJIN8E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'; // подставляется при сборке (base64 logo.png)

const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = (x) => (x && (x.id || x._id)) || x;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------- state ---------------- */
let me = null;
let token = localStorage.getItem(TOKEN_KEY) || '';
let chats = [];
let currentChatId = null;
let currentPeer = null;
let messagesCache = {}; // chatId -> messages[]
let activeFolder = 'all';
let msgFilter = '';
let chatPoll = null, listPoll = null;
let lastSeenMsgIds = {};
let replyTo = null; // сообщение, на которое отвечаем
let menuMsgId = null; // сообщение, для которого открыто меню
let menuOpenedAt = 0; // когда открыто меню (защита от закрытия синтетическим кликом после долгого нажатия)
const REACT_EMOJIS = ['👍', '❤️', '🔥', '🎉', '😂', '😮', '😢', '🙏'];

const DEFAULT_SETTINGS = {
  theme: 'system', accent: 'orange', chatBg: 'solid', fontSize: 15,
  notifications: true, sound: true, enterToSend: true, language: 'ru',
  lastSeen: 'everyone', autoDownload: true, saveData: false,
  folders: [], // {id, name, chatIds: []}
};
let settings = loadSettings();
function loadSettings() {
  try { return Object.assign({}, DEFAULT_SETTINGS, JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}')); }
  catch (e) { return Object.assign({}, DEFAULT_SETTINGS); }
}
function saveSettings() { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); }

/* ---------------- i18n ---------------- */
const I18N = {
  ru: { nav_chats: 'Чаты', nav_search: 'Поиск', nav_settings: 'Настройки',
        welcome_title: 'Чем могу помочь?', welcome_sub: 'Выберите чат или воспользуйтесь быстрыми действиями' },
  en: { nav_chats: 'Chats', nav_search: 'Search', nav_settings: 'Settings',
        welcome_title: 'What can I help with?', welcome_sub: 'Pick a chat or use a quick action' },
};
function applyI18n() {
  const d = I18N[settings.language] || I18N.ru;
  $$('[data-i18n]').forEach((el) => { const k = el.dataset.i18n; if (d[k]) el.textContent = d[k]; });
}

/* ---------------- settings apply ---------------- */
function applySettings() {
  const root = document.documentElement;
  root.dataset.theme = settings.theme;
  root.dataset.accent = settings.accent;
  root.dataset.chatbg = settings.chatBg;
  root.style.setProperty('--msg-font', settings.fontSize + 'px');
  document.documentElement.lang = settings.language === 'en' ? 'en' : 'ru';
  applyI18n();
  renderFolderChips();
}

/* ---------------- api ---------------- */
let apiDown = false;
function setApiDown(v) {
  apiDown = v;
  $('#api-banner').classList.toggle('hidden', !v);
}
async function api(path, opts) {
  opts = opts || {};
  const headers = { 'Content-Type': 'application/json' };
  if (opts.auth !== false && token) headers['Authorization'] = 'Bearer ' + token;
  let res;
  try {
    res = await fetch(API + path, { method: opts.method || 'GET', headers, body: opts.body ? JSON.stringify(opts.body) : undefined });
  } catch (e) {
    setApiDown(true);
    throw new Error('Сервер недоступен. Проверьте соединение и попробуйте позже.');
  }
  let data = {};
  try { data = await res.json(); } catch (e) { data = {}; }
  if (!res.ok || data.ok === false) {
    if (res.status === 401) {
      // 401 при входе/регистрации (auth: false) — это неверный логин или пароль, а не протухшая сессия.
      if (opts.auth === false) throw new Error(data.error || 'Неверный логин или пароль');
      logoutLocal(); throw new Error('Сессия закончилась. Войдите снова.');
    }
    throw new Error(data.error || ('Ошибка сервера: ' + res.status));
  }
  setApiDown(false);
  return data;
}

/* ---------------- toasts / sound ---------------- */
function toast(msg, isError) {
  const t = document.createElement('div');
  t.className = 'toast' + (isError ? ' error' : '');
  t.textContent = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), 3600);
}
let audioCtx = null;
function beep() {
  if (!settings.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.frequency.value = 880; o.type = 'sine';
    g.gain.setValueAtTime(0.12, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 0.25);
  } catch (e) { /* звук недоступен — не критично */ }
}

/* ---------------- helpers: users/chats ---------------- */
function displayName(u) { return (u && (u.display_name || u.name || u.username)) || 'Пользователь'; }
function userName(u) { return (u && u.username) || ''; }
function isVerified(u) { return !!(u && (u.verified || u.is_verified)); }
function isOfficialChat(c) {
  return c.type === 'official' || c.is_official === true ||
    (c.peer && (c.peer.is_official || String(c.peer.username || '').toLowerCase() === 'pluschat'));
}
function chatName(c) {
  if (!c) return 'Чат';
  if (isOfficialChat(c)) return 'PlusChat';
  if (c.type === 'group' || c.type === 'channel') return c.title || (c.type === 'channel' ? 'Канал' : 'Группа');
  return displayName(c.peer);
}
function isGroupChat(c) { return !!(c && (c.type === 'group' || c.type === 'channel')); }
function groupAvatarHTML(c, cls) {
  if (c && c.avatar) return '<span class="avatar ' + (cls || 'avatar-md') + '"><img src="' + esc(c.avatar) + '" alt=""></span>';
  return avatarHTML({ display_name: chatName(c) }, cls);
}
function chatTypeBadge(c) {
  if (c.type === 'group') return '<span class="bot-badge">Группа</span>';
  if (c.type === 'channel') return '<span class="bot-badge">Канал</span>';
  return '';
}
function avatarColor(name) {
  let h = 0; const s = String(name || '?');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360;
  return 'hsl(' + h + ', 55%, 45%)';
}
function avatarHTML(u, cls) {
  if (u && String(u.username || '').toLowerCase() === 'pluschat') {
    return '<span class="avatar ' + (cls || 'avatar-md') + '"><img src="logo.png" alt="PlusChat" onerror="this.outerHTML=\'<span>✓</span>\'"></span>';
  }
  if (u && u.avatar) {
    return '<span class="avatar ' + (cls || 'avatar-md') + '"><img src="' + esc(u.avatar) + '" alt=""></span>';
  }
  const name = displayName(u);
  const initials = name.replace(/[^A-Za-zА-Яа-яЁё0-9 ]/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?';
  return '<span class="avatar ' + (cls || 'avatar-md') + '" style="background:' + avatarColor(name) + '">' + esc(initials) + '</span>';
}
function isBot(u) { return !!(u && u.role === 'bot'); }
function botBadgeHTML(u) { return isBot(u) ? '<span class="bot-badge">Бот</span>' : ''; }
function premiumBadgeHTML(u) { return (u && u.premium) ? '<span class="premium-badge">Premium</span>' : ''; }
function fmtTime(ts) {
  if (!ts) return '';
  const d = new Date(typeof ts === 'number' ? ts : ts);
  if (isNaN(d)) return '';
  return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}
function fmtDay(ts) {
  const d = new Date(typeof ts === 'number' ? ts : ts);
  if (isNaN(d)) return '';
  const today = new Date(); const y = new Date(); y.setDate(y.getDate() - 1);
  const same = (a, b) => a.toDateString() === b.toDateString();
  if (same(d, today)) return 'Сегодня';
  if (same(d, y)) return 'Вчера';
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}
function msgDateKey(ts) { const d = new Date(typeof ts === 'number' ? ts : ts); return isNaN(d) ? '' : d.toDateString(); }

/* ---------------- auth ---------------- */
let authMode = 'login';
function showAuth() {
  $('#auth-screen').classList.remove('hidden');
  $('#main-screen').classList.add('hidden');
  $('#bottom-nav').classList.add('hidden');
}
function showMain() {
  $('#auth-screen').classList.add('hidden');
  $('#main-screen').classList.remove('hidden');
  $('#bottom-nav').classList.remove('hidden');
}
function setAuthMode(mode) {
  authMode = mode;
  $('#tab-login').classList.toggle('active', mode === 'login');
  $('#tab-register').classList.toggle('active', mode === 'register');
  $('#field-username').classList.toggle('hidden', mode !== 'register');
  $('#field-password2').classList.toggle('hidden', mode !== 'register');
  $('#auth-submit').textContent = mode === 'login' ? 'Войти' : 'Создать аккаунт';
  $('#auth-login').placeholder = mode === 'login' ? 'Email или @username' : 'you@example.com';
  $('#auth-login').previousElementSibling.textContent = mode === 'login' ? 'Email или имя пользователя' : 'Email';
  $('#auth-error').classList.add('hidden');
}
function authError(msg) {
  const el = $('#auth-error');
  el.textContent = msg; el.classList.remove('hidden');
}
async function handleAuth(e) {
  e.preventDefault();
  const login = $('#auth-login').value.trim();
  const password = $('#auth-password').value;
  const btn = $('#auth-submit');
  btn.disabled = true;
  try {
    if (authMode === 'register') {
      const username = $('#auth-username').value.trim().replace(/^@/, '');
      const password2 = $('#auth-password2').value;
      if (!username) throw new Error('Придумайте имя пользователя.');
      if (!/^[A-Za-z0-9_]{3,32}$/.test(username)) throw new Error('Username: 3–32 символа, латиница, цифры и _.');
      if (password.length < 6) throw new Error('Пароль — минимум 6 символов.');
      if (password !== password2) throw new Error('Пароли не совпадают.');
      const data = await api('/api/auth/register', { method: 'POST', auth: false, body: { username, email: login, password } });
      token = data.token; me = data.user;
      toast('Добро пожаловать в PlusChat! Официальный чат уже ждёт вас ✓');
    } else {
      if (!login || !password) throw new Error('Заполните email/username и пароль.');
      const data = await api('/api/auth/login', { method: 'POST', auth: false, body: { login, password } });
      token = data.token; me = data.user;
      toast('С возвращением, ' + displayName(me) + '!');
    }
    localStorage.setItem(TOKEN_KEY, token);
    await enterApp();
  } catch (err) {
    authError(err.message || 'Не удалось войти.');
  } finally { btn.disabled = false; }
}
function logoutLocal() {
  token = ''; me = null; currentChatId = null; chats = []; messagesCache = {};
  localStorage.removeItem(TOKEN_KEY);
  document.body.classList.remove('chat-open');
  stopPolling();
  showAuth();
}
async function logout() {
  try { if (token) await api('/api/auth/logout', { method: 'POST' }); } catch (e) { /* всё равно выходим */ }
  logoutLocal();
  toast('Вы вышли из аккаунта.');
}

/* ---------------- app boot ---------------- */
async function enterApp() {
  showMain();
  renderMe();
  await loadChats();
  loadPlusCoin();
  startPolling();
}
async function boot() {
  applySettings();
  // Логотип: если logo.png недоступен (например, файл ещё не залит) — подменяем на встроенный data URI
  $$('img[src="logo.png"]').forEach((img) => {
    img.addEventListener('error', function onErr() {
      img.removeEventListener('error', onErr);
      if (LOGO_DATA_URI && LOGO_DATA_URI.indexOf('data:') === 0) img.src = LOGO_DATA_URI;
    });
  });
  if (!token) { showAuth(); return; }
  try {
    const data = await api('/api/me');
    me = data.user;
    await enterApp();
  } catch (e) {
    // /api/me не сработал: либо токен протух, либо сервер недоступен
    if (apiDown) { showAuth(); toast('Сервер PlusChat недоступен — попробуйте позже.', true); }
    else { logoutLocal(); }
  }
}
function renderMe() {
  if (!me) return;
  $('#me-avatar').outerHTML = avatarHTML(me, 'avatar-md').replace('class="avatar', 'id="me-avatar" class="avatar');
  $('#me-name').textContent = displayName(me);
  $('#me-premium-badge').classList.toggle('hidden', !(me.premium));
  $('#me-username').textContent = userName(me) ? '@' + userName(me) : '';
  $('#profile-avatar').outerHTML = avatarHTML(me, 'avatar-lg').replace('class="avatar', 'id="profile-avatar" class="avatar');
  $('#profile-premium').textContent = (me.premium_until && me.premium_until > Date.now()) ? 'Premium активен до ' + new Date(me.premium_until).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  $('#profile-avatar').outerHTML = avatarHTML(me, 'avatar-lg').replace('class="avatar', 'id="profile-avatar" class="avatar');
  $('#profile-name').value = me.display_name || '';
  $('#profile-bio').value = me.bio || '';
  $('#profile-username').value = userName(me) ? '@' + userName(me) : '';
}

/* ---------------- chats list ---------------- */
function filteredChats() {
  let list = chats.slice();
  if (activeFolder !== 'all') {
    const f = (settings.folders || []).find((x) => x.id === activeFolder);
    if (f) list = list.filter((c) => (f.chatIds || []).includes(uid(c)));
  }
  const q = ($('#chat-search').value || '').trim().toLowerCase();
  if (q) {
    list = list.filter((c) => {
      const hay = (chatName(c) + ' ' + userName(c.peer) + ' ' + ((c.last_message && c.last_message.text) || '')).toLowerCase();
      return hay.includes(q);
    });
  }
  return list;
}
function renderChats() {
  const list = filteredChats();
  const el = $('#chat-list');
  $('#chat-list-empty').classList.toggle('hidden', list.length > 0 || chats.length > 0);
  el.innerHTML = list.map((c) => {
    const last = c.last_message || {};
    const unread = c.unread || 0;
    const official = isOfficialChat(c);
    const group = isGroupChat(c);
    return '<button type="button" class="chat-item' + (uid(c) === currentChatId ? ' active' : '') + '" role="listitem" data-chat-id="' + esc(uid(c)) + '">' +
      (group ? groupAvatarHTML(c, 'avatar-md') : avatarHTML(official ? { username: 'PlusChat', display_name: 'PlusChat' } : c.peer, 'avatar-md')) +
      '<span class="chat-item-main">' +
        '<span class="chat-item-top"><span class="chat-item-name">' + esc(chatName(c)) +
          (isVerified(c.peer) || official || c.type === 'channel' ? '<span class="verified">✓</span>' : '') + botBadgeHTML(c.peer) + premiumBadgeHTML(c.peer) + chatTypeBadge(c) + '</span>' +
          '<span class="chat-item-time">' + esc(fmtTime(last.created_at)) + '</span></span>' +
        '<span class="chat-item-preview"><span class="chat-item-text">' + esc(last.text || (official ? 'Официальный чат PlusChat' : (group ? (c.member_count || 0) + ' участников' : 'Нет сообщений'))) + '</span>' +
          (unread ? '<span class="unread-badge">' + unread + '</span>' : '') + '</span>' +
      '</span></button>';
  }).join('');
  $$('.chat-item', el).forEach((btn) => btn.addEventListener('click', () => openChat(btn.dataset.chatId)));
  const totalUnread = chats.reduce((s, c) => s + (c.unread || 0), 0);
  const badge = $('#nav-unread');
  badge.textContent = totalUnread > 99 ? '99+' : String(totalUnread);
  badge.classList.toggle('hidden', totalUnread === 0);
  document.title = totalUnread ? '(' + totalUnread + ') PlusChat' : 'PlusChat — мессенджер';
}
async function loadChats() {
  try {
    const data = await api('/api/chats');
    const arr = Array.isArray(data) ? data : (data.chats || []);
    chats = arr;
    renderChats();
    renderFolderChips();
  } catch (e) {
    if (!apiDown) toast(e.message, true);
  }
}
function renderFolderChips() {
  const el = $('#folder-chips');
  if (!el) return;
  const folders = settings.folders || [];
  el.innerHTML = '<button type="button" class="chip' + (activeFolder === 'all' ? ' active' : '') + '" data-folder="all">Все</button>' +
    folders.map((f) => '<button type="button" class="chip' + (activeFolder === f.id ? ' active' : '') + '" data-folder="' + esc(f.id) + '">' + esc(f.name) + '</button>').join('');
  $$('.chip', el).forEach((b) => b.addEventListener('click', () => { activeFolder = b.dataset.folder; renderChats(); renderFolderChips(); }));
}

/* ---------------- open chat / messages ---------------- */
function findChat(id) { return chats.find((c) => String(uid(c)) === String(id)); }
async function openChat(id) {
  const chat = findChat(id);
  if (!chat) return;
  currentChatId = uid(chat);
  currentPeer = chat.peer || {};
  const official = isOfficialChat(chat);
  const group = isGroupChat(chat);
  const canWrite = !official && !(chat.type === 'channel' && chat.my_role !== 'owner' && chat.my_role !== 'admin');
  $('#welcome').classList.add('hidden');
  $('#chat-view').classList.remove('hidden');
  document.body.classList.add('chat-open');
  $('#chat-avatar').outerHTML = (group ? groupAvatarHTML(chat, 'avatar-md') : avatarHTML(official ? { username: 'PlusChat', display_name: 'PlusChat' } : chat.peer, 'avatar-md')).replace('class="avatar', 'id="chat-avatar" class="avatar');
  $('#chat-name').textContent = chatName(chat);
  $('#chat-verified').classList.toggle('hidden', !(isVerified(chat.peer) || official || chat.type === 'channel'));
  $('#chat-bot-badge').classList.toggle('hidden', !isBot(chat.peer));
  $('#chat-premium-badge').classList.toggle('hidden', !(chat.peer && chat.peer.premium));
  $('#chat-status').textContent = official ? 'официальный канал' : (group ? ((chat.member_count || 0) + (chat.type === 'channel' ? ' подписчиков' : ' участников')) : (isBot(chat.peer) ? 'Бот' : (chat.peer && chat.peer.online ? 'в сети' : 'написать сообщение')));
  $('#official-note').classList.toggle('hidden', !official);
  $('#composer').classList.toggle('disabled', !canWrite);
  $('#msg-input').disabled = !canWrite;
  $('#send-btn').disabled = !canWrite;
  $('#msg-input').placeholder = official ? 'Официальный чат — только для чтения' : (chat.type === 'channel' && !canWrite ? 'Только администраторы могут писать' : 'Сообщение…');
  closeMsgSearch();
  cancelReply();
  closeThread();
  closeMsgMenu();
  renderChats();
  await loadMessages(currentChatId, true);
  markRead(currentChatId);
}
function closeChat() {
  currentChatId = null;
  closeThread();
  $('#chat-view').classList.add('hidden');
  $('#welcome').classList.remove('hidden');
  document.body.classList.remove('chat-open');
  renderChats();
}
function senderNameOf(m) {
  const sid = m.sender_id || (m.sender && uid(m.sender)) || m.sender;
  if (me && String(sid) === String(uid(me))) return 'Вы';
  if (currentPeer && String(sid) === String(uid(currentPeer))) return displayName(currentPeer);
  return 'Пользователь';
}
function renderMessages() {
  const box = $('#messages');
  const msgs = (messagesCache[currentChatId] || []).filter((m) => !msgFilter || (m.text || '').toLowerCase().includes(msgFilter));
  if (!msgs.length) {
    box.innerHTML = '<div class="msg-empty">' + (msgFilter ? 'Ничего не найдено' : 'Здесь пока пусто.<br>Напишите первое сообщение') + '</div>';
    return;
  }
  let html = '', lastDay = '';
  msgs.forEach((m) => {
    const day = msgDateKey(m.created_at);
    if (day && day !== lastDay) { html += '<div class="msg-date">' + esc(fmtDay(m.created_at)) + '</div>'; lastDay = day; }
    const senderId = m.sender_id || (m.sender && uid(m.sender)) || m.sender;
    const mine = me && String(senderId) === String(uid(me));
    const read = m.read === true || m.status === 'read';
    const text = msgFilter ? highlight(m.text || '', msgFilter) : esc(m.text || '');
    const mid = uid(m);
    const chat = findChat(currentChatId) || {};
    const groupView = isGroupChat(chat);
    let head = '';
    if (groupView && !mine && m.sender_name) {
      head += '<div class="msg-sender" style="color:' + avatarColor(m.sender_name) + '">' + esc(m.sender_name) + '</div>';
    }
    if (m.forwarded_from) head += '<div class="msg-forwarded">Переслано от ' + esc(m.forwarded_from) + '</div>';
    if (m.reply_to) {
      const orig = m.reply || msgs.find((x) => uid(x) === m.reply_to);
      const rName = orig ? (orig.sender_name || senderNameOf(orig)) : 'Сообщение';
      const rText = orig ? (orig.text || '') : '';
      head += '<div class="msg-quote" data-reply-scroll="' + esc(m.reply_to) + '"><span class="msg-quote-name">' + esc(rName) + '</span><span class="msg-quote-text">' + esc(rText) + '</span></div>';
    }
    let reacts = '';
    if (Array.isArray(m.reactions) && m.reactions.length) {
      reacts = '<div class="msg-reactions">' + m.reactions.map((r) =>
        '<button type="button" class="react-chip' + (r.mine ? ' mine' : '') + '" data-react="' + esc(r.emoji) + '" data-mid="' + esc(mid) + '">' + esc(r.emoji) + ' <span>' + (r.count || 1) + '</span></button>'
      ).join('') + '</div>';
    }
    let actionHtml = '';
    if (m.action && m.action.type === 'premium_plans' && Array.isArray(m.action.plans)) {
      actionHtml = '<div class="msg-actions">' + m.action.plans.map((p) =>
        '<button type="button" class="plan-btn" data-plan="' + esc(p.id) + '"><span>' + esc(p.label) + '</span><b>' + esc(String(p.price)) + ' PlusCoin</b></button>'
      ).join('') + '</div>';
    }
    if (chat.type === 'channel' && !commentThread) {
      actionHtml += '<button type="button" class="comments-btn" data-comments="' + esc(mid) + '">' + ico('comment', 16) + '<span>Комментарии' + (m.comments_count ? ' (' + m.comments_count + ')' : '') + '</span></button>';
    }
    if (m.action && m.action.type === 'join_channel' && m.action.channel_id) {
      actionHtml += '<button type="button" class="join-channel-btn" data-join-channel="' + esc(m.action.channel_id) + '">Вступить в канал</button>';
    }
    html += '<div class="msg ' + (mine ? 'out' : 'in') + '" data-mid="' + esc(mid) + '"><div class="msg-bubble">' +
      head +
      text +
      '<span class="msg-meta"><span>' + esc(fmtTime(m.created_at)) + '</span>' +
      (mine ? '<span class="ticks' + (read ? ' read' : '') + '">' + (read ? '✓✓' : '✓') + '</span>' : '') +
      '</span>' + reacts + actionHtml + '</div></div>';
  });
  const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 120;
  box.innerHTML = html;
  if (nearBottom || msgFilter) box.scrollTop = box.scrollHeight;
}
function highlight(text, q) {
  const idx = String(text).toLowerCase().indexOf(q.toLowerCase());
  if (idx < 0) return esc(text);
  return esc(String(text).slice(0, idx)) + '<mark>' + esc(String(text).slice(idx, idx + q.length)) + '</mark>' + esc(String(text).slice(idx + q.length));
}
async function loadMessages(chatId, forceScroll) {
  try {
    const threadParam = commentThread ? '&thread=' + encodeURIComponent(commentThread.postId) : '';
    const data = await api('/api/chats/' + encodeURIComponent(chatId) + '/messages?limit=50' + threadParam);
    const arr = Array.isArray(data) ? data : (data.messages || []);
    const prev = messagesCache[chatId] || [];
    const prevIds = new Set(prev.map((m) => uid(m)));
    const fresh = arr.filter((m) => !prevIds.has(uid(m)));
    messagesCache[chatId] = arr;
    if (String(chatId) === String(currentChatId)) {
      renderMessages();
      if (forceScroll) $('#messages').scrollTop = $('#messages').scrollHeight;
      const incoming = fresh.filter((m) => {
        const sid = m.sender_id || (m.sender && uid(m.sender));
        return me && String(sid) !== String(uid(me));
      });
      if (incoming.length && !forceScroll) { beep(); if (settings.notifications) toast('Новое сообщение в чате ' + chatName(findChat(chatId) || {})); }
    }
    // обновить превью последнего сообщения в списке
    const chat = findChat(chatId);
    if (chat && arr.length) {
      chat.last_message = arr[arr.length - 1];
      renderChats();
    }
  } catch (e) { if (!apiDown) toast(e.message, true); }
}
async function markRead(chatId) {
  try {
    await api('/api/chats/' + encodeURIComponent(chatId) + '/read', { method: 'POST' });
    const chat = findChat(chatId);
    if (chat) { chat.unread = 0; renderChats(); }
  } catch (e) { /* не критично */ }
}
async function sendMessage(text) {
  text = (text || '').trim();
  if (!text || !currentChatId) return;
  const chat = findChat(currentChatId);
  if (chat && isOfficialChat(chat)) { toast('Официальный чат — только для чтения.', true); return; }
  const input = $('#msg-input');
  input.value = ''; autoGrow(input);
  const body = { text };
  if (replyTo) body.reply_to = uid(replyTo);
  if (commentThread) body.thread_of = commentThread.postId;
  try {
    const data = await api('/api/chats/' + encodeURIComponent(currentChatId) + '/messages', { method: 'POST', body });
    const msg = data.message || data;
    const arr = messagesCache[currentChatId] || [];
    if (msg && uid(msg) && !arr.some((m) => uid(m) === uid(msg))) arr.push(msg);
    messagesCache[currentChatId] = arr;
    cancelReply();
    renderMessages();
    $('#messages').scrollTop = $('#messages').scrollHeight;
    if (chat) { chat.last_message = msg; renderChats(); }
  } catch (e) {
    toast(e.message, true);
    input.value = text; // вернуть текст, чтобы не потерять
  }
}

/* ---------------- ответ / пересылка / реакции ---------------- */
function findMsg(mid) { return (messagesCache[currentChatId] || []).find((m) => uid(m) === mid); }
function startReply(m) {
  replyTo = m;
  $('#reply-bar-name').textContent = senderNameOf(m);
  $('#reply-bar-text').textContent = m.text || '';
  $('#reply-bar').classList.remove('hidden');
  $('#msg-input').focus();
}
function cancelReply() {
  replyTo = null;
  $('#reply-bar').classList.add('hidden');
}
function openForwardPicker(m) {
  menuMsgId = uid(m);
  const box = $('#forward-results');
  const renderChatsList = () => {
    const list = chats.filter((c) => !isOfficialChat(c));
    box.innerHTML = list.length ? list.map((c) =>
      '<button type="button" class="user-row" data-forward-chat="' + esc(uid(c)) + '">' +
      avatarHTML(c.peer || {}, 'avatar-md') +
      '<span style="flex:1;min-width:0;text-align:left"><b>' + esc(chatName(c)) + '</b>' +
      '<span class="muted small" style="display:block">' + esc((c.last_message && c.last_message.text) || '') + '</span></span></button>'
    ).join('') : '<p class="muted">Пока нет чатов для пересылки.</p>';
    $$('[data-forward-chat]', box).forEach((b) => b.addEventListener('click', () => doForward(b.dataset.forwardChat, m)));
  };
  renderChatsList();
  const input = $('#forward-search');
  input.value = '';
  input.oninput = debounceSearch(async () => {
    const q = input.value.trim();
    if (q.length < 2) { renderChatsList(); return; }
    box.innerHTML = '<p class="muted small">Ищем…</p>';
    try {
      const users = await searchUsers(q);
      const list = users.filter((u) => !me || String(uid(u)) !== String(uid(me)));
      box.innerHTML = list.length ? list.map((u) => userRowHTML(u, 'Переслать')).join('') : '<p class="muted">Никого не найдено.</p>';
      $$('.user-row[data-user-id]', box).forEach((b) => b.addEventListener('click', () => doForwardToUser(b.dataset.userId, m)));
    } catch (e) { box.innerHTML = '<p class="muted">Поиск недоступен.</p>'; }
  }, 350);
  openOverlay('forward-view');
}
async function doForwardToUser(userId, msg) {
  const m = msg || findMsg(menuMsgId);
  if (!m) { toast('Сообщение не найдено', true); return; }
  try {
    const data = await api('/api/chats', { method: 'POST', body: { user_id: userId } });
    const chat = data.chat || data;
    await loadChats();
    doForward(uid(chat), m);
  } catch (e) { toast(e.message, true); }
}
async function doForward(targetChatId, msg) {
  const m = msg || findMsg(menuMsgId);
  closeOverlay('forward-view');
  if (!m) { toast('Сообщение не найдено', true); return; }
  const chat = findChat(targetChatId);
  try {
    await api('/api/chats/' + encodeURIComponent(targetChatId) + '/messages', {
      method: 'POST', body: { text: m.text || '', forwarded_from: senderNameOf(m) }
    });
    toast('Переслано в чат «' + chatName(chat) + '»');
    if (String(targetChatId) === String(currentChatId)) loadMessages(currentChatId);
    loadChats();
  } catch (e) { toast(e.message, true); }
}
async function toggleReaction(mid, emoji) {
  try {
    const data = await api('/api/messages/' + encodeURIComponent(mid) + '/react', { method: 'POST', body: { emoji } });
    const m = findMsg(mid);
    if (m) m.reactions = data.reactions || [];
    renderMessages();
  } catch (e) { toast(e.message, true); }
}
function openMsgMenu(mid, x, y) {
  const m = findMsg(mid);
  if (!m) return;
  menuMsgId = mid;
  const menu = $('#msg-menu');
  menu.innerHTML = '<div class="msg-menu-reactions">' + REACT_EMOJIS.map((e) =>
    '<button type="button" data-menu-react="' + e + '">' + e + '</button>').join('') + '</div>' +
    '<button type="button" class="msg-menu-item" data-menu-action="reply"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>Ответить</button>' +
    '<button type="button" class="msg-menu-item" data-menu-action="forward"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>Переслать</button>';
  menu.classList.remove('hidden');
  menuOpenedAt = Date.now();
  const w = Math.min(menu.offsetWidth || 240, 280), h = menu.offsetHeight || 160;
  menu.style.left = Math.max(8, Math.min(x, window.innerWidth - w - 8)) + 'px';
  menu.style.top = Math.max(8, Math.min(y, window.innerHeight - h - 8)) + 'px';
}
function closeMsgMenu() { $('#msg-menu').classList.add('hidden'); menuMsgId = null; }

/* ---------------- polling ---------------- */
function startPolling() {
  stopPolling();
  chatPoll = setInterval(() => { if (currentChatId && !document.hidden) loadMessages(currentChatId); }, 6000);
  listPoll = setInterval(() => { if (!document.hidden) loadChats(); }, 15000);
}
function stopPolling() { if (chatPoll) clearInterval(chatPoll); if (listPoll) clearInterval(listPoll); chatPoll = listPoll = null; }

/* ---------------- user search / new chat ---------------- */
let searchTimer = null;
function debounceSearch(fn, ms) { return (...a) => { clearTimeout(searchTimer); searchTimer = setTimeout(() => fn(...a), ms); }; }
async function searchUsers(q) {
  const data = await api('/api/users/search?q=' + encodeURIComponent(q));
  return Array.isArray(data) ? data : (data.users || []);
}
function userRowHTML(u, action) {
  return '<button type="button" class="user-row" data-user-id="' + esc(uid(u)) + '" data-username="' + esc(userName(u)) + '">' +
    avatarHTML(u, 'avatar-md') +
    '<span style="flex:1;min-width:0;text-align:left"><b>' + esc(displayName(u)) +
    (isVerified(u) ? '<span class="verified">✓</span>' : '') + botBadgeHTML(u) + premiumBadgeHTML(u) + '</b>' +
    '<span class="muted">@' + esc(userName(u)) + (u.bio ? ' · ' + esc(u.bio) : '') + '</span></span>' +
    (action ? '<span class="btn-small">' + action + '</span>' : '') + '</button>';
}
async function createChatWith(userId) {
  try {
    const data = await api('/api/chats', { method: 'POST', body: { user_id: userId } });
    const chat = data.chat || data;
    closeOverlay('newchat-view');
    if (chat && uid(chat)) {
      if (!findChat(uid(chat))) chats.unshift(chat);
      renderChats();
      openChat(uid(chat));
    } else toast('Чат создан. Найдите его в списке.');
    loadChats();
  } catch (e) { toast(e.message, true); }
}

/* ---------------- global search ---------------- */
async function runGlobalSearch(q) {
  q = (q || '').trim();
  const box = $('#global-results');
  if (q.length < 2) { box.innerHTML = '<p class="muted small">Введите минимум 2 символа: имя, @username или текст сообщения.</p>'; return; }
  const ql = q.toLowerCase();
  let html = '';
  // люди
  try {
    const users = await searchUsers(q);
    if (users.length) {
      html += '<h4 style="margin:10px 4px 4px;color:var(--muted);font-size:13px">Люди</h4>' +
        users.map((u) => userRowHTML(u, 'Написать')).join('');
    }
  } catch (e) { /* покажем то, что есть локально */ }
  // публичные группы и каналы (можно вступить)
  try {
    const data = await api('/api/chats/public?q=' + encodeURIComponent(q));
    const pub = Array.isArray(data.chats) ? data.chats : [];
    html += publicChatsHTML(pub);
  } catch (e) { /* не критично */ }
  // чаты и сообщения (локально: список чатов + уже загруженные сообщения)
  const chatHits = chats.filter((c) => (chatName(c) + ' ' + userName(c.peer) + ' ' + ((c.last_message && c.last_message.text) || '')).toLowerCase().includes(ql));
  if (chatHits.length) {
    html += '<h4 style="margin:10px 4px 4px;color:var(--muted);font-size:13px">Чаты</h4>' +
      chatHits.map((c) => '<button type="button" class="user-row" data-open-chat="' + esc(uid(c)) + '">' + (isGroupChat(c) ? groupAvatarHTML(c, 'avatar-md') : avatarHTML(c.peer, 'avatar-md')) +
        '<span style="flex:1;text-align:left"><b>' + esc(chatName(c)) + '</b><span class="muted">' + esc((c.last_message && c.last_message.text) || '') + '</span></span></button>').join('');
  }
  const msgHits = [];
  Object.keys(messagesCache).forEach((cid) => {
    messagesCache[cid].forEach((m) => {
      if ((m.text || '').toLowerCase().includes(ql)) msgHits.push({ chatId: cid, m });
    });
  });
  if (msgHits.length) {
    html += '<h4 style="margin:10px 4px 4px;color:var(--muted);font-size:13px">Сообщения</h4>' +
      msgHits.slice(0, 20).map((h) => '<button type="button" class="user-row" data-open-chat="' + esc(h.chatId) + '">' + avatarHTML((findChat(h.chatId) || {}).peer, 'avatar-md') +
        '<span style="flex:1;text-align:left"><b>' + esc(chatName(findChat(h.chatId) || {})) + '</b><span class="muted">' + esc(h.m.text || '') + '</span></span></button>').join('');
  }
  box.innerHTML = html || '<p class="muted">Ничего не найдено.</p>';
  $$('[data-open-chat]', box).forEach((b) => b.addEventListener('click', () => { closeOverlay('search-view'); openChat(b.dataset.openChat); }));
  wireJoinButtons(box);
  $$('.user-row[data-user-id]', box).forEach((b) => b.addEventListener('click', () => { closeOverlay('search-view'); createChatWith(b.dataset.userId); }));
}

/* ---------------- overlays ---------------- */
function openOverlay(id) { $('#' + id).classList.remove('hidden'); }
function closeOverlay(id) { $('#' + id).classList.add('hidden'); }
function closeAllOverlays() { $$('.overlay-view').forEach((el) => el.classList.add('hidden')); }

/* ---------------- message search in chat ---------------- */
function openMsgSearch() { $('#msg-search-bar').classList.remove('hidden'); $('#msg-search-input').focus(); }
function closeMsgSearch() {
  $('#msg-search-bar').classList.add('hidden');
  $('#msg-search-input').value = ''; msgFilter = ''; $('#msg-search-count').textContent = '';
  if (currentChatId) renderMessages();
}

/* ---------------- emoji / stickers ---------------- */
const EMOJIS = ['😀','😂','😍','😎','🤔','😢','😡','👍','👎','🙏','🔥','❤️','🎉','👋','😴','🤯','😅','🥳','😇','🤝','👏','💡','🎵','⚽','🍕','☕','🌙','⭐','💯','✅'];
const STICKER_PACKS = [
  { name: 'Реакции', items: ['👍','❤️','🔥','🎉','😂','😮','😢','🙏'] },
  { name: 'Животные', items: ['🐶','🐱','🦊','🐼','🦁','🐸','🦄','🐳'] },
  { name: 'Еда', items: ['🍕','🍔','🍩','🍦','🍓','☕','🍰','🍿'] },
];
function renderEmojiPanel() {
  $('#emoji-panel').innerHTML =
    '<div class="emoji-grid">' + EMOJIS.map((e) => '<button type="button" data-emoji="' + e + '">' + e + '</button>').join('') + '</div>' +
    STICKER_PACKS.map((p) => '<p class="muted small" style="margin:8px 0 6px">' + esc(p.name) + ' — стикеры (нажмите, чтобы отправить)</p>' +
      '<div class="sticker-row">' + p.items.map((s) => '<button type="button" class="sticker-chip" data-sticker="' + s + '" style="font-size:22px">' + s + '</button>').join('') + '</div>').join('');
  $$('#emoji-panel [data-emoji]').forEach((b) => b.addEventListener('click', () => {
    const inp = $('#msg-input'); inp.value += b.dataset.emoji; inp.focus(); autoGrow(inp);
  }));
  $$('#emoji-panel [data-sticker]').forEach((b) => b.addEventListener('click', () => {
    $('#emoji-panel').classList.add('hidden');
    sendMessage(b.dataset.sticker);
  }));
}

/* ---------------- icons (SVG, без эмодзи) ---------------- */
var ICON_PATHS = {
  chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  news: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3"/><path d="M1 14h6M9 8h6M17 16h6"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
  globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  command: '<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  coin: '<circle cx="12" cy="12" r="10"/><path d="M12 6v12M15.5 9.5c-.7-1-2-1.5-3.5-1.5-2 0-3.5 1-3.5 2.5 0 3.5 7 1.5 7 5 0 1.5-1.5 2.5-3.5 2.5-1.5 0-2.8-.5-3.5-1.5"/>',
  bot: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 8V4M8 4h8"/><circle cx="9" cy="13" r="1" fill="currentColor"/><circle cx="15" cy="13" r="1" fill="currentColor"/><path d="M9 16h6"/>',
  comment: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  megaphone: '<path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>'
};
function ico(name, size) {
  var s = size || 20;
  return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICON_PATHS[name] || '') + '</svg>';
}

/* ---------------- settings ---------------- */
const SETTING_SECTIONS = [
  { id: 'appearance', title: 'Оформление', icon: 'sliders' },
  { id: 'notifications', title: 'Уведомления и звук', icon: 'bell' },
  { id: 'data', title: 'Данные и память', icon: 'database' },
  { id: 'privacy', title: 'Конфиденциальность', icon: 'lock' },
  { id: 'general', title: 'Общие настройки', icon: 'gear' },
  { id: 'folders', title: 'Папки чатов', icon: 'folder' },
  { id: 'stickers', title: 'Стикеры и эмодзи', icon: 'smile' },
  { id: 'devices', title: 'Устройства', icon: 'phone' },
  { id: 'language', title: 'Язык', icon: 'globe' },
  { id: 'hotkeys', title: 'Горячие клавиши', icon: 'command' },
  { id: 'premium', title: 'PlusChat Premium', icon: 'star' },
  { id: 'pluscoin', title: 'PlusCoin', icon: 'coin' },
  { id: 'mybots', title: 'Мои боты', icon: 'bot' },
];
let activeSetting = 'appearance';
const ACCENTS = [
  { id: 'orange', name: 'Оранжевый', color: '#ff914d', bg: 'linear-gradient(135deg,#ff914d,#ff6a00)' },
  { id: 'blue', name: 'Синий', color: '#2aabee', bg: 'linear-gradient(135deg,#2aabee,#1e7fc4)' },
  { id: 'green', name: 'Зелёный', color: '#4dcd5e', bg: 'linear-gradient(135deg,#4dcd5e,#2f9e44)' },
  { id: 'purple', name: 'Фиолетовый', color: '#8b5cf6', bg: 'linear-gradient(135deg,#8b5cf6,#6d28d9)' },
  { id: 'pink', name: 'Розовый', color: '#ec4899', bg: 'linear-gradient(135deg,#ec4899,#be185d)' },
  { id: 'red', name: 'Красный', color: '#ef4444', bg: 'linear-gradient(135deg,#ef4444,#b91c1c)' },
];
const CHAT_BGS = [
  { id: 'doodle', name: 'Doodle', css: 'var(--bg-2)' },
  { id: 'solid', name: 'Однотонный', css: 'var(--bg-2)' },
  { id: 'gradient-1', name: 'Ночной синий', css: 'linear-gradient(160deg,#1b2a4a,#0e1621 70%)' },
  { id: 'gradient-2', name: 'Тёплый закат', css: 'linear-gradient(160deg,#3d1e1e,#17212b 70%)' },
  { id: 'gradient-3', name: 'Лесной', css: 'linear-gradient(160deg,#123f2e,#0e1621 70%)' },
  { id: 'gradient-4', name: 'Фиолетовый', css: 'linear-gradient(160deg,#4a2b5c,#17212b 70%)' },
];
function switchHTML(key, checked, label, sub) {
  return '<div class="set-row"><div class="set-label"><b>' + label + '</b>' + (sub ? '<span>' + sub + '</span>' : '') + '</div>' +
    '<label class="switch"><input type="checkbox" data-set="' + key + '"' + (checked ? ' checked' : '') + '><span class="track"></span></label></div>';
}
function renderSettings() {
  const menu = $('#settings-menu');
  menu.innerHTML = SETTING_SECTIONS.map((s) => '<button type="button" data-sec="' + s.id + '" class="' + (s.id === activeSetting ? 'active' : '') + '"><span class="set-ico">' + ico(s.icon) + '</span>' + s.title + '</button>').join('') +
    (me && me.is_admin ? '<button type="button" data-sec="admin"><span class="set-ico">' + ico('shield') + '</span>Админ-панель</button>' : '');
  $$('button', menu).forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.sec === 'admin') { closeOverlay('settings-view'); openAdmin(); return; }
    activeSetting = b.dataset.sec; renderSettings();
  }));
  const body = $('#settings-body');
  if (activeSetting === 'appearance') {
    body.innerHTML = '<h4>Оформление</h4>' +
      '<div class="set-row"><div class="set-label"><b>Тема</b><span>Системная подстраивается под устройство</span></div>' +
      '<div class="seg" id="theme-seg">' +
        ['system', 'dark', 'light'].map((t) => '<button type="button" data-theme-val="' + t + '" class="' + (settings.theme === t ? 'active' : '') + '">' + ({ system: 'Системная', dark: 'Тёмная', light: 'Светлая' }[t]) + '</button>').join('') +
      '</div></div>' +
      '<h4 style="margin-top:20px">Цветовая тема</h4>' +
      '<div class="accent-grid">' + ACCENTS.map((a) => '<button type="button" class="accent-card' + (settings.accent === a.id ? ' active' : '') + '" data-accent-val="' + a.id + '">' +
        '<span class="preview" style="background:' + a.bg + '"></span><b>' + a.name + '</b></button>').join('') + '</div>' +
      '<h4 style="margin-top:20px">Фон чата</h4>' +
      '<div class="bg-grid">' + CHAT_BGS.map((b) => '<button type="button" class="bg-card' + (settings.chatBg === b.id ? ' active' : '') + '" data-bg-val="' + b.id + '">' +
        '<span class="preview" style="background:' + b.css + ';' + (b.id === 'doodle' ? 'background-image:url(&quot;data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%27120%27%3E%3Cg fill=%27none%27 stroke=%27%23ffffff%27 stroke-opacity=%270.07%27%3E%3Ccircle cx=%2720%27 cy=%2720%27 r=%277%27/%3E%3Ccircle cx=%27100%27 cy=%2790%27 r=%279%27/%3E%3C/g%3E%3C/svg%3E&quot;);' : '') + '"></span><b>' + b.name + '</b></button>').join('') + '</div>';
    $$('#theme-seg button', body).forEach((b) => b.addEventListener('click', () => { settings.theme = b.dataset.themeVal; saveSettings(); applySettings(); renderSettings(); }));
    $$('[data-accent-val]', body).forEach((b) => b.addEventListener('click', () => { settings.accent = b.dataset.accentVal; saveSettings(); applySettings(); renderSettings(); }));
    $$('[data-bg-val]', body).forEach((b) => b.addEventListener('click', () => { settings.chatBg = b.dataset.bgVal; saveSettings(); applySettings(); renderSettings(); toast('Фон чата изменён'); }));
  } else if (activeSetting === 'notifications') {
    body.innerHTML = '<h4>Уведомления и звук</h4>' +
      switchHTML('notifications', settings.notifications, 'Уведомления', 'Показывать тосты о новых сообщениях') +
      switchHTML('sound', settings.sound, 'Звук сообщений', 'Короткий сигнал при новом сообщении');
  } else if (activeSetting === 'data') {
    body.innerHTML = '<h4>Данные и память</h4>' +
      switchHTML('autoDownload', settings.autoDownload, 'Автозагрузка медиа', 'Загружать фото и файлы автоматически') +
      switchHTML('saveData', settings.saveData, 'Экономия трафика', 'Снижать качество автозагрузки в мобильных сетях') +
      '<div class="set-row"><div class="set-label"><b>Кэш приложения</b><span>Настройки, папки и загруженные сообщения</span></div>' +
      '<button type="button" class="btn-small" id="clear-cache">Очистить</button></div>' +
      '<p class="muted small">Сообщения хранятся на сервере PlusChat и подгружаются при открытии чата.</p>';
    $('#clear-cache', body).addEventListener('click', () => { messagesCache = {}; toast('Кэш сообщений очищен'); });
  } else if (activeSetting === 'privacy') {
    body.innerHTML = '<h4>Конфиденциальность</h4>' +
      '<div class="set-row"><div class="set-label"><b>Кто видит, когда я в сети</b><span>Статус «в сети» и время захода</span></div>' +
      '<select id="lastseen-sel"><option value="everyone">Все</option><option value="contacts">Мои контакты</option><option value="nobody">Никто</option></select></div>' +
      '<div class="set-row"><div class="set-label"><b>Заблокированные</b><span>Пользователи из чёрного списка</span></div><span class="muted">пока никого</span></div>' +
      '<p class="muted small">Настройки конфиденциальности хранятся локально и применяются к отображению вашего профиля.</p>';
    const sel = $('#lastseen-sel', body); sel.value = settings.lastSeen;
    sel.addEventListener('change', () => { settings.lastSeen = sel.value; saveSettings(); toast('Настройки конфиденциальности сохранены'); });
  } else if (activeSetting === 'general') {
    body.innerHTML = '<h4>Общие настройки</h4>' +
      switchHTML('enterToSend', settings.enterToSend, 'Enter — отправить', 'Shift+Enter переносит строку') +
      '<div class="set-row"><div class="set-label"><b>Размер шрифта сообщений</b><span>' + settings.fontSize + ' px</span></div>' +
      '<input type="range" min="13" max="19" step="1" value="' + settings.fontSize + '" id="font-range" style="width:160px"></div>';
    $('#font-range', body).addEventListener('input', (e) => { settings.fontSize = +e.target.value; saveSettings(); applySettings(); e.target.closest('.set-row').querySelector('.set-label span').textContent = settings.fontSize + ' px'; });
  } else if (activeSetting === 'folders') {
    body.innerHTML = '<h4>Папки чатов</h4><p class="muted small">Группируйте чаты: например, «Работа» или «Семья». Папки появляются над списком чатов.</p>' +
      '<div class="field"><label for="folder-name">Новая папка</label><input id="folder-name" type="text" placeholder="Название папки" maxlength="32"></div>' +
      '<button type="button" class="btn-primary" id="folder-add">Создать папку</button>' +
      '<div id="folder-list" style="margin-top:16px">' + (settings.folders || []).map((f) => folderRowHTML(f)).join('') + '</div>';
    $('#folder-add', body).addEventListener('click', () => {
      const name = $('#folder-name', body).value.trim();
      if (!name) { toast('Введите название папки.', true); return; }
      settings.folders.push({ id: 'f' + Date.now(), name, chatIds: [] });
      saveSettings(); renderSettings(); renderFolderChips(); toast('Папка «' + name + '» создана');
    });
    bindFolderRows(body);
  } else if (activeSetting === 'stickers') {
    body.innerHTML = '<h4>Стикеры и эмодзи</h4><p class="muted small">Наборы эмодзи доступны в панели под полем ввода (кнопка со смайликом). Стикер отправляется в открытый чат сразу.</p>' +
      STICKER_PACKS.map((p) => '<div class="set-row"><div class="set-label"><b>' + esc(p.name) + '</b><span>' + p.items.length + ' стикеров</span></div>' +
        '<span style="font-size:22px">' + p.items.slice(0, 4).join(' ') + '</span></div>').join('') +
      '<div class="emoji-grid" style="margin-top:14px">' + EMOJIS.map((e) => '<button type="button" data-emoji2="' + e + '">' + e + '</button>').join('') + '</div>';
    $$('[data-emoji2]', body).forEach((b) => b.addEventListener('click', () => {
      const inp = $('#msg-input'); inp.value += b.dataset.emoji2; toast('Эмодзи добавлен в поле ввода');
    }));
  } else if (activeSetting === 'devices') {
    body.innerHTML = '<h4>Устройства</h4><p class="muted small">Активные сессии вашего аккаунта. Отозвать чужую сессию можно кнопкой «Завершить».</p><div id="sessions-list">Загрузка…</div>';
    loadSessions();
  } else if (activeSetting === 'language') {
    body.innerHTML = '<h4>Язык</h4>' +
      '<div class="set-row"><div class="set-label"><b>Язык интерфейса</b><span>Применяется к основным элементам сразу</span></div>' +
      '<select id="lang-sel"><option value="ru">Русский</option><option value="en">English</option></select></div>';
    const sel = $('#lang-sel', body); sel.value = settings.language;
    sel.addEventListener('change', () => { settings.language = sel.value; saveSettings(); applySettings(); toast(sel.value === 'en' ? 'Language: English' : 'Язык: русский'); });
  } else if (activeSetting === 'hotkeys') {
    body.innerHTML = '<h4>Горячие клавиши</h4><table class="kbd-table">' +
      '<tr><td>Поиск по всем чатам и людям</td><td><kbd>Ctrl</kbd> + <kbd>K</kbd></td></tr>' +
      '<tr><td>Отправить сообщение</td><td><kbd>Enter</kbd></td></tr>' +
      '<tr><td>Новая строка в сообщении</td><td><kbd>Shift</kbd> + <kbd>Enter</kbd></td></tr>' +
      '<tr><td>Закрыть окно / вернуться к чатам</td><td><kbd>Esc</kbd></td></tr>' +
      '<tr><td>Эмодзи и стикеры</td><td><kbd>Ctrl</kbd> + <kbd>E</kbd></td></tr></table>';
  } else if (activeSetting === 'premium') {
    const prem = (me && me.premium_until) || 0;
    body.innerHTML = '<h4>PlusChat Premium</h4><div class="premium-hero"><div class="big">' + ico('star', 40) + '</div>' +
      '<p><b>PlusChat Premium</b> — больше возможностей для тех, кто живёт в мессенджере.</p></div>' +
      '<div class="premium-list">' + ico('smile', 16) + 'Эксклюзивные стикеры и реакции<br>' + ico('zap', 16) + 'Приоритетная доставка и увеличенные лимиты<br>' + ico('sliders', 16) + 'Особые темы оформления и значок Premium<br>' + ico('folder', 16) + 'Безлимитные папки чатов и закреплённые чаты</div>' +
      (prem > Date.now() ? '<p style="text-align:center"><b>Premium активен до ' + new Date(prem).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) + '</b></p>' : '') +
      '<button type="button" class="btn-primary btn-block" id="premium-btn">Оформить Premium за PlusCoin</button>' +
      '<p class="muted small" style="text-align:center;margin-top:10px">Бот Premium покажет тарифы: 1 месяц — 50, 3 месяца — 120, 12 месяцев — 400 PlusCoin. Кнопка «Оплатить» — под сообщением бота.</p>';
    $('#premium-btn', body).addEventListener('click', () => { closeOverlay('settings-view'); createChatWith('premium-bot'); });
  } else if (activeSetting === 'pluscoin') {
    const bal = pluscoin ? pluscoin.balance : (me ? me.pluscoins || 0 : 0);
    const prem = pluscoin ? pluscoin.premium_until : (me ? me.premium_until || 0 : 0);
    body.innerHTML = '<h4>PlusCoin</h4>' +
      '<div class="coin-card"><div class="coin-ico">' + ico('coin', 36) + '</div>' +
      '<div><div class="coin-balance">' + esc(String(bal)) + '</div><div class="muted small">виртуальная валюта PlusChat</div></div></div>' +
      '<div class="set-row"><div class="set-label"><b>Premium</b><span>' + (prem > Date.now() ? 'Активен до ' + new Date(prem).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Не оформлен') + '</span></div>' +
      '<button type="button" class="btn-small" id="coin-premium-btn">Купить</button></div>' +
      '<h4 style="margin-top:20px">Задания</h4><p class="muted small">Выполняйте задания и получайте PlusCoin. Ежедневные обновляются каждый день.</p>' +
      '<div id="tasks-list">' + (pluscoin ? pluscoin.tasks.map((t) => taskRowHTML(t)).join('') : '<p class="muted">Загрузка…</p>') + '</div>';
    $('#coin-premium-btn', body).addEventListener('click', () => { closeOverlay('settings-view'); createChatWith('premium-bot'); });
    $$('[data-claim]', body).forEach((b) => b.addEventListener('click', () => claimTask(b.dataset.claim, b)));
    if (!pluscoin) loadPlusCoin();
  } else if (activeSetting === 'mybots') {
    body.innerHTML = '<h4>Мои боты</h4><p class="muted small">Боты, которых вы создали. Аватар, имя и описание — здесь, команды и создание — в чате с PlusBots (/create, /mybots, /help).</p><div id="mybots-list">Загрузка…</div>' +
      '<button type="button" class="btn-primary btn-block" id="mybots-create" style="margin-top:14px">Создать бота</button>';
    $('#mybots-create', body).addEventListener('click', () => { closeOverlay('settings-view'); createChatWith('plusbots'); });
    loadMyBots();
  }
  // общие переключатели
  $$('input[data-set]', body).forEach((inp) => inp.addEventListener('change', () => {
    settings[inp.dataset.set] = inp.checked; saveSettings(); applySettings();
  }));
}
function folderRowHTML(f) {
  return '<div class="set-row" data-folder-row="' + esc(f.id) + '"><div class="set-label"><b>' + esc(f.name) + '</b><span>' + (f.chatIds || []).length + ' чатов</span></div>' +
    '<span><button type="button" class="btn-small" data-folder-edit="' + esc(f.id) + '">Чаты</button> ' +
    '<button type="button" class="btn-small" data-folder-del="' + esc(f.id) + '">Удалить</button></span></div>' +
    '<div class="folder-pick hidden" id="pick-' + esc(f.id) + '" style="padding:4px 2px 12px">' +
    chats.map((c) => '<label style="display:flex;gap:8px;align-items:center;padding:6px 2px;font-size:14px;color:var(--text)">' +
      '<input type="checkbox" style="width:auto" data-pick="' + esc(f.id) + '" value="' + esc(uid(c)) + '"' + ((f.chatIds || []).includes(uid(c)) ? ' checked' : '') + '> ' + esc(chatName(c)) + '</label>').join('') +
    '</div>';
}
function bindFolderRows(body) {
  $$('[data-folder-del]', body).forEach((b) => b.addEventListener('click', () => {
    settings.folders = (settings.folders || []).filter((f) => f.id !== b.dataset.folderDel);
    saveSettings(); renderSettings(); renderFolderChips();
  }));
  $$('[data-folder-edit]', body).forEach((b) => b.addEventListener('click', () => {
    $('#pick-' + b.dataset.folderEdit, body).classList.toggle('hidden');
  }));
  $$('[data-pick]', body).forEach((cb) => cb.addEventListener('change', () => {
    const f = (settings.folders || []).find((x) => x.id === cb.dataset.pick);
    if (!f) return;
    f.chatIds = f.chatIds || [];
    if (cb.checked && !f.chatIds.includes(cb.value)) f.chatIds.push(cb.value);
    if (!cb.checked) f.chatIds = f.chatIds.filter((id) => String(id) !== String(cb.value));
    saveSettings(); renderSettings(); renderFolderChips();
  }));
}

/* ---------------- PlusCoin / Premium / боты ---------------- */
let pluscoin = null;
let botAvatarTarget = null;
async function loadPlusCoin() {
  try {
    const data = await api('/api/pluscoin');
    pluscoin = data;
    const bal = $('#coin-balance');
    if (bal) bal.textContent = data.balance || 0;
    if (me) { me.pluscoins = data.balance || 0; me.premium_until = data.premium_until || 0; me.premium = (data.premium_until || 0) > Date.now(); }
    if (activeSetting === 'pluscoin') renderSettings();
  } catch (e) { /* тихо */ }
}
function taskRowHTML(t) {
  const done = t.status === 'claimed';
  const avail = t.status === 'available';
  return '<div class="set-row"><div class="set-label"><b>' + esc(t.title) + '</b><span>' + esc(t.desc) + (t.progress ? ' · ' + esc(t.progress) : '') + '</span></div>' +
    '<span style="display:flex;gap:8px;align-items:center"><b style="color:var(--accent)">+' + t.reward + '</b>' +
    (done ? '<span class="muted small">Получено</span>' : (avail ? '<button type="button" class="btn-small" data-claim="' + esc(t.id) + '">Забрать</button>' : '<span class="muted small">Не выполнено</span>')) +
    '</span></div>';
}
async function claimTask(taskId, btn) {
  if (btn) btn.disabled = true;
  try {
    const data = await api('/api/pluscoin/tasks/' + encodeURIComponent(taskId) + '/claim', { method: 'POST' });
    toast('Получено +' + data.reward + ' PlusCoin');
    await loadPlusCoin();
  } catch (e) { toast(e.message, true); if (btn) btn.disabled = false; }
}
async function buyPremium(planId) {
  try {
    const data = await api('/api/premium/buy', { method: 'POST', body: { plan: planId } });
    toast('Premium активирован до ' + new Date(data.premium_until).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }));
    if (me) { me.premium = true; me.premium_until = data.premium_until; }
    await loadPlusCoin();
    if (currentChatId) await loadMessages(currentChatId);
    renderChats();
  } catch (e) { toast(e.message, true); }
}
async function renderBotsDirectory() {
  const box = $('#bots-list');
  if (!box) return;
  try {
    const data = await api('/api/bots');
    const bots = Array.isArray(data) ? data : (data.bots || []);
    if (!bots.length) { box.innerHTML = '<p class="muted small">Ботов пока нет.</p>'; return; }
    box.innerHTML = bots.map((u) => userRowHTML(u, 'Открыть')).join('');
    $$('.user-row[data-user-id]', box).forEach((b) => b.addEventListener('click', () => { closeOverlay('search-view'); createChatWith(b.dataset.userId); }));
  } catch (e) { box.innerHTML = '<p class="muted small">Не удалось загрузить ботов.</p>'; }
}
function botEditHTML(b) {
  const tok = b.bot_token || '';
  return '<div class="bot-edit" data-bot="' + esc(uid(b)) + '">' +
    '<div class="bot-edit-head">' + avatarHTML(b, 'avatar-md') +
    '<div style="flex:1;min-width:0"><b>' + esc(displayName(b)) + '</b><span class="muted"> @' + esc(userName(b)) + '</span></div>' +
    '<button type="button" class="btn-small" data-bot-avatar="' + esc(uid(b)) + '">Фото</button></div>' +
    '<div class="field"><label>Имя</label><input type="text" data-bot-name="' + esc(uid(b)) + '" value="' + esc(displayName(b)) + '" maxlength="64"></div>' +
    '<div class="field"><label>Описание</label><textarea rows="2" data-bot-bio="' + esc(uid(b)) + '" maxlength="500">' + esc(b.bio || '') + '</textarea></div>' +
    '<div class="field"><label>Токен Bot API</label><div class="token-row"><code id="bot-token-' + esc(uid(b)) + '" data-full="' + esc(tok) + '">' + (tok ? tok.slice(0, 8) + '…' : '—') + '</code>' +
    '<button type="button" class="btn-small" data-bot-token-show="' + esc(uid(b)) + '">Показать</button>' +
    '<button type="button" class="btn-small" data-bot-token-regen="' + esc(uid(b)) + '">Обновить</button></div></div>' +
    '<button type="button" class="btn-primary" data-bot-save="' + esc(uid(b)) + '">Сохранить</button></div>';
}
async function loadMyBots() {
  const box = $('#mybots-list');
  if (!box) return;
  try {
    const data = await api('/api/bots/mine');
    const bots = Array.isArray(data) ? data : (data.bots || []);
    if (!bots.length) { box.innerHTML = '<p class="muted">У вас пока нет ботов. Создайте первого: напишите /create в чате с PlusBots.</p>'; return; }
    box.innerHTML = bots.map((b) => botEditHTML(b)).join('');
    $$('[data-bot-avatar]', box).forEach((btn) => btn.addEventListener('click', () => { botAvatarTarget = btn.dataset.botAvatar; $('#bot-avatar-file').click(); }));
    $$('[data-bot-save]', box).forEach((btn) => btn.addEventListener('click', () => saveBot(btn.dataset.botSave)));
    $$('[data-bot-token-show]', box).forEach((btn) => btn.addEventListener('click', () => {
      const el = $('#bot-token-' + btn.dataset.botTokenShow);
      if (el) el.textContent = el.dataset.full || '—';
    }));
    $$('[data-bot-token-regen]', box).forEach((btn) => btn.addEventListener('click', async () => {
      try { await api('/api/bots/' + encodeURIComponent(btn.dataset.botTokenRegen) + '/token', { method: 'POST' }); toast('Токен обновлён'); loadMyBots(); } catch (e) { toast(e.message, true); }
    }));
  } catch (e) { box.innerHTML = '<p class="muted">Не удалось загрузить ботов.</p>'; }
}
async function saveBot(botId) {
  const nameEl = document.querySelector('[data-bot-name="' + botId + '"]');
  const bioEl = document.querySelector('[data-bot-bio="' + botId + '"]');
  try {
    await api('/api/bots/' + encodeURIComponent(botId), { method: 'PATCH', body: { display_name: nameEl ? nameEl.value.trim() : undefined, bio: bioEl ? bioEl.value : undefined } });
    toast('Бот обновлён');
    loadMyBots(); renderChats();
  } catch (e) { toast(e.message, true); }
}
function resizeAvatar(file, cb) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const size = 256;
      const scale = Math.min(1, size / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      cb(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => toast('Не удалось прочитать картинку', true);
    img.src = reader.result;
  };
  reader.onerror = () => toast('Не удалось прочитать файл', true);
  reader.readAsDataURL(file);
}

/* ---------------- Группы, каналы, комментарии ---------------- */
let commentThread = null;
let createKind = 'group';
let createMembers = [];
let createAvatarData = null;
let groupSettingsId = null;
let groupAvatarData = null;

function publicChatsHTML(list) {
  if (!list || !list.length) return '';
  return '<h4 style="margin:10px 4px 4px;color:var(--muted);font-size:13px">Группы и каналы</h4>' +
    list.map((c) => '<button type="button" class="user-row" data-join-chat="' + esc(c.id) + '">' + groupAvatarHTML(c, 'avatar-md') +
      '<span style="flex:1;text-align:left"><b>' + esc(c.title || 'Группа') + (c.type === 'channel' ? '<span class="verified">✓</span>' : '') + '</b><span class="muted">' + (c.type === 'channel' ? 'Канал' : 'Группа') + ' · ' + (c.member_count || 0) + ' участников' + (c.description ? ' · ' + esc(c.description) : '') + '</span></span><span class="btn-small">Вступить</span></button>').join('');
}
function wireJoinButtons(box) {
  $$('[data-join-chat]', box).forEach((b) => b.addEventListener('click', () => joinChannel(b.dataset.joinChat, true)));
}
async function joinChannel(channelId, fromSearch) {
  let joined = null;
  try {
    const data = await api('/api/chats/' + encodeURIComponent(channelId) + '/join', { method: 'POST' });
    joined = data.chat || data;
  } catch (e) {
    if (!/уже участник/.test(e.message || '')) { toast(e.message, true); return; }
    try { const d = await api('/api/chats/' + encodeURIComponent(channelId)); joined = d.chat || d; } catch (e2) { /* откроем то, что есть в списке */ }
  }
  if (fromSearch) { closeOverlay('search-view'); const sb = $('#search-results'); if (sb) sb.classList.add('hidden'); }
  if (joined && uid(joined)) {
    if (!findChat(uid(joined))) chats.unshift(Object.assign({}, joined, { peer: null, last_message: null, unread: 0 }));
    renderChats();
    openChat(uid(joined));
  } else if (findChat(channelId)) {
    openChat(channelId);
  }
  loadChats();
  toast('Вы вступили в канал');
}

async function openComments(postId) {
  const m = findMsg(postId);
  const chat = findChat(currentChatId);
  if (!m || !chat || !chat.linked_chat_id) { toast('Комментарии недоступны', true); return; }
  const groupId = chat.linked_chat_id;
  let gchat = findChat(groupId);
  if (!gchat) {
    try {
      const data = await api('/api/chats/' + encodeURIComponent(groupId));
      const gc = data.chat || data;
      gchat = Object.assign({}, gc, { peer: null, last_message: null, unread: 0 });
      chats.push(gchat);
    } catch (e) { toast(e.message, true); return; }
  }
  await openChat(groupId);
  commentThread = { postId: postId, postText: m.text || '', groupId: groupId, channelId: uid(chat) };
  $('#thread-bar-text').textContent = m.text || '';
  $('#thread-bar').classList.remove('hidden');
  await loadMessages(groupId, true);
  $('#msg-input').focus();
}
function closeThread() {
  if (!commentThread && $('#thread-bar').classList.contains('hidden')) return;
  commentThread = null;
  $('#thread-bar').classList.add('hidden');
}

function openCreateGroup(kind) {
  createKind = kind;
  createMembers = [];
  createAvatarData = null;
  $('#create-group-title').textContent = kind === 'channel' ? 'Новый канал' : 'Новая группа';
  $('#create-group-name').value = '';
  $('#create-group-desc').value = '';
  $('#create-group-status').textContent = '';
  $('#create-group-search').value = '';
  $('#create-group-results').innerHTML = '';
  $('#create-group-avatar').outerHTML = avatarHTML({ display_name: kind === 'channel' ? 'К' : 'Г' }, 'avatar-lg').replace('class="avatar', 'id="create-group-avatar" class="avatar');
  renderPickedMembers();
  closeOverlay('newchat-view');
  openOverlay('create-group-view');
}
function renderPickedMembers() {
  const box = $('#create-group-picked');
  box.innerHTML = createMembers.map((u) => '<span class="picked-chip">' + esc(displayName(u)) + ' <button type="button" data-unpick="' + esc(uid(u)) + '" aria-label="Убрать">✕</button></span>').join('');
  $$('[data-unpick]', box).forEach((b) => b.addEventListener('click', () => {
    createMembers = createMembers.filter((u) => String(uid(u)) !== String(b.dataset.unpick));
    renderPickedMembers();
  }));
}
async function submitCreateGroup() {
  const title = $('#create-group-name').value.trim();
  if (!title) { toast('Введите название', true); return; }
  const btn = $('#create-group-submit');
  btn.disabled = true;
  try {
    const data = await api('/api/chats', { method: 'POST', body: { type: createKind, title, description: $('#create-group-desc').value.trim(), avatar: createAvatarData, member_ids: createMembers.map((u) => uid(u)) } });
    const chat = data.chat || data;
    closeOverlay('create-group-view');
    if (chat && uid(chat)) {
      if (!findChat(uid(chat))) chats.unshift(Object.assign({}, chat, { peer: null, last_message: null, unread: 0 }));
      renderChats();
      openChat(uid(chat));
    }
    loadChats();
    toast(createKind === 'channel' ? 'Канал создан' : 'Группа создана');
  } catch (e) { toast(e.message, true); }
  btn.disabled = false;
}

async function openGroupSettings(chatId) {
  groupSettingsId = chatId;
  groupAvatarData = null;
  try {
    const data = await api('/api/chats/' + encodeURIComponent(chatId));
    const chat = data.chat || data;
    const members = Array.isArray(data.members) ? data.members : [];
    const isChannel = chat.type === 'channel';
    $('#group-settings-title').textContent = isChannel ? 'Настройки канала' : 'Настройки группы';
    $('#group-avatar').outerHTML = groupAvatarHTML(chat, 'avatar-lg').replace('class="avatar', 'id="group-avatar" class="avatar');
    $('#group-name').value = chat.title || '';
    $('#group-desc').value = chat.description || '';
    $('#group-meta').textContent = (chat.member_count || members.length) + (isChannel ? ' подписчиков' : ' участников') + ' · ' + (isChannel ? 'канал' : 'группа');
    $('#group-delete').textContent = isChannel ? 'Удалить канал' : 'Удалить группу';
    $('#group-delete').classList.toggle('hidden', chat.my_role !== 'owner');
    renderGroupMembers(chat, members);
    openOverlay('group-settings-view');
  } catch (e) { toast(e.message, true); }
}
function renderGroupMembers(chat, members) {
  const box = $('#group-members');
  const canManage = chat.my_role === 'owner' || chat.my_role === 'admin';
  const isOwner = chat.my_role === 'owner';
  box.innerHTML = members.map((u) => {
    const roleLabel = u.role === 'owner' ? 'Владелец' : (u.role === 'admin' ? 'Админ' : 'Участник');
    return '<div class="member-row">' + avatarHTML(u, 'avatar-md') +
      '<span style="flex:1;min-width:0"><b>' + esc(u.display_name || u.username) + '</b><span class="muted">@' + esc(u.username || '') + ' · ' + roleLabel + '</span></span>' +
      (isOwner && u.role !== 'owner' ? '<button type="button" class="btn-small" data-role-toggle="' + esc(u.id) + '" data-role="' + esc(u.role) + '">' + (u.role === 'admin' ? 'Снять админа' : 'Сделать админом') + '</button>' : '') +
      (canManage && u.role !== 'owner' && String(u.id) !== String(uid(me)) ? '<button type="button" class="btn-small" data-member-del="' + esc(u.id) + '">Удалить</button>' : '') +
      '</div>';
  }).join('') || '<p class="muted">Нет участников.</p>';
  $$('[data-role-toggle]', box).forEach((b) => b.addEventListener('click', async () => {
    try {
      await api('/api/chats/' + encodeURIComponent(groupSettingsId) + '/members/' + encodeURIComponent(b.dataset.roleToggle) + '/role', { method: 'POST', body: { role: b.dataset.role === 'admin' ? 'member' : 'admin' } });
      toast('Роль изменена');
      openGroupSettings(groupSettingsId);
    } catch (e) { toast(e.message, true); }
  }));
  $$('[data-member-del]', box).forEach((b) => b.addEventListener('click', async () => {
    try {
      await api('/api/chats/' + encodeURIComponent(groupSettingsId) + '/members/' + encodeURIComponent(b.dataset.memberDel), { method: 'DELETE' });
      toast('Участник удалён');
      openGroupSettings(groupSettingsId); loadChats();
    } catch (e) { toast(e.message, true); }
  }));
}
async function saveGroupSettings() {
  if (!groupSettingsId) return;
  try {
    const data = await api('/api/chats/' + encodeURIComponent(groupSettingsId), { method: 'PATCH', body: { title: $('#group-name').value.trim(), description: $('#group-desc').value, avatar: groupAvatarData } });
    const chat = data.chat || data;
    const local = findChat(groupSettingsId);
    if (local) { local.title = chat.title; local.description = chat.description; local.avatar = chat.avatar; }
    renderChats();
    if (String(currentChatId) === String(groupSettingsId)) {
      $('#chat-name').textContent = chat.title || '';
      $('#chat-avatar').outerHTML = groupAvatarHTML(chat, 'avatar-md').replace('class="avatar', 'id="chat-avatar" class="avatar');
    }
    toast('Сохранено');
    openGroupSettings(groupSettingsId);
  } catch (e) { toast(e.message, true); }
}

/* ---------------- devices ---------------- */
async function loadSessions() {
  const box = $('#sessions-list');
  if (!box) return;
  try {
    const data = await api('/api/sessions');
    const arr = Array.isArray(data) ? data : (data.sessions || []);
    if (!arr.length) { box.innerHTML = '<p class="muted">Активных сессий не найдено.</p>'; return; }
    box.innerHTML = arr.map((s) => {
      const tok = s.token || s.id || '';
      const current = token && tok && token.slice(-8) === String(tok).slice(-8);
      return '<div class="set-row"><div class="set-label"><b>' + esc(s.user_agent || s.device || 'Неизвестное устройство') + '</b>' +
        '<span>' + esc(fmtDay(s.created_at) + ' ' + fmtTime(s.created_at)) + (current ? ' · текущая сессия' : '') + '</span></div>' +
        (current ? '<span class="muted small">это устройство</span>' : '<button type="button" class="btn-small" data-revoke="' + esc(tok) + '">Завершить</button>') + '</div>';
    }).join('');
    $$('[data-revoke]', box).forEach((b) => b.addEventListener('click', async () => {
      try { await api('/api/sessions/' + encodeURIComponent(b.dataset.revoke), { method: 'DELETE' }); toast('Сессия завершена'); loadSessions(); }
      catch (e) { toast(e.message, true); }
    }));
  } catch (e) { box.innerHTML = '<p class="muted">Не удалось загрузить сессии: ' + esc(e.message) + '</p>'; }
}

/* ---------------- admin ---------------- */
async function openAdmin() {
  if (!me || !me.is_admin) { toast('Админ-панель доступна только администраторам.', true); return; }
  openOverlay('admin-view');
  loadAdminUsers('');
}
async function loadAdminUsers(q) {
  const box = $('#admin-users');
  box.innerHTML = 'Загрузка…';
  try {
    let users;
    if (q) { users = await searchUsers(q); }
    else {
      const data = await api('/api/admin/users');
      users = Array.isArray(data) ? data : (data.users || []);
    }
    if (!users.length) { box.innerHTML = '<p class="muted">Пользователи не найдены.</p>'; return; }
    box.innerHTML = users.map((u) => '<div class="admin-user">' + avatarHTML(u, 'avatar-md') +
      '<span class="who"><b>' + esc(displayName(u)) + (isVerified(u) ? '<span class="verified">✓</span>' : '') + '</b>' +
      '<span>@' + esc(userName(u)) + (u.is_admin ? ' · админ' : '') + '</span></span>' +
      '<button type="button" class="btn-small' + (isVerified(u) ? ' on' : '') + '" data-verify="' + esc(uid(u)) + '" data-verified="' + (isVerified(u) ? '1' : '0') + '">' +
      (isVerified(u) ? '✓ Галочка выдана' : 'Выдать галочку') + '</button></div>').join('');
    $$('[data-verify]', box).forEach((b) => b.addEventListener('click', async () => {
      const want = b.dataset.verified !== '1';
      try {
        await api('/api/admin/users/' + encodeURIComponent(b.dataset.verify) + '/verify', { method: 'POST', body: { verified: want } });
        toast(want ? 'Галочка выдана ✓' : 'Галочка снята');
        loadAdminUsers($('#admin-user-search').value.trim());
      } catch (e) { toast(e.message, true); }
    }));
  } catch (e) { box.innerHTML = '<p class="muted">Ошибка: ' + esc(e.message) + '</p>'; }
}

/* ---------------- profile ---------------- */
async function saveProfile() {
  const name = $('#profile-name').value.trim();
  const bio = $('#profile-bio').value.trim();
  try {
    const data = await api('/api/me', { method: 'PATCH', body: { display_name: name, bio } });
    me = data.user || me;
    if (data.user) { me.display_name = name; me.bio = bio; }
    renderMe();
    $('#profile-status').textContent = 'Сохранено ✓';
    toast('Профиль обновлён');
  } catch (e) { $('#profile-status').textContent = e.message; toast(e.message, true); }
}

/* ---------------- misc ui ---------------- */
function autoGrow(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 140) + 'px';
}

/* ---------------- wire events ---------------- */
function wire() {
  $('#tab-login').addEventListener('click', () => setAuthMode('login'));
  $('#tab-register').addEventListener('click', () => setAuthMode('register'));
  $('#auth-form').addEventListener('submit', handleAuth);

  $('#profile-btn').addEventListener('click', () => { renderMe(); openOverlay('profile-view'); });
  $('#profile-save').addEventListener('click', saveProfile);
  $('#coin-chip').addEventListener('click', () => { activeSetting = 'pluscoin'; renderSettings(); openOverlay('settings-view'); });
  $('#avatar-change-btn').addEventListener('click', () => $('#avatar-file').click());
  $('#avatar-file').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    resizeAvatar(f, async (dataUrl) => {
      try {
        const data = await api('/api/me', { method: 'PATCH', body: { avatar: dataUrl } });
        me = data.user;
        renderMe(); renderChats();
        toast('Аватарка обновлена');
        if (pluscoin) loadPlusCoin();
      } catch (err) { toast(err.message, true); }
    });
    e.target.value = '';
  });
  $('#bot-avatar-file').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f || !botAvatarTarget) return;
    const botId = botAvatarTarget;
    resizeAvatar(f, async (dataUrl) => {
      try {
        await api('/api/bots/' + encodeURIComponent(botId), { method: 'PATCH', body: { avatar: dataUrl } });
        toast('Аватарка бота обновлена');
        loadMyBots(); renderChats();
      } catch (err) { toast(err.message, true); }
    });
    e.target.value = '';
  });
  $('#logout-btn').addEventListener('click', () => { closeOverlay('profile-view'); logout(); });
  $('#new-chat-btn').addEventListener('click', () => openOverlay('newchat-view'));
  $('#chat-back').addEventListener('click', closeChat);

  $('#chat-search').addEventListener('input', debounceSearch(() => {
    renderChats();
    const q = $('#chat-search').value.trim();
    const box = $('#search-results');
    if (q.length >= 2) {
      box.classList.remove('hidden');
      box.innerHTML = '<h4>Поиск людей</h4><p class="muted small">Ищем…</p>';
      searchUsers(q).then((users) => {
        box.innerHTML = '<h4>Поиск людей</h4>' + (users.length ? users.map((u) => userRowHTML(u, 'Написать')).join('') : '<p class="muted small">Никого не найдено.</p>');
        $$('.user-row[data-user-id]', box).forEach((b) => b.addEventListener('click', () => { box.classList.add('hidden'); createChatWith(b.dataset.userId); }));
        api('/api/chats/public?q=' + encodeURIComponent(q)).then((data) => {
          const pub = Array.isArray(data.chats) ? data.chats : [];
          if (pub.length) {
            box.innerHTML += publicChatsHTML(pub);
            wireJoinButtons(box);
          }
        }).catch(() => {});
      }).catch(() => { box.innerHTML = '<h4>Поиск людей</h4><p class="muted small">Поиск недоступен.</p>'; });
    } else box.classList.add('hidden');
  }, 350));

  $('#composer').addEventListener('submit', (e) => { e.preventDefault(); sendMessage($('#msg-input').value); });
  $('#msg-input').addEventListener('input', (e) => autoGrow(e.target));
  $('#msg-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && settings.enterToSend) { e.preventDefault(); sendMessage(e.target.value); }
  });
  $('#emoji-btn').addEventListener('click', () => { renderEmojiPanel(); $('#emoji-panel').classList.toggle('hidden'); });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#emoji-panel') && !e.target.closest('#emoji-btn')) $('#emoji-panel').classList.add('hidden');
  });

  // долгое нажатие / правый клик по сообщению — меню: ответить, переслать, реакция
  let lpTimer = null, lpStart = null, lpMid = null;
  const msgsBox = $('#messages');
  msgsBox.addEventListener('contextmenu', (e) => {
    const el = e.target.closest('.msg');
    if (!el) return;
    e.preventDefault();
    openMsgMenu(el.dataset.mid, e.clientX, e.clientY);
  });
  msgsBox.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.msg');
    if (!el || e.target.closest('.react-chip') || e.target.closest('.msg-quote')) return;
    lpMid = el.dataset.mid; lpStart = { x: e.clientX, y: e.clientY };
    clearTimeout(lpTimer);
    lpTimer = setTimeout(() => { openMsgMenu(lpMid, lpStart.x, lpStart.y); lpTimer = null; }, 500);
  });
  ['pointerup', 'pointercancel'].forEach((ev) => msgsBox.addEventListener(ev, () => { clearTimeout(lpTimer); lpTimer = null; lpStart = null; }));
  msgsBox.addEventListener('pointermove', (e) => {
    if (lpStart && Math.hypot(e.clientX - lpStart.x, e.clientY - lpStart.y) > 20) { clearTimeout(lpTimer); lpTimer = null; lpStart = null; }
  });
  msgsBox.addEventListener('scroll', () => closeMsgMenu(), { passive: true });
  msgsBox.addEventListener('click', (e) => {
    const plan = e.target.closest('[data-plan]');
    if (plan) { buyPremium(plan.dataset.plan); return; }
    const jc = e.target.closest('[data-join-channel]');
    if (jc) { joinChannel(jc.dataset.joinChannel); return; }
    const cm = e.target.closest('[data-comments]');
    if (cm) { openComments(cm.dataset.comments); return; }
    const chip = e.target.closest('[data-react]');
    if (chip) { toggleReaction(chip.dataset.mid, chip.dataset.react); return; }
    const q = e.target.closest('[data-reply-scroll]');
    if (q) {
      const target = msgsBox.querySelector('[data-mid="' + q.dataset.replyScroll + '"]');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.remove('msg-flash'); void target.offsetWidth; target.classList.add('msg-flash');
      }
    }
  });
  $('#msg-menu').addEventListener('click', (e) => {
    const r = e.target.closest('[data-menu-react]');
    if (r) { const mid = menuMsgId; closeMsgMenu(); toggleReaction(mid, r.dataset.menuReact); return; }
    const a = e.target.closest('[data-menu-action]');
    if (a) {
      const m = findMsg(menuMsgId);
      closeMsgMenu();
      if (!m) return;
      if (a.dataset.menuAction === 'reply') startReply(m);
      else if (a.dataset.menuAction === 'forward') openForwardPicker(m);
    }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#msg-menu') && Date.now() - (menuOpenedAt || 0) > 400) closeMsgMenu();
  });
  $('#reply-bar-cancel').addEventListener('click', cancelReply);
  $('#thread-bar-cancel').addEventListener('click', async () => {
    const t = commentThread;
    closeThread();
    if (t && t.channelId && findChat(t.channelId)) openChat(t.channelId);
    else if (t) await loadMessages(currentChatId, true);
  });

  $('#chat-search-btn').addEventListener('click', openMsgSearch);
  $('#msg-search-close').addEventListener('click', closeMsgSearch);
  $('#msg-search-input').addEventListener('input', debounceSearch(() => {
    msgFilter = $('#msg-search-input').value.trim().toLowerCase();
    renderMessages();
    const count = (messagesCache[currentChatId] || []).filter((m) => (m.text || '').toLowerCase().includes(msgFilter)).length;
    $('#msg-search-count').textContent = msgFilter ? 'Найдено: ' + count : '';
  }, 200));
  $('#chat-menu-btn').addEventListener('click', () => {
    if (!currentPeer) return;
    toast((isOfficialChat(findChat(currentChatId) || {}) ? 'Официальный чат PlusChat ✓' : displayName(currentPeer)) + (userName(currentPeer) ? ' · @' + userName(currentPeer) : '') + (currentPeer.bio ? ' · ' + currentPeer.bio : ''));
  });
  $('#chat-peer').addEventListener('click', () => {
    const chat = findChat(currentChatId);
    if (chat && isGroupChat(chat)) { openGroupSettings(currentChatId); return; }
    if (currentPeer) { renderMe(); openOverlay('profile-view'); }
  });

  // создание группы / канала
  $('#create-group-btn').addEventListener('click', () => openCreateGroup('group'));
  $('#create-channel-btn').addEventListener('click', () => openCreateGroup('channel'));
  $('#create-group-submit').addEventListener('click', submitCreateGroup);
  $('#create-group-avatar-btn').addEventListener('click', () => $('#create-group-avatar-file').click());
  $('#create-group-avatar-file').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    resizeAvatar(f, (dataUrl) => {
      createAvatarData = dataUrl;
      $('#create-group-avatar').outerHTML = '<span id="create-group-avatar" class="avatar avatar-lg"><img src="' + esc(dataUrl) + '" alt=""></span>';
    });
    e.target.value = '';
  });
  $('#create-group-search').addEventListener('input', debounceSearch(async () => {
    const q = $('#create-group-search').value.trim();
    const box = $('#create-group-results');
    if (q.length < 2) { box.innerHTML = ''; return; }
    box.innerHTML = '<p class="muted small">Ищем…</p>';
    try {
      const users = await searchUsers(q);
      const list = users.filter((u) => !me || String(uid(u)) !== String(uid(me))).filter((u) => !createMembers.some((m) => String(uid(m)) === String(uid(u))));
      box.innerHTML = list.length ? list.map((u) => userRowHTML(u, 'Добавить')).join('') : '<p class="muted">Никого не найдено.</p>';
      $$('.user-row[data-user-id]', box).forEach((b) => b.addEventListener('click', () => {
        const u = list.find((x) => String(uid(x)) === String(b.dataset.userId));
        if (u) { createMembers.push(u); renderPickedMembers(); box.innerHTML = ''; $('#create-group-search').value = ''; }
      }));
    } catch (e) { box.innerHTML = '<p class="muted">Поиск недоступен.</p>'; }
  }, 350));

  // настройки группы / канала
  $('#group-save').addEventListener('click', saveGroupSettings);
  $('#group-avatar-btn').addEventListener('click', () => $('#group-avatar-file').click());
  $('#group-avatar-file').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    resizeAvatar(f, (dataUrl) => {
      groupAvatarData = dataUrl;
      $('#group-avatar').outerHTML = '<span id="group-avatar" class="avatar avatar-lg"><img src="' + esc(dataUrl) + '" alt=""></span>';
    });
    e.target.value = '';
  });
  $('#group-add-search').addEventListener('input', debounceSearch(async () => {
    const q = $('#group-add-search').value.trim();
    const box = $('#group-add-results');
    if (!groupSettingsId) return;
    if (q.length < 2) { box.innerHTML = ''; return; }
    box.innerHTML = '<p class="muted small">Ищем…</p>';
    try {
      const users = await searchUsers(q);
      box.innerHTML = users.length ? users.map((u) => userRowHTML(u, 'Добавить')).join('') : '<p class="muted">Никого не найдено.</p>';
      $$('.user-row[data-user-id]', box).forEach((b) => b.addEventListener('click', async () => {
        try {
          await api('/api/chats/' + encodeURIComponent(groupSettingsId) + '/members', { method: 'POST', body: { user_id: b.dataset.userId } });
          toast('Участник добавлен');
          box.innerHTML = ''; $('#group-add-search').value = '';
          openGroupSettings(groupSettingsId); loadChats();
        } catch (e) { toast(e.message, true); }
      }));
    } catch (e) { box.innerHTML = '<p class="muted">Поиск недоступен.</p>'; }
  }, 350));
  $('#group-leave').addEventListener('click', async () => {
    if (!groupSettingsId || !me) return;
    try {
      const data = await api('/api/chats/' + encodeURIComponent(groupSettingsId) + '/members/' + encodeURIComponent(uid(me)), { method: 'DELETE' });
      closeOverlay('group-settings-view');
      if (data.deleted) toast('Группа удалена — вы были последним участником');
      else toast('Вы покинули чат');
      if (String(currentChatId) === String(groupSettingsId)) closeChat();
      await loadChats();
    } catch (e) { toast(e.message, true); }
  });
  $('#group-delete').addEventListener('click', async () => {
    if (!groupSettingsId) return;
    try {
      await api('/api/chats/' + encodeURIComponent(groupSettingsId), { method: 'DELETE' });
      closeOverlay('group-settings-view');
      if (String(currentChatId) === String(groupSettingsId)) closeChat();
      await loadChats();
      toast('Удалено');
    } catch (e) { toast(e.message, true); }
  });

  $$('.quick-card').forEach((b) => b.addEventListener('click', () => {
    const a = b.dataset.action;
    if (a === 'open-official') {
      const off = chats.find((c) => isOfficialChat(c));
      if (off) openChat(uid(off)); else toast('Официальный чат появится после регистрации. Если его нет — обновите список чатов.');
    } else if (a === 'new-chat') openOverlay('newchat-view');
    else if (a === 'open-settings') { activeSetting = 'appearance'; renderSettings(); openOverlay('settings-view'); }
    else if (a === 'open-profile') { renderMe(); openOverlay('profile-view'); }
  }));

  $$('.overlay-close').forEach((b) => b.addEventListener('click', () => closeOverlay(b.dataset.close)));
  $$('.overlay-view').forEach((ov) => ov.addEventListener('click', (e) => { if (e.target === ov) ov.classList.add('hidden'); }));

  $$('.nav-item').forEach((b) => b.addEventListener('click', () => {
    $$('.nav-item').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    const nav = b.dataset.nav;
    if (nav === 'chats') { closeAllOverlays(); closeChat(); }
    else if (nav === 'search') { renderBotsDirectory(); openOverlay('search-view'); }
    else if (nav === 'settings') { activeSetting = 'appearance'; renderSettings(); openOverlay('settings-view'); }
  }));

  $('#global-search').addEventListener('input', debounceSearch(() => runGlobalSearch($('#global-search').value), 350));
  $('#newchat-search').addEventListener('input', debounceSearch(async () => {
    const q = $('#newchat-search').value.trim();
    const box = $('#newchat-results');
    if (q.length < 2) { box.innerHTML = ''; return; }
    box.innerHTML = '<p class="muted small">Ищем…</p>';
    try {
      const users = await searchUsers(q);
      box.innerHTML = users.length ? users.filter((u) => !me || String(uid(u)) !== String(uid(me))).map((u) => userRowHTML(u, 'Написать')).join('') : '<p class="muted">Никого не найдено. Проверьте @username.</p>';
      $$('.user-row[data-user-id]', box).forEach((b) => b.addEventListener('click', () => createChatWith(b.dataset.userId)));
    } catch (e) { box.innerHTML = '<p class="muted">Поиск недоступен: ' + esc(e.message) + '</p>'; }
  }, 350));

  $('#broadcast-send').addEventListener('click', async () => {
    const text = $('#broadcast-text').value.trim();
    if (!text) { toast('Введите текст уведомления.', true); return; }
    try {
      const data = await api('/api/admin/broadcast', { method: 'POST', body: { text } });
      $('#broadcast-status').textContent = 'Отправлено пользователям: ' + (data.sent_to != null ? data.sent_to : '—');
      $('#broadcast-text').value = '';
      toast('Уведомление разослано ✓');
    } catch (e) { toast(e.message, true); }
  });
  $('#admin-user-search').addEventListener('input', debounceSearch(() => loadAdminUsers($('#admin-user-search').value.trim()), 350));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (me) { openOverlay('search-view'); $('#global-search').focus(); } }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'e') { e.preventDefault(); if (currentChatId) { renderEmojiPanel(); $('#emoji-panel').classList.toggle('hidden'); } }
    else if (e.key === 'Escape') {
      if (!$('#emoji-panel').classList.contains('hidden')) $('#emoji-panel').classList.add('hidden');
      else if (!$('#msg-search-bar').classList.contains('hidden')) closeMsgSearch();
      else if ($$('.overlay-view:not(.hidden)').length) closeAllOverlays();
      else if (currentChatId) closeChat();
    }
  });
}

wire();
boot();
