// Screenshots of the standalone build at phone widths, one per tab.
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const URL_BASE = process.env.APP_URL || 'http://127.0.0.1:8099/index.html';

const chrome = spawn('google-chrome-stable', [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    '--remote-debugging-port=9223',
    '--user-data-dir=/tmp/mazraati-shots',
    'about:blank',
], { stdio: 'ignore' });

async function target() {
    for (let i = 0; i < 40; i += 1) {
        try {
            const list = await (await fetch('http://127.0.0.1:9223/json')).json();
            const page = list.find((t) => t.type === 'page');
            if (page) return page;
        } catch {}
        await sleep(250);
    }
    throw new Error('chrome did not start');
}

const page = await target();
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let nextId = 1;
const pending = new Map();
ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
});
const send = (method, params = {}) => {
    const id = nextId++;
    ws.send(JSON.stringify({ id, method, params }));
    return new Promise((res) => pending.set(id, res));
};
const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    return r.result?.result?.value;
};

async function shot(name, width, height, action) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: true });
    await send('Page.navigate', { url: URL_BASE });
    for (let i = 0; i < 40; i += 1) {
        await sleep(250);
        if (await evaluate('!!document.querySelector(".farm-grid")')) break;
    }
    if (action) { await evaluate(action); await sleep(600); }
    const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
    writeFileSync(`/downloads/app-${name}.png`, Buffer.from(r.result.data, 'base64'));
    console.log(`/downloads/app-${name}.png`);
}

await send('Page.enable');
await send('Runtime.enable');
await shot('farm-320', 320, 900);
await shot('town-390', 390, 900, `[...document.querySelectorAll('.farm-tabs button')].find(b=>b.textContent==='القرية').click()`);
await shot('quests-390', 390, 1100, `[...document.querySelectorAll('.farm-tabs button')].find(b=>b.textContent==='المهام').click()`);

ws.close();
chrome.kill('SIGKILL');
process.exit(0);
