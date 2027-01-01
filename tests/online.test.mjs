// How the website gets online: the headers it is given out with, the upload to Cloudflare, and who may start what at GitHub.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { headerRules } from './headers.mjs';

const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const site = () => read('.github/workflows/site.yml');
const part = (text, name) => text.split(`\n  ${name}:\n`)[1].split(/\n  \w[\w-]*:\n/)[0];

test('the header and the page have the same rule on what may load from where, and the header keeps others from framing the app', () => {
  const [all] = headerRules(read('_headers'));
  const inPage = read('index.html').match(/Content-Security-Policy" content="([^"]+)"/)[1];
  assert.equal(all.path, '/*');
  // On the website the scripts and the styles stand in the page itself, and its own rule names the hash of each, see site.test.
  const loose = inPage.replace(/(script|style)-src 'self'/g, "$& 'unsafe-inline'");
  assert.equal(all.headers['content-security-policy'], `${loose}; frame-ancestors 'none'`);
  assert.equal(all.headers['x-robots-tag'], 'noindex, nofollow');
  assert.equal(all.headers['referrer-policy'], 'no-referrer');
  // No subdomains: other names of the domain are not the business of this app.
  assert.match(all.headers['strict-transport-security'], /^max-age=\d+$/);
});

test('nobody on the way may change the page', () => {
  const start = headerRules(read('_headers')).find((r) => r.path === '/');
  assert.match(start.headers['cache-control'], /no-transform/);
});

test('the upload has one name, no address, and no second way to reach the site', () => {
  const text = read('wrangler.jsonc');
  const set = JSON.parse(text.replace(/^\s*\/\/.*$/gm, ''));
  assert.equal(set.name, 'paradise-companion');
  assert.deepEqual([set.workers_dev, set.preview_urls], [false, false]);
  assert.deepEqual(set.assets, { directory: './site', not_found_handling: 'none' });
  // The address is set at Cloudflare. A name here would replace it.
  for (const word of ['route', 'routes', 'main']) assert.equal(set[word], undefined, word);
});

test('the website goes to Cloudflare only, after the tests, from main, with the key in the last step alone', () => {
  const online = part(site(), 'online');
  assert.match(online, /needs: test\n/);
  assert.match(online, /github\.event_name != 'pull_request' && github\.ref == 'refs\/heads\/main'/);
  assert.match(online, /permissions:\n {6}contents: read\n {4}[\w#]/);
  // This environment has the key for the pictures too, and only main may use it.
  assert.match(online, /environment: github-pages\n/);
  assert.doesNotMatch(site(), /pages: write|deploy-pages|upload-pages|id-token/i);
  for (const name of ['API_TOKEN', 'ACCOUNT_ID']) assert.equal(site().split(`secrets.CLOUDFLARE_${name}`).length, 2, name);
  assert.match(online.split('\n      - ').at(-1), /secrets\.CLOUDFLARE_API_TOKEN[\s\S]+wrangler deploy/);
});

test('the website itself is never put online for a try', () => {
  assert.match(site(), /\n {2}workflow_dispatch:\n\n/);
  assert.doesNotMatch(site(), /inputs|--try/);
});

test('the test site has a project of its own at Cloudflare, and nothing of a branch says where it goes', () => {
  const settings = (name) => JSON.parse(read(name).replace(/^\s*\/\/.*$/gm, ''));
  const real = settings('wrangler.jsonc');
  assert.deepEqual(settings('deploy/test-site.jsonc'), { ...real, name: 'paradise-companion-try', assets: { ...real.assets, directory: '../version/site' } });
  const text = read('.github/workflows/test-site.yml');
  assert.match(text, /\non:\n {2}workflow_dispatch:\n {4}inputs:\n {6}branch:\n/);
  assert.doesNotMatch(text, /\n {2}(push|pull_request|pull_request_target|schedule):/);
  const online = part(text, 'online');
  assert.match(online, /if: github\.ref == 'refs\/heads\/main'\n/);
  assert.match(online, /permissions:\n {6}contents: read\n {4}[\w#]/);
  assert.match(online, /ref: \$\{\{ inputs\.branch \}\}\n {10}path: version\n/);
  // Only the version to try is taken from the branch. The tool and the settings are those of main.
  assert.equal(online.split('inputs.branch').length, 2);
  assert.doesNotMatch(online.split('\n      - ')[1], /ref:/);
  assert.match(online, /npm ci --ignore-scripts --prefix deploy\n/);
  // What somebody types must not get into a command.
  for (const [, command] of online.matchAll(/run: (\|\n(?: {10}.*\n)+|.+)/g)) assert.doesNotMatch(command, /\$\{\{/);
  // The keys for Cloudflare are given to the last step alone, and that one takes the tool and the settings of main.
  const steps = online.split('\n      - ');
  for (const name of ['API_TOKEN', 'ACCOUNT_ID']) assert.deepEqual(steps.flatMap((step, i) => (step.includes(`secrets.CLOUDFLARE_${name}`) ? [i] : [])), [steps.length - 1], name);
  assert.match(steps.at(-1), /run: deploy\/node_modules\/\.bin\/wrangler deploy --config deploy\/test-site\.jsonc\n?$/);
});

test('the upload tool is the version of the lock file, and none of its packages runs a script of its own', () => {
  const { dependencies } = JSON.parse(read('deploy/package.json'));
  assert.deepEqual(Object.keys(dependencies), ['wrangler']);
  assert.match(dependencies.wrangler, /^\d+\.\d+\.\d+$/);
  assert.equal(JSON.parse(read('deploy/package-lock.json')).packages['node_modules/wrangler'].version, dependencies.wrangler);
  assert.match(site(), /npm ci --ignore-scripts --prefix deploy/);
  assert.match(read('.gitignore'), /^\/deploy\/node_modules\/$/m);
});

test('every action of the workflows is fixed to one commit', () => {
  const folder = new URL('../.github/workflows/', import.meta.url);
  assert.ok(existsSync(folder));
  for (const name of readdirSync(folder)) {
    for (const [, action] of readFileSync(new URL(name, folder), 'utf8').matchAll(/uses: (\S+)/g)) assert.match(action, /@[0-9a-f]{40}$/, `${name}: ${action}`);
  }
});
