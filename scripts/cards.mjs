// Generates the profile README's cards and tagline as SVGs in assets/.
// Edit the data below, then run: node scripts/cards.mjs
import fs from 'fs';
const OUT = new URL('../assets/', import.meta.url);

const THEMES = {
  light: { bg: '#FFFFFF', border: '#E4DED3', title: '#13232B', kick: '#5B6770', body: '#3B4750', foot: '#7A858D', wash: 0.07 },
  dark:  { bg: '#10181D', border: '#26333A', title: '#F5F1EA', kick: '#9AA8B1', body: '#C9D2D8', foot: '#8B99A2', wash: 0.12 },
};
const FONT = `ui-sans-serif, system-ui, -apple-system, 'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif`;

const ICONS = {
  sun: `<circle cx="0" cy="0" r="8" fill="currentColor"/><g stroke="currentColor" stroke-width="2.4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>`<line x1="0" y1="-13" x2="0" y2="-16.5" transform="rotate(${a})"/>`).join('')}</g>`,
  house: `<path d="M-14 -1 L0 -13 L14 -1" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 -3 V12 H10 V-3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><rect x="-3.5" y="4" width="7" height="8" rx="1" fill="currentColor"/>`,
  nine: `<text x="0" y="8.5" text-anchor="middle" font-size="25" font-weight="800" fill="currentColor" font-family="${FONT}">9</text>`,
  globe: `<circle r="13" fill="none" stroke="currentColor" stroke-width="2.4"/><ellipse rx="5.5" ry="13" fill="none" stroke="currentColor" stroke-width="2.2"/><line x1="-13" y1="0" x2="13" y2="0" stroke="currentColor" stroke-width="2.2"/>`,
  hub: `<rect x="-13" y="-13" width="11" height="11" rx="3" fill="currentColor"/><rect x="2" y="-13" width="11" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="-13" y="2" width="11" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="2" y="2" width="11" height="11" rx="3" fill="currentColor"/>`,
  tv: `<rect x="-15" y="-11" width="30" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="-6" y1="13" x2="6" y2="13" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M-3 -5 L5 -1.5 L-3 2 Z" fill="currentColor"/>`,
  play: `<circle r="14" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M-4 -7 L8 0 L-4 7 Z" fill="currentColor"/>`,
  mail: `<rect x="-15" y="-10" width="30" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M-14 -8 L0 3 L14 -8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>`,
  cv: `<rect x="-11" y="-14" width="22" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="0" cy="-5" r="3.6" fill="currentColor"/><line x1="-6" y1="4" x2="6" y2="4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><line x1="-6" y1="9" x2="3" y2="9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  web: `<rect x="-15" y="-12" width="30" height="24" rx="3.5" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="-15" y1="-5" x2="15" y2="-5" stroke="currentColor" stroke-width="2.2"/><circle cx="-10.5" cy="-8.5" r="1.4" fill="currentColor"/><circle cx="-6" cy="-8.5" r="1.4" fill="currentColor"/>`,
};

const CARDS = [
  // ventures
  { id: 'v-sunny', icon: 'sun', accent: '#EA580C', title: 'Sunny Orange Stays', kicker: 'Vacation rental management · Florida',
    body: 'Beach rentals across Pinellas County. I direct operations and technology: the website, our Sunny Central ops platform, revenue and guest experience.', foot: 'sunnyorangestays.com' },
  { id: 'v-belloise', icon: 'house', accent: '#2F6FB5', title: 'Belloise Realty', kicker: 'Real estate brokerage · Pinellas County',
    body: "My family's firm. I'm a Broker Associate and REALTOR®, and I built the site that turns public records into pages for buyers and sellers.", foot: 'belloiserealty.com' },
  { id: 'v-nine', icon: 'nine', accent: '#5B8FD4', title: 'Number Nine Hotel', kicker: '12-room smart hotel · Waterford, Ireland',
    body: 'No front desk. I run the social and the tech: the website, the staff hub, the smart locks and the in-room TVs.', foot: 'numbernine.ie' },
  { id: 'v-citizens', icon: 'globe', accent: '#2E8B6A', title: 'Now Citizens', kicker: 'Citizenship by descent',
    body: 'Genealogists helping families claim Italian and Irish citizenship, with research, document gathering and guidance.', foot: 'nowcitizens.com' },
  // built
  { id: 'b-central', icon: 'hub', accent: '#5B8FD4', title: 'Nine Central', kicker: 'Hotel operations hub · Web & iPhone',
    body: 'Reservations, guest messages, the hotel phone line and every smart lock in one place. Calls ring on the lock screen.', foot: 'PHP · WordPress · Swift' },
  { id: 'b-tv', icon: 'tv', accent: '#8B6FD6', title: 'In-room TV channel', kicker: 'Roku & Google TV',
    body: "Welcomes each guest on the TV in their room with their stay, the Wi-Fi, the weather and what's on in town.", foot: 'BrightScript · Roku' },
  { id: 'b-mary', icon: 'play', accent: '#D9467A', title: 'Going Mary', kicker: 'Media app · seven kinds of screen',
    body: 'Built for Stremio, Jellyfin and WebDAV servers, on Apple TV, iPhone, iPad, Mac, Android TV, Roku and Samsung TV.', foot: 'Swift · SwiftUI' },
  { id: 'b-later', icon: 'mail', accent: '#C98A12', title: 'Later Mail', kicker: 'Thunderbird add-on',
    body: 'Pick a time and the email goes out then. Started as a fork of the open-source Send Later add-on.', foot: 'JavaScript · Thunderbird' },
  { id: 'b-cv', icon: 'cv', accent: '#4F7FBF', title: 'tory.expert', kicker: 'My living CV',
    body: 'Ventures, experience, credentials and the work behind them, kept up to date. Fast, private and readable by AI assistants.', foot: 'tory.expert' },
  { id: 'b-web', icon: 'web', accent: '#2E8B6A', title: 'The websites', kicker: 'Astro on Cloudflare',
    body: 'Fast sites people book, buy and browse on: Sunny Orange Stays, Belloise Realty, Now Citizens, Sallive and more.', foot: 'Astro · TypeScript · Workers' },
];

const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// Rough width model for system sans at 15px: wrap to fit the text column.
function wrap(text, maxChars) {
  const lines = []; let cur = '';
  for (const w of text.split(' ')) {
    if ((cur + ' ' + w).trim().length > maxChars) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

function card(c, t) {
  const T = THEMES[t], W = 520, H = 224;
  const lines = wrap(c.body, 52);
  if (lines.length > 3) throw new Error(`${c.id}: body too long (${lines.length} lines)`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.title)}: ${esc(c.kicker)}">
  <title>${esc(c.title)}</title>
  <defs>
    <linearGradient id="wash" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.accent}" stop-opacity="${T.wash}"/><stop offset="0.55" stop-color="${c.accent}" stop-opacity="0"/></linearGradient>
    <clipPath id="clip"><rect x="1" y="1" width="${W-2}" height="${H-2}" rx="18"/></clipPath>
  </defs>
  <g clip-path="url(#clip)">
    <rect width="${W}" height="${H}" fill="${T.bg}"/>
    <rect width="${W}" height="${H}" fill="url(#wash)"/>
    <circle cx="${W-30}" cy="-10" r="120" fill="${c.accent}" opacity="${T.wash*0.9}"/>
    <rect x="0" y="0" width="${W}" height="4" fill="${c.accent}"/>
  </g>
  <rect x="1" y="1" width="${W-2}" height="${H-2}" rx="18" fill="none" stroke="${T.border}" stroke-width="1.5"/>
  <g transform="translate(58 62)" color="${c.accent}">
    <rect x="-28" y="-28" width="56" height="56" rx="16" fill="${c.accent}" opacity="0.14"/>
    ${ICONS[c.icon]}
  </g>
  <g font-family="${FONT}">
    <text x="104" y="56" font-size="23" font-weight="700" fill="${T.title}">${esc(c.title)}</text>
    <text x="104" y="80" font-size="13.5" font-weight="600" letter-spacing="0.3" fill="${c.accent}">${esc(c.kicker)}</text>
    ${lines.map((l,i)=>`<text x="30" y="${126+i*23}" font-size="15.5" fill="${T.body}">${esc(l)}</text>`).join('\n    ')}
    <line x1="30" y1="${H-38}" x2="${W-30}" y2="${H-38}" stroke="${T.border}" stroke-width="1"/>
    <text x="30" y="${H-15}" font-size="13" font-weight="600" letter-spacing="0.4" fill="${T.foot}">${esc(c.foot)}</text>
    <text x="${W-30}" y="${H-15}" text-anchor="end" font-size="15" font-weight="700" fill="${c.accent}">→</text>
  </g>
</svg>
`;
}

