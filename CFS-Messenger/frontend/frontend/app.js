const $ = id => document.getElementById(id);
let csrf, me, peer, socket, reconnect, registering = false, chats = [], history = [], queryId = 0, selectionId = 0;
const unread = new Set();
async function api(path, options = {}) {
  const headers = {...options.headers};
  if (options.body && !(options.body instanceof URLSearchParams)) headers['Content-Type'] = 'application/json';
  if (options.method && options.method !== 'GET') headers[csrf.headerName] = csrf.token;
  const response = await fetch('/api' + path, {...options, headers});
  if (!response.ok) {
    if (response.status === 401 && me) { reset(); await refreshCsrf(); }
    let detail; try { detail = (await response.json()).error; } catch {}
    throw new Error(detail || (response.status === 401 ? 'Please check your username and password.' : 'Request failed. Please try again.'));
  }
  return response.status === 204 ? null : response.json();
}
async function refreshCsrf() { csrf = await api('/csrf'); }
function initials(person) { return person.displayName.split(/\s+/).slice(0, 2).map(x => x[0]).join('').toUpperCase(); }
function time(value) { return new Date(value).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}); }
function el(tag, className, text) { const node = document.createElement(tag); node.className = className; if (text !== undefined) node.textContent = text; return node; }
function reset() {
  me = null; peer = null; selectionId++; queryId++; chats = []; history = []; unread.clear();
  clearTimeout(reconnect); if (socket) { socket.onclose = null; socket.close(); }
  $('app').hidden = true; $('auth').hidden = false; $('app').classList.remove('chat-open');
  $('active-chat').hidden = true; $('empty-chat').hidden = false; $('search').value = ''; $('message').value = '';
}
$('switch-mode').onclick = () => {
  registering = !registering;
  $('auth-title').textContent = registering ? 'Make yourself at home.' : 'Good to see you.';
  $('auth-subtitle').textContent = registering ? 'One username. Your own little corner of Loop.' : 'Sign in to pick up where you left off.';
  $('name-label').hidden = !registering; $('display-name').required = registering;
  $('password').autocomplete = registering ? 'new-password' : 'current-password';
  $('auth-submit').textContent = registering ? 'Create account →' : 'Sign in →';
  $('switch-copy').textContent = registering ? 'Already on Loop?' : 'New around here?';
  $('switch-mode').textContent = registering ? 'Sign in' : 'Create an account'; $('auth-error').textContent = '';
};
$('auth-form').onsubmit = async e => {
  e.preventDefault(); $('auth-submit').disabled = true; $('auth-error').textContent = '';
  try {
    await refreshCsrf();
    const username = $('username').value.trim(), password = $('password').value;
    if (registering) await api('/register', {method: 'POST', body: JSON.stringify({username, password, displayName: $('display-name').value.trim()})});
    await api('/login', {method: 'POST', body: new URLSearchParams({username, password})});
    $('password').value = ''; await enter();
  } catch (error) { $('auth-error').textContent = error.message; }
  finally { $('auth-submit').disabled = false; }
};
async function enter() {
  await refreshCsrf(); me = await api('/me');
  $('auth').hidden = true; $('app').hidden = false; $('rail-avatar').textContent = initials(me); $('my-username').textContent = '@' + me.username;
  await loadChats(); connect();
}
async function loadChats() { chats = await api('/conversations'); if (!$('search').value.trim()) renderPeople(); }
function renderPeople(results) {
  const searching = results !== undefined;
  $('list-label').textContent = searching ? 'PEOPLE ON LOOP' : 'ALL CONVERSATIONS';
  const items = searching ? results.map(person => ({person})) : chats;
  $('conversation-count').textContent = items.length; $('people').replaceChildren();
  if (!items.length) $('people').append(el('p', 'list-empty', searching ? 'No usernames found. Try another search.' : 'Your conversations start here.\nSearch a username to say hello.'));
  items.forEach(({person, lastMessage}) => {
    const button = el('button', 'person' + (peer?.username === person.username ? ' selected' : ''));
    const avatar = el('span', 'avatar', initials(person)), details = el('div', 'person-details'), top = el('div', 'person-top');
    top.append(el('strong', '', person.displayName), el('time', '', unread.has(person.username) ? '● NEW' : lastMessage ? time(lastMessage.sentAt) : ''));
    details.append(top, el('p', '', lastMessage ? (lastMessage.sender === me.username ? 'You: ' : '') + lastMessage.body : '@' + person.username));
    button.append(avatar, details); button.onclick = () => openChat(person).catch(showError); $('people').append(button);
  });
}
let searchTimer;
$('search').oninput = () => {
  clearTimeout(searchTimer); const id = ++queryId, query = $('search').value.trim();
  if (!query) return renderPeople();
  searchTimer = setTimeout(async () => {
    try { const people = await api('/users?q=' + encodeURIComponent(query)); if (id === queryId) renderPeople(people); }
    catch (error) { if (id === queryId) { $('people').replaceChildren(el('p', 'list-empty', error.message)); } }
  }, 200);
};
async function openChat(person) {
  const id = ++selectionId; peer = person; unread.delete(person.username); history = [];
  $('message').value = ''; $('chat-error').textContent = ''; $('messages').replaceChildren();
  $('empty-chat').hidden = true; $('active-chat').hidden = false; $('app').classList.add('chat-open');
  $('peer-name').textContent = person.displayName; $('peer-username').textContent = '@' + person.username; $('peer-avatar').textContent = initials(person);
  if (!$('search').value) renderPeople();
  const batch = await api('/message/' + encodeURIComponent(person.username) + '?before=' + Number.MAX_SAFE_INTEGER);
  if (selectionId !== id) return;
  history = merge(history, batch); $('older').hidden = batch.length < 50; renderMessages(); $('message').focus();
}
function merge(a, b) { return [...new Map([...a, ...b].map(m => [m.id, m])).values()].sort((a, b) => a.id - b.id); }
function renderMessages(scroll = true) {
  $('messages').replaceChildren(); let day = '';
  if (!history.length) $('messages').append(el('p', 'list-empty', 'This is the beginning of your conversation. Say hello!'));
  for (const message of history) {
    const date = new Date(message.sentAt).toLocaleDateString([], {day: 'numeric', month: 'short', year: 'numeric'});
    if (date !== day) { $('messages').append(el('div', 'date-divider', date)); day = date; }
    const row = el('div', 'message-row' + (message.sender === me.username ? ' mine' : '')), bubble = el('div', 'bubble');
    bubble.append(el('div', 'body', message.body), el('time', '', time(message.sentAt))); row.append(bubble); $('messages').append(row);
  }
  if (scroll) $('message-area').scrollTop = $('message-area').scrollHeight;
}
$('older').onclick = async () => {
  const id = selectionId; $('older').disabled = true;
  try {
    const batch = await api('/message/' + encodeURIComponent(peer.username) + '?before=' + (history[0]?.id || Number.MAX_SAFE_INTEGER));
    if (id !== selectionId) return;
    const oldHeight = $('message-area').scrollHeight; history = merge(history, batch); renderMessages(false);
    $('message-area').scrollTop += $('message-area').scrollHeight - oldHeight; $('older').hidden = batch.length < 50;
  } catch (error) { showError(error); } finally { $('older').disabled = false; }
};
function showError(error) { $('chat-error').textContent = error.message; }
function receive(message) {
  const other = message.sender === me.username ? message.recipient : message.sender;
  if (peer?.username === other) { history = merge(history, [message]); renderMessages(); }
  else if (message.sender !== me.username) unread.add(other);
  loadChats().catch(showError);
}
function connect() {
  clearTimeout(reconnect); if (!me) return;
  socket = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws');
  socket.onopen = async () => {
    $('connection').textContent = 'Live connection';
    try { await loadChats(); if (peer) { const id = selectionId; const latest = await api('/message/' + encodeURIComponent(peer.username) + '?before=' + Number.MAX_SAFE_INTEGER); if (id === selectionId) { history = latest; $('older').hidden = latest.length < 50; renderMessages(); } } } catch(error) { showError(error); }
  };
  socket.onmessage = event => { if (me) receive(JSON.parse(event.data)); };
  socket.onclose = () => { $('connection').textContent = 'Reconnecting…'; if (me) reconnect = setTimeout(async () => { try { await api('/me'); connect(); } catch { if (me) connect(); } }, 2500); };
}
$('composer').onsubmit = async e => {
  e.preventDefault(); const body = $('message').value.trim(); if (!body || !peer) return;
  const id = selectionId, original = $('message').value; $('send').disabled = true; $('chat-error').textContent = '';
  try {
    const sent = await api('/messages', {method: 'POST', body: JSON.stringify({recipient: peer.username, body})});
    if (id === selectionId && $('message').value === original) $('message').value = '';
    if (me) receive(sent);
  } catch (error) { showError(error); } finally { $('send').disabled = false; $('message').focus(); }
};
$('message').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!$('send').disabled) $('composer').requestSubmit(); } };
$('emoji').onclick = () => { if ($('message').value.length < 3999) $('message').value += '😊'; $('message').focus(); };
$('logout').onclick = async () => { try { await api('/logout', {method: 'POST'}); reset(); await refreshCsrf(); } catch(error) { showError(error); } };
$('back').onclick = () => $('app').classList.remove('chat-open');
$('start-chat').onclick = $('new-chat').onclick = () => $('search').focus();
(async () => { try { await refreshCsrf(); const response = await fetch('/api/me'); if (response.ok) await enter(); } catch { $('auth-error').textContent = 'Cannot reach the server. Please refresh to try again.'; } })();
