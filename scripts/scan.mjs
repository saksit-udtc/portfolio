// สแกนหาโปรเจกต์ใหม่จาก GitHub, Vercel, Netlify และ subdomain ของ udontech.ac.th
// รันใน GitHub Actions แล้วเขียนผลลง discovered.json (ไม่มี token อยู่ในไฟล์ผลลัพธ์)
import fs from 'node:fs';
import vm from 'node:vm';

const cfg = {
  github: 'saksit-udtc',
  vercelTeam: 'saksit-1177s-projects',
  netlifyTeam: 'saksit-udtc',
  domain: 'udontech.ac.th',
  subdomains: ['homecoming', 'qa-ems', 'admission', 'neaft69', 'finance', 'eslip', 'slip', 'time', 'short', 'go', 'qr', 'quiz', 'wifi', 'map', 'budget', 'log', 'mikrotik', 'alumni', 'classroom', 'lab', 'app', 'portal'],
  ...(fs.existsSync('scan.config.json') ? JSON.parse(fs.readFileSync('scan.config.json', 'utf8')) : {})
};
const env = process.env;

// ---- อ่านข้อมูลเดิมใน data.js ----
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync('data.js', 'utf8'), ctx);
const items = ctx.window.PORTFOLIO.items;
const knownUrls = new Set(), knownNames = new Set();
const norm = u => String(u || '').toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');
for (const it of items) {
  knownNames.add(String(it.id).toLowerCase());
  for (const l of it.links || []) {
    knownUrls.add(norm(l.url));
    const m = /github\.com\/[^/]+\/([^/?#]+)/i.exec(l.url || ''); if (m) knownNames.add(m[1].toLowerCase());
  }
}
const ignore = new Set((fs.existsSync('scan.ignore.json') ? JSON.parse(fs.readFileSync('scan.ignore.json', 'utf8')) : []).map(norm));

const TH = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const thDate = t => { const d = new Date(t); return isNaN(d) ? '' : `${TH[d.getMonth()]} ${d.getFullYear() + 543}`; };

async function json(url, headers = {}) {
  const r = await fetch(url, { headers }); if (!r.ok) throw new Error(`${url} -> ${r.status}`); return r.json();
}
async function pageInfo(url) {
  try {
    const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'portfolio-scan' } });
    if (!r.ok) return null;
    const html = (await r.text()).slice(0, 200000);
    const title = (/<title[^>]*>([^<]*)<\/title>/i.exec(html) || [])[1]?.trim() || '';
    const desc = (/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)/i.exec(html) || [])[1]?.trim() || '';
    if (/site not found|404|not_found|test page for the http server/i.test(title)) return null;
    return { title, desc };
  } catch { return null; }
}

const found = [], log = [];
const add = c => {
  const urls = c.links.map(l => norm(l.url));
  if (urls.some(u => knownUrls.has(u) || ignore.has(u))) return;
  if (c.repo && (knownNames.has(c.repo.toLowerCase()) || ignore.has(c.repo.toLowerCase()))) return;
  if (found.some(f => f.links.some(l => urls.includes(norm(l.url))))) return;
  found.push(c);
};

// GitHub (repo สาธารณะ + private ถ้ามี GH_SCAN_TOKEN)
try {
  const h = env.GH_SCAN_TOKEN ? { authorization: `Bearer ${env.GH_SCAN_TOKEN}` } : {};
  const url = env.GH_SCAN_TOKEN ? 'https://api.github.com/user/repos?per_page=100&affiliation=owner' : `https://api.github.com/users/${cfg.github}/repos?per_page=100`;
  const repos = await json(url, h);
  for (const r of repos) if (!r.fork && r.name !== 'portfolio') add({
    source: 'GitHub', repo: r.name, title: r.name, summary: r.description || '', stack: r.language ? [r.language] : [],
    date: thDate(r.created_at), private: r.private,
    links: [...(r.homepage ? [{ label: 'เว็บ', url: r.homepage }] : []), ...(r.private ? [] : [{ label: 'GitHub', url: r.html_url }])]
  });
  log.push(`GitHub: ${repos.length} repo`);
} catch (e) { log.push('GitHub: ' + e.message); }

// Vercel
if (env.VERCEL_TOKEN) try {
  const h = { authorization: `Bearer ${env.VERCEL_TOKEN}` };
  const { projects } = await json(`https://api.vercel.com/v9/projects?limit=100&slug=${cfg.vercelTeam}`, h);
  for (const p of projects) {
    const { domains = [] } = await json(`https://api.vercel.com/v9/projects/${p.id}/domains?slug=${cfg.vercelTeam}&production=true`, h).catch(() => ({}));
    const host = (domains.find(d => !d.name.endsWith('.vercel.app')) || domains[0])?.name;
    if (!host) continue;
    const info = await pageInfo('https://' + host); if (!info) continue;
    add({ source: 'Vercel', title: info.title || p.name, summary: info.desc, stack: ['Vercel'], date: thDate(p.createdAt), links: [{ label: 'เว็บ', url: 'https://' + host }] });
  }
  log.push(`Vercel: ${projects.length} โปรเจกต์`);
} catch (e) { log.push('Vercel: ' + e.message); } else log.push('Vercel: ไม่มี VERCEL_TOKEN ข้าม');

// Netlify
if (env.NETLIFY_TOKEN) try {
  const sites = await json(`https://api.netlify.com/api/v1/${cfg.netlifyTeam}/sites?per_page=100`, { authorization: `Bearer ${env.NETLIFY_TOKEN}` });
  for (const s of sites) {
    const url = s.ssl_url || s.url; const info = await pageInfo(url); if (!info) continue;
    add({ source: 'Netlify', title: info.title || s.name, summary: info.desc, stack: ['Netlify'], date: thDate(s.created_at), links: [{ label: 'เว็บ', url }] });
  }
  log.push(`Netlify: ${sites.length} เว็บ`);
} catch (e) { log.push('Netlify: ' + e.message); } else log.push('Netlify: ไม่มี NETLIFY_TOKEN ข้าม');

// subdomain ของวิทยาลัย
let alive = 0;
for (const sub of cfg.subdomains) {
  const url = `https://${sub}.${cfg.domain}`; const info = await pageInfo(url); if (!info) continue; alive++;
  add({ source: cfg.domain, title: info.title || sub, summary: info.desc, stack: [], date: '', links: [{ label: 'เว็บ', url }] });
}
log.push(`${cfg.domain}: เปิดได้ ${alive}/${cfg.subdomains.length} subdomain`);

fs.writeFileSync('discovered.json', JSON.stringify({ scannedAt: new Date().toISOString(), log, items: found }, null, 2) + '\n');
console.log(log.join('\n')); console.log(`พบใหม่ ${found.length} รายการ`);
