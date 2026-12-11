// Rasterises the logo SVG into the PNG sizes the manifest and iOS need.
// Chrome does the rendering so the PNGs match exactly what the browser draws.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '..', '..');
const icons = join(site, 'icons');
mkdirSync(icons, { recursive: true });

const logoSvg = readFileSync(join(here, 'logo.svg'), 'utf8');
writeFileSync(join(icons, 'icon.svg'), logoSvg);

// The same art without the rounded corners, for the maskable icon: the OS
// applies its own shape, so the background has to run to the edges.
const squareSvg = logoSvg.replace(/\s*<defs>[\s\S]*?<\/defs>/, '').replace('<g clip-path="url(#round)">', '<g>');
writeFileSync(join(icons, 'icon-square.svg'), squareSvg);

function render(name, width, height, body, background) {
    const page = join('/tmp', `icon-${name}.html`);
    writeFileSync(
        page,
        `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:${background};width:${width}px;height:${height}px}</style></head><body>${body}</body></html>`,
    );
    const out = join(icons, `${name}.png`);
    execFileSync('google-chrome-stable', [
        '--headless=new',
        '--no-sandbox',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        `--window-size=${width},${height}`,
        `--screenshot=${out}`,
        `--user-data-dir=/tmp/icon-profile-${name}`,
        `file://${page}`,
    ], { stdio: 'ignore' });
    console.log(`${out} ${width}x${height}`);
}

const full = (src) => `<img src="${src}" style="display:block;width:100vw;height:100vh">`;
const svgPath = join(icons, 'icon.svg');
const squarePath = join(icons, 'icon-square.svg');

render('icon-192', 192, 192, full(svgPath), '#ffe7b0');
render('icon-512', 512, 512, full(svgPath), '#ffe7b0');
render('icon-180', 180, 180, full(svgPath), '#ffe7b0');
render('icon-maskable-512', 512, 512, full(squarePath), '#ffe7b0');

// Launch image for iOS, which ignores the manifest and wants a fixed size.
render(
    'splash',
    1170,
    2532,
    `<img src="${svgPath}" style="position:absolute;left:50%;top:44%;width:360px;height:360px;border-radius:84px;transform:translate(-50%,-50%);box-shadow:0 12px 0 rgba(74,53,39,.1)">`,
    'linear-gradient(180deg,#fff8ea 0%,#fdefd6 100%)',
);
