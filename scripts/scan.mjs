// สแกนหาโปรเจกต์ใหม่จาก GitHub, Vercel, Netlify, Cloudflare และ subdomain ของ udontech.ac.th
// รันใน GitHub Actions: รายการใหม่ที่เป็นสาธารณะจะถูกเพิ่มลง data.js เลย ที่เหลือ (repo ส่วนตัว) อยู่ใน discovered.json
// (ไม่มี token อยู่ในไฟล์ผลลัพธ์)
import fs from 'node:fs';
import vm from 'node:vm';

const cfg = {
  github: 'saksit-udtc',
  vercelTeam: 'saksit-1177s-projects',
  netlifyTeam: 'saksit-udtc',
  cloudflareSelf: 'saksit-portfolio',   // ตัวเว็บนี้เอง ไม่ต้องเพิ่ม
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

// Cloudflare (Pages + Workers)
// log ของ repo นี้เป็นสาธารณะ จึงบันทึกแค่จำนวน ไม่บันทึกชื่อโปรเจกต์ที่ไม่ได้ขึ้นเว็บ
if (env.CLOUDFLARE_API_TOKEN && env.CLOUDFLARE_ACCOUNT_ID) {
  const api = `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_ACCOUNT_ID}`;
  const cf = async path => {
    const r = await fetch(api + path, { headers: { authorization: `Bearer ${env.CLOUDFLARE_API_TOKEN}` } });
    if (!r.ok) throw new Error(r.status === 403 || r.status === 401 ? `token ไม่มีสิทธิ์อ่าน (${r.status})` : `HTTP ${r.status}`);
    return r.json();
  };
  // หน้าที่ล็อกด้วย Cloudflare Access จะเด้งไปหน้า login ถือว่าไม่ใช่เว็บสาธารณะ
  const cfPage = async url => { const i = await pageInfo(url); return i && !/cloudflare access/i.test(i.title) ? i : null; };

  try {
    const projects = [];
    for (let page = 1, pages = 1; page <= pages; page++) {
      const d = await cf(`/pages/projects?page=${page}`);
      projects.push(...d.result); pages = d.result_info?.total_pages || 1;
    }
    for (const p of projects) {
      if (p.name === cfg.cloudflareSelf) continue;
      const hosts = p.domains?.length ? p.domains : [p.subdomain];
      if (hosts.some(h => knownUrls.has(norm(h)))) continue;
      const host = hosts.find(h => !h.endsWith('.pages.dev')) || hosts[0];
      const info = await cfPage('https://' + host); if (!info) continue;
      add({ source: 'Cloudflare', title: info.title || p.name, summary: info.desc, stack: ['Cloudflare Pages'], date: thDate(p.created_on), links: [{ label: 'เว็บ', url: 'https://' + host }] });
    }
    log.push(`Cloudflare Pages: ${projects.length} โปรเจกต์`);
  } catch (e) { log.push('Cloudflare Pages: ' + e.message); }

  try {
    const scripts = (await cf('/workers/scripts')).result;
    let open = 0;   // จำนวน Worker ที่หา URL สาธารณะเจอ
    if (scripts.length) {
      const domains = (await cf('/workers/domains')).result;
      const account = (await cf('/workers/subdomain').catch(() => null))?.result?.subdomain;
      for (const w of scripts) {
        const hosts = domains.filter(d => d.service === w.id).map(d => d.hostname);
        if (account && (await cf(`/workers/scripts/${encodeURIComponent(w.id)}/subdomain`).catch(() => null))?.result?.enabled) hosts.push(`${w.id}.${account}.workers.dev`);
        if (hosts.length) open++;
        if (!hosts.length || hosts.some(h => knownUrls.has(norm(h)))) continue;
        const info = await cfPage('https://' + hosts[0]);
        if (!info?.title) continue;   // ไม่มี <title> = เป็น API ไม่ใช่หน้าเว็บ
        add({ source: 'Cloudflare', title: info.title, summary: info.desc, stack: ['Cloudflare Workers'], date: thDate(w.created_on), links: [{ label: 'เว็บ', url: 'https://' + hosts[0] }] });
      }
    }
    // token ที่ไม่มีสิทธิ์ Workers ได้รายการว่างกลับมาแทน error จึงห้ามสรุปว่าไม่มี Worker
    log.push(`Cloudflare Workers: ${scripts.length} ตัว` + (scripts.length ? ` (มี URL สาธารณะ ${open})` : ' (ถ้ามี Worker อยู่จริง แปลว่า token ยังไม่มีสิทธิ์ Workers Scripts: Read)'));
  } catch (e) { log.push('Cloudflare Workers: ' + e.message); }
} else log.push('Cloudflare: ไม่มี CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID ข้าม');

// subdomain ของวิทยาลัย
let alive = 0;
for (const sub of cfg.subdomains) {
  const url = `https://${sub}.${cfg.domain}`; const info = await pageInfo(url); if (!info) continue; alive++;
  add({ source: cfg.domain, title: info.title || sub, summary: info.desc, stack: [], date: '', links: [{ label: 'เว็บ', url }] });
}
log.push(`${cfg.domain}: เปิดได้ ${alive}/${cfg.subdomains.length} subdomain`);

// ---- เพิ่มรายการใหม่ลง data.js อัตโนมัติ ----
// repo ส่วนตัวไม่เพิ่มเอง (เว็บเป็นสาธารณะ) ให้เลือกเพิ่มเองจากปุ่มในหน้าเว็บ
// URL ที่เคยเพิ่มอัตโนมัติจะจดไว้ใน scan.seen.json ถ้าลบออกจาก data.js ทีหลัง จะไม่ถูกเพิ่มกลับมาอีก
const seenFile = 'scan.seen.json';
const seen = new Set(fs.existsSync(seenFile) ? JSON.parse(fs.readFileSync(seenFile, 'utf8')) : []);
const slug = c => (c.repo || c.title).toLowerCase().replace(/[^a-z0-9ก-๙]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'item';
const ids = new Set(items.map(i => String(i.id)));
const auto = [], pending = [];
for (const c of found) {
  const keys = [...c.links.map(l => norm(l.url)), ...(c.repo ? ['repo:' + c.repo.toLowerCase()] : [])];
  if (c.private || !c.links.length) { pending.push(c); continue; }
  if (keys.some(k => seen.has(k))) continue;
  let id = slug(c); for (let n = 2; ids.has(id); n++) id = `${slug(c)}-${n}`; ids.add(id);
  auto.push({ id, type: 'project', title: c.title, summary: c.summary || '', description: '', status: 'ใช้งานจริง',
    stack: c.stack || [], tags: [c.source], links: c.links, date: c.date || '', featured: false });
  keys.forEach(k => seen.add(k));
}
if (auto.length) {
  const src = fs.readFileSync('data.js', 'utf8');
  const start = src.indexOf('window.PORTFOLIO'), eq = src.indexOf('=', start) + 1;
  const data = ctx.window.PORTFOLIO; data.items = [...auto, ...data.items];
  fs.writeFileSync('data.js', src.slice(0, eq) + ' ' + JSON.stringify(data, null, 2) + ';\n');
  fs.writeFileSync(seenFile, JSON.stringify([...seen].sort(), null, 2) + '\n');
  log.push(`เพิ่มลงเว็บอัตโนมัติ ${auto.length} รายการ: ${auto.map(a => a.title).join(', ')}`);
}

fs.writeFileSync('discovered.json', JSON.stringify({ scannedAt: new Date().toISOString(), log, items: pending }, null, 2) + '\n');
console.log(log.join('\n')); console.log(`พบใหม่ ${found.length} รายการ, เพิ่มอัตโนมัติ ${auto.length}`);
