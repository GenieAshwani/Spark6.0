// Run against an isolated backend test database, never the normal MySQL instance.
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'vite';
import WebSocket from 'ws';

const backend = process.env.TEST_BACKEND_URL || 'http://127.0.0.1:8095';
const server = await createServer({
  configFile: false,
  server: {
    host: 'localhost', port: 3001, strictPort: true,
    proxy: {
      '/api': { target: backend, changeOrigin: true },
      '/ws': { target: backend, changeOrigin: true, ws: true },
    },
  },
});
await server.listen();
const origin = 'http://localhost:3001';
class Client {
  cookie = '';
  csrf;
  async request(path, body, form = false) {
    const headers = { Cookie: this.cookie, Origin: origin };
    if (body !== undefined) {
      headers[this.csrf.headerName] = this.csrf.token;
      headers['Content-Type'] = form ? 'application/x-www-form-urlencoded' : 'application/json';
    }
    const response = await fetch(origin + path, {
      method: body === undefined ? 'GET' : 'POST', headers,
      body: body === undefined ? undefined : form ? new URLSearchParams(body) : JSON.stringify(body),
    });
    for (const cookie of response.headers.getSetCookie()) this.cookie = cookie.split(';')[0];
    assert.ok(response.ok, `${path} returned ${response.status}: ${await (response.ok ? Promise.resolve('') : response.text())}`);
    return response.status === 204 ? null : response.json();
  }
  async login(username) {
    this.csrf = await this.request('/api/csrf');
    await this.request('/api/register', { username, displayName: username, password: 'proxy-test-password' });
    await this.request('/api/login', { username, password: 'proxy-test-password' }, true);
    this.csrf = await this.request('/api/csrf');
    assert.equal((await this.request('/api/me')).username, username);
  }
}
let socket;
try {
  const html = await fetch(origin).then(r => r.text());
  assert.ok(html.includes('WELCOME TO LOOP'));
  const a = new Client(), b = new Client(), suffix = Date.now().toString(36);
  const alice = 'proxy_a_' + suffix, bob = 'proxy_b_' + suffix;
  await a.login(alice); await b.login(bob);
  assert.equal((await a.request('/api/users?q=' + bob))[0].username, bob);
  socket = new WebSocket(origin.replace('http:', 'ws:') + '/ws', { headers: { Cookie: b.cookie, Origin: origin } });
  await once(socket, 'open', { signal: AbortSignal.timeout(5000) });
  const incoming = once(socket, 'message', { signal: AbortSignal.timeout(5000) });
  await a.request('/api/messages', { recipient: bob, body: 'Hello through the separate frontend!' });
  assert.equal(JSON.parse((await incoming)[0].toString()).sender, alice);
  assert.equal((await b.request('/api/message/' + alice + '?before=' + Number.MAX_SAFE_INTEGER)).length, 1);
  const closed = once(socket, 'close', { signal: AbortSignal.timeout(5000) });
  await b.request('/api/logout', {});
  await closed;
  assert.equal((await fetch(origin + '/api/me', { headers: { Cookie: b.cookie } })).status, 401);
  console.log('PASS: separate UI, proxy, CSRF, login, search, saved history, WebSocket delivery and logout');
} finally {
  socket?.terminate();
  await server.close();
}