// Animated tagline: three lines that fade in and out in turn (motion off when reduced motion is set).
function tagline() {
  const L = ['Hospitality and real estate, run on code', 'Sunny Orange Stays · Belloise Realty · Number Nine · Now Citizens', 'Building tools I can host myself'];
  const n = L.length, dur = n * 4;
  const kf = L.map((_, i) => {
    const a = (i / n) * 100, b = ((i + 1) / n) * 100;
    return `@keyframes l${i}{0%{opacity:0;transform:translateY(8px)}${(a).toFixed(2)}%{opacity:0;transform:translateY(8px)}${(a+4).toFixed(2)}%{opacity:1;transform:none}${(b-4).toFixed(2)}%{opacity:1;transform:none}${(b).toFixed(2)}%{opacity:0;transform:translateY(-8px)}100%{opacity:0;transform:translateY(-8px)}}`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="48" viewBox="0 0 900 48" role="img" aria-label="${esc(L.join('. '))}">
  <style>
    text{font-family:${FONT};font-size:23px;font-weight:650;fill:#4F7FBF;opacity:0}
    ${kf}
    ${L.map((_,i)=>`.l${i}{animation:l${i} ${dur}s ease-in-out infinite}`).join('')}
    @media (prefers-reduced-motion: reduce){text{animation:none!important;opacity:0}.l0{opacity:1}}
  </style>
  ${L.map((l,i)=>`<text class="l${i}" x="450" y="32" text-anchor="middle">${esc(l)}</text>`).join('\n  ')}
</svg>
`;
}


// Tech panel: logo tiles in three groups. Logos from scripts/icons.json (simple-icons, CC0).
const LOGOS = JSON.parse(fs.readFileSync(new URL('./icons.json', import.meta.url)));
const LOGO_DARK = { nextdotjs: '#FFFFFF', debian: '#F0627A', wordpress: '#5DB0DD', php: '#A9ACE6', typescript: '#5A9BE6',
  roku: '#A574DE', css: '#A57EE0', mysql: '#74A9D6', python: '#6FA8DC', kotlin: '#9D7FFF' };
const LOGO_LIGHT = { nextdotjs: '#111111' };
// Each inner array is one row of panels.
const TECH = [
  [{ name: 'Languages', items: ['typescript', 'javascript', 'swift', 'kotlin', 'php', 'python', 'roku', 'mysql', 'html5', 'css', 'gnubash'] }],
  [{ name: 'Frameworks & runtimes', items: ['astro', 'nextdotjs', 'wordpress', 'nodedotjs', 'capacitor'] },
   { name: 'Hosting & ops', items: ['cloudflare', 'debian', 'docker', 'nginx', 'githubactions'] }],
];
function tech(t) {
  const T = THEMES[t], TW = 84, TH = 92, G = 10, PAD = 18, GAP = 16, TOP = 44;
  const PH = TOP + TH + PAD;
  const panelW = g => PAD * 2 + g.items.length * TW + (g.items.length - 1) * G;
  const rowW = r => r.reduce((a, g) => a + panelW(g), 0) + (r.length - 1) * GAP;
  const W = Math.max(...TECH.map(rowW));
  let out = '';
  TECH.forEach((row, ri) => {
    // Stretch the row's panels to the full width, sharing the spare space evenly.
    const spare = (W - rowW(row)) / row.length;
    let x = 0; const y = ri * (PH + GAP);
    for (const g of row) {
      const w = panelW(g) + spare;
      // Spread the tiles across the panel; the heading lines up with the first tile.
      const n = g.items.length, gap = n > 1 ? (w - PAD * 2 - n * TW) / (n - 1) : 0;
      const tiles = g.items.map((k, i) => {
        const L = LOGOS[k], col = (t === 'dark' ? LOGO_DARK : LOGO_LIGHT)[k] || L.hex;
        const tint = L.hex === '#000000' ? col : L.hex;
        const tx = PAD + i * (TW + gap);
        return `<g transform="translate(${tx} ${TOP})">
        <rect width="${TW}" height="${TH}" rx="14" fill="${tint}" fill-opacity="${t === 'dark' ? 0.1 : 0.07}" stroke="${tint}" stroke-opacity="${t === 'dark' ? 0.35 : 0.25}"/>
        <g transform="translate(${TW/2 - 17} 16) scale(${34/24})"><path d="${L.d}" fill="${col}"/></g>
        <text x="${TW/2}" y="${TH - 14}" text-anchor="middle" font-size="${L.title.length > 10 ? 11.5 : 12.5}" font-weight="600" fill="${T.body}">${esc(L.title)}</text>
      </g>`;
      }).join('');
      out += `<g transform="translate(${x} ${y})">
      <rect x="1" y="1" width="${w - 2}" height="${PH - 2}" rx="18" fill="${T.bg}" stroke="${T.border}" stroke-width="1.5"/>
      <text x="${PAD}" y="28" font-size="12" font-weight="700" letter-spacing="1.6" fill="${T.kick}">${esc(g.name.toUpperCase())}</text>
      ${tiles}
    </g>`;
      x += w + GAP;
    }
  });
  const H = TECH.length * (PH + GAP) - GAP;
  const all = TECH.flat();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc('Tech I work with: ' + all.map(g => g.name + ': ' + g.items.map(k => LOGOS[k].title).join(', ')).join('; '))}">
  <g font-family="${FONT}">${out}</g>
</svg>
`;
}

// Connect buttons.
const BUTTONS = [
  { id: 'site', label: 'tory.expert', sub: 'My living CV', accent: '#4F7FBF',
    icon: `<circle r="10" fill="none" stroke="#fff" stroke-width="2"/><ellipse rx="4.2" ry="10" fill="none" stroke="#fff" stroke-width="1.8"/><line x1="-10" x2="10" stroke="#fff" stroke-width="1.8"/>` },
  { id: 'linkedin', label: 'LinkedIn', sub: 'in/torybelloise', accent: '#0A66C2',
    icon: `<rect x="-11" y="-11" width="22" height="22" rx="4" fill="#fff"/><text x="0" y="6" text-anchor="middle" font-size="15" font-weight="800" fill="#0A66C2" font-family="${FONT}">in</text>` },
];
function button(b, t) {
  const T = THEMES[t], W = 280, H = 68;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(b.label)}">
  <rect x="1" y="1" width="${W-2}" height="${H-2}" rx="16" fill="${T.bg}" stroke="${T.border}" stroke-width="1.5"/>
  <g transform="translate(36 34)"><circle r="20" fill="${b.accent}"/>${b.icon}</g>
  <g font-family="${FONT}">
    <text x="70" y="30" font-size="18" font-weight="700" fill="${T.title}">${esc(b.label)}</text>
    <text x="70" y="50" font-size="13" font-weight="500" fill="${T.kick}">${esc(b.sub)}</text>
    <text x="${W-24}" y="40" text-anchor="end" font-size="20" font-weight="700" fill="${b.accent}">↗</text>
  </g>
</svg>
`;
}
for (const t of Object.keys(THEMES)) {
  fs.writeFileSync(new URL(`tech-v2-${t}.svg`, OUT), tech(t));
  for (const b of BUTTONS) fs.writeFileSync(new URL(`btn-${b.id}-${t}.svg`, OUT), button(b, t));
}

for (const c of CARDS) for (const t of Object.keys(THEMES)) fs.writeFileSync(new URL(`card-${c.id}-${t}.svg`, OUT), card(c, t));
fs.writeFileSync(new URL('tagline.svg', OUT), tagline());
console.log(`wrote ${CARDS.length * 2} cards + tagline`);
