// Convierte /imprimir en public/invitaciones.pdf con el navegador ya instalado (sin dependencias).
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

const BASE = '/familia-choque-garcia/';
const OUTPUT = path.resolve('public/invitaciones.pdf');
const DIST = path.resolve('dist');
const START_TIMEOUT_MS = 15000;
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

const browser = ['brave-browser', 'google-chrome', 'chromium', 'chromium-browser'].find((name) => !spawnSync(name, ['--version']).error);
if (!browser) throw new Error('Falta un navegador: instala Brave, Chrome o Chromium.');
execFileSync(process.execPath, [path.resolve('node_modules/astro/bin/astro.mjs'), 'build'], { stdio: 'inherit' });

// Servidor mínimo de dist/: `astro preview` puede quedar corriendo en segundo plano.
const server = http.createServer((req, res) => {
  const relative = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(BASE, '/');
  const file = path.join(DIST, relative.endsWith('/') ? `${relative}index.html` : relative);
  if (!file.startsWith(DIST) || !fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream' }).end(fs.readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

// Se usa el protocolo de depuración porque `--print-to-pdf` se cuelga en Brave.
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'invitaciones-'));
const child = spawn(browser, ['--headless=new', `--user-data-dir=${profile}`, '--remote-debugging-port=0', '--no-first-run', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const closed = new Promise((resolve) => child.once('exit', resolve));
let socket;
let send;
try {
  const endpoint = await new Promise((resolve, reject) => {
    let output = '';
    setTimeout(() => reject(new Error('El navegador no respondió.')), START_TIMEOUT_MS).unref();
    child.stderr.on('data', (chunk) => {
      const match = (output += chunk).match(/ws:\/\/[^\s]+/);
      if (match) resolve(new URL(match[0]));
    });
  });
  const targets = await (await fetch(`http://${endpoint.host}/json`)).json();
  socket = new WebSocket(targets.find((target) => target.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });

  let nextId = 0;
  const pending = new Map();
  let pageLoaded;
  const loaded = new Promise((resolve) => (pageLoaded = resolve));
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === 'Page.loadEventFired') pageLoaded();
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  };
  send = (method, params = {}) => new Promise((resolve, reject) => {
    pending.set(++nextId, { resolve, reject });
    socket.send(JSON.stringify({ id: nextId, method, params }));
  });

  await send('Page.enable');
  await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}${BASE}imprimir/` });
  await loaded;
  const fonts = await send('Runtime.evaluate', { expression: "document.fonts.ready.then(() => document.fonts.check('20px \"Great Vibes\"') && [...document.fonts].some((font) => font.status === 'loaded'))", awaitPromise: true, returnByValue: true });
  if (!fonts.result.value) throw new Error('No cargaron las letras: revisa la conexión a internet y repite.');
  const { data } = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true });
  fs.writeFileSync(OUTPUT, Buffer.from(data, 'base64'));
  console.log(`PDF listo: ${OUTPUT}`);
} finally {
  send?.('Browser.close').catch(() => {}); // al cerrarse no siempre alcanza a responder
  setTimeout(() => child.kill(), 3000).unref();
  await closed;
  socket?.close();
  server.close();
  server.closeAllConnections();
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
