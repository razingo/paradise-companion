// The page on privacy: what stays in the browser, who delivers the site, and how to remove everything. Whoever changes what the app
// stores or sends changes this page too, and the date at its end.
const PRIVACY_DATE = '2026-12-28';

function privacyPage() {
  const part = (head, ...inside) => `<section class="box"><h2>${head}</h2>${inside.join('')}</section>`;
  const p = (words) => `<p>${words}</p>`;
  const out = (address, words) => p(`<a href="${address}" target="_blank" rel="noopener">${words}</a>`);
  return `${bar('Privacy')}<div class="privacy">
    <p>Paradise Companion has no accounts, no advertising and no tracking scripts, and sets no cookies of its own. What you tick, enter, queue or set is stored in your browser only. What you do on the page Simulation is not stored.</p>
    ${part('Stored in your browser',
      p('Your birthday, your devices, your favourites, the characters you have raised, your queue, the selected look, the part the welcome page opens with and whether you see all fields and planets, each with the time of the last change. An entry you have taken back remains marked as removed, with the time. In addition: the date of the last Export Save, the information needed to undo an import, a save that could not be read, and technical notes such as your position on a page.'),
      p('The app does not transmit any of this. Delete my save, at the bottom of every page, removes what you ticked, entered, queued and set. Remove my data, below, removes all of this.'),
      p('A file created with Export Save can be read by anyone who has it.'))}
    ${part('Removing your data', `<ol>
        <li>Close other tabs with the app first. Remove my data, below, then deletes everything the app has stored in this browser: your save, your settings and the technical notes.</li>
        <li>The app cannot remove the cookies of Cloudflare. Delete them in the settings of your browser.</li>
        <li>Every browser and every device has data of its own, and so does the app on the Home Screen of an iPhone or iPad. Repeat this there. On Android the installed app shares the data of the browser it came from.</li>
        <li>The app cannot reach files you created with Export Save. Delete them yourself, also copies you have sent to others.</li>
        <li>For a save at the old address, delete the data of razingo.github.io in the settings of your browser. Until 30 December 2026 you can also delete it on the page there.</li>
      </ol><div class="row">${choice('remove', 'Remove my data')}</div>`)}
    ${part('Hosting',
      p('This site is delivered by Cloudflare. For this purpose Cloudflare processes your IP address, the type of your browser and the files requested. To tell people from bots, Cloudflare can set the cookies __cf_bm and cf_clearance in your browser. The first one expires after 30 minutes without activity. Cloudflare can also add links to the page that only bots see. The operator of this site can see usage statistics, such as the number of requests from each country. For requests that the security features of Cloudflare have blocked or flagged, the operator can also see the IP address, the country, the type of browser and the page requested, for up to 31 days.'),
      out('https://www.cloudflare.com/privacypolicy/', 'Privacy policy of Cloudflare'))}
    ${part('Installing the app',
      p('When you install the app, the browser can use a service of its maker. Chrome on Android sends Google the address of the app, its name and icons, and the versions of Chrome and Android. Google builds the app that is installed on your device from them.'))}
    ${part('The old address',
      p('The app was previously at razingo.github.io, which is delivered by GitHub. GitHub records the IP addresses of visitors there for security reasons. A save stored under the old address stays in your browser until you delete the data of that site in the settings of your browser, or until you open the old address after 30 December 2026, which deletes it. Until then you can export it or delete it on the page there.'),
      out('https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages', 'GitHub on the data collected by GitHub Pages'))}
    ${part('External links', p('The app links to other sites, such as the Tamagotchi Wiki, GitHub and Buy Me a Coffee. They receive data only when you open them. The app does not tell them which page you came from.'))}
    ${part('Contact', p('Questions about privacy: <a href="mailto:contact@mk-compute.com">contact@mk-compute.com</a>'))}
    <p class="hint">Last updated: ${dayOf(PRIVACY_DATE)}</p></div>`;
}
