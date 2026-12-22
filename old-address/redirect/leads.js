// The page at the old address from 31 December 2026 on. It deletes what the app has left in this browser and leads to the new address.
const NEW = 'https://paradise-companion.mk-compute.com/';
const secureAddress = (address) => (/^http:\/\/[^/]+\.github\.io\//.test(address) ? address.replace('http:', 'https:') : '');
const leaving = secureAddress(location.href);

// Nobody waits long for a browser that does not answer.
const deleted = () => new Promise((done) => {
  setTimeout(done, 2000);
  const request = indexedDB.deleteDatabase('paradise-companion');
  request.onsuccess = done;
  request.onerror = done;
});
async function lead() {
  try {
    for (const name of Object.keys(localStorage)) if (name.startsWith('paradise-')) localStorage.removeItem(name);
  } catch { /* no storage */ }
  try { await deleted(); } catch { /* no storage */ }
  location.replace(NEW + location.hash);
}
if (leaving) location.replace(leaving);
else lead();
