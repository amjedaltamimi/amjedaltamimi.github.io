import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Print cv-source/cv.html to assets/documents/cv.pdf with a locally installed Chrome or Edge.
const source = pathToFileURL(fileURLToPath(new URL('../cv-source/cv.html', import.meta.url))).href;
const output = process.argv[2] ? resolve(process.argv[2]) : fileURLToPath(new URL('../assets/documents/cv.pdf', import.meta.url));
const browsers = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
const browser = browsers.find(path => existsSync(path));
if (!browser) throw new Error('No Chrome or Edge found; set CHROME_PATH.');
execFileSync(browser, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${output}`, source], { stdio: 'ignore' });
console.log(`CV written to ${output}`);
