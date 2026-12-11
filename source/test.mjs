// End-to-end check of the built game in a real Chrome, over the DevTools protocol.
// Verifies: the app renders, a tap plants, the save lands in localStorage,
// a reload restores the farm, and the service worker registers.
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const URL_BASE = process.env.APP_URL || 'http://127.0.0.1:8099/index.html';
const PROFILE = '/tmp/mazraati-profile';

const chrome = spawn('google-chrome-stable', [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    '--remote-debugging-port=9222',
    `--user-data-dir=${PROFILE}`,
    '--window-size=390,844',
    'about:blank',
], { stdio: 'ignore' });

async function targets() {
    for (let i = 0; i < 40; i += 1) {
        try {
            const res = await fetch('http://127.0.0.1:9222/json');
            const list = await res.json();
            const page = list.find((t) => t.type === 'page');
            if (page) return page;
        } catch {
            /* chrome not up yet */
        }
        await sleep(250);
    }
    throw new Error('chrome did not start');
}

const page = await targets();
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
});

let nextId = 1;
const pending = new Map();
ws.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
        pending.get(msg.id)(msg);
        pending.delete(msg.id);
    }
});

function send(method, params = {}) {
    const id = nextId++;
    ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve) => pending.set(id, resolve));
}

async function evaluate(expression) {
    const res = await send('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true,
    });
    if (res.result?.exceptionDetails) throw new Error(JSON.stringify(res.result.exceptionDetails));
    return res.result?.result?.value;
}

async function loadPage(url) {
    await send('Page.enable');
    await send('Page.navigate', { url });
    for (let i = 0; i < 40; i += 1) {
        await sleep(250);
        const ready = await evaluate('document.readyState === "complete" && !!document.querySelector(".farm-grid")');
        if (ready) return;
    }
    throw new Error('page did not render');
}

const results = [];

await loadPage(URL_BASE);
results.push(['title', await evaluate('document.title')]);
results.push(['tabs', await evaluate('[...document.querySelectorAll(".farm-tabs button")].map(b=>b.textContent).join("|")')]);
results.push(['coins before', await evaluate('document.querySelectorAll(".farm-chip")[0].textContent')]);

const planted = await evaluate(`(() => {
    const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('ازرع قمحًا'));
    if (!btn) return 'no button';
    btn.click();
    return 'clicked';
})()`);
results.push(['tap plant-all', planted]);
await sleep(800);
results.push(['coins after', await evaluate('document.querySelectorAll(".farm-chip")[0].textContent')]);
results.push(['timers running', await evaluate('[...document.querySelectorAll(".farm-tile-time")].map(e=>e.textContent).join(",")')]);
results.push(['save in localStorage', await evaluate('(localStorage.getItem("farm-town.v1.app") || "").slice(0, 90)')]);
results.push(['service worker', await evaluate('navigator.serviceWorker.getRegistration().then(r => r ? (r.active ? "active" : "installing") : "none")')]);

await loadPage(URL_BASE);
await sleep(500);
results.push(['after reload coins', await evaluate('document.querySelectorAll(".farm-chip")[0].textContent')]);
results.push(['after reload timers', await evaluate('[...document.querySelectorAll(".farm-tile-time")].map(e=>e.textContent).join(",")')]);
results.push(['after reload plots planted', await evaluate('document.querySelectorAll(".farm-tile:not(.is-empty):not(.is-locked)").length')]);

for (const [label, value] of results) console.log(`${label}: ${value}`);

ws.close();
chrome.kill('SIGKILL');
process.exit(0);
