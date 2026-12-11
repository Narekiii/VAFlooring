// Notify Bing, Yandex and other IndexNow engines that pages changed (Bing results also feed
// Copilot and ChatGPT search). Run after a deploy:  node scripts/indexnow.mjs [path-filter]
// Example: node scripts/indexnow.mjs /products/brands/shaw-floors
const KEY = "f231e997156c31e9ae42dff4e19b727b"; // also served at https://www.vaflooring.la/f231e997156c31e9ae42dff4e19b727b.txt
const HOST = "www.vaflooring.la";
const filter = process.argv[2] ?? "";

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.includes(filter));
for (let i = 0; i < urls.length; i += 10000) {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(i, i + 10000) }),
  });
  console.log(`Submitted ${Math.min(urls.length - i, 10000)} URLs: HTTP ${res.status}`);
}
