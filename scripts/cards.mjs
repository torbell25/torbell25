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
  { id: 'b-cv', icon: 'cv', accent: '#EA580C', title: 'tory.expert', kicker: 'My living CV',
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
  const L = ['Director of Operations & Technology', 'Hospitality and real estate, run on code', 'Building tools I can host myself'];
  const n = L.length, dur = n * 4;
  const kf = L.map((_, i) => {
    const a = (i / n) * 100, b = ((i + 1) / n) * 100;
    return `@keyframes l${i}{0%{opacity:0;transform:translateY(8px)}${(a).toFixed(2)}%{opacity:0;transform:translateY(8px)}${(a+4).toFixed(2)}%{opacity:1;transform:none}${(b-4).toFixed(2)}%{opacity:1;transform:none}${(b).toFixed(2)}%{opacity:0;transform:translateY(-8px)}100%{opacity:0;transform:translateY(-8px)}}`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="48" viewBox="0 0 900 48" role="img" aria-label="${esc(L.join('. '))}">
  <style>
    text{font-family:${FONT};font-size:23px;font-weight:650;fill:#EA580C;opacity:0}
    ${kf}
    ${L.map((_,i)=>`.l${i}{animation:l${i} ${dur}s ease-in-out infinite}`).join('')}
    @media (prefers-reduced-motion: reduce){text{animation:none!important;opacity:0}.l0{opacity:1}}
  </style>
  ${L.map((l,i)=>`<text class="l${i}" x="450" y="32" text-anchor="middle">${esc(l)}</text>`).join('\n  ')}
</svg>
`;
}


// Banner: sunset over the water, with drifting waves, a breathing sun, a shimmering
// reflection and twinkling stars. All motion stops under prefers-reduced-motion.
function wavePath(P, A, y, extra, bottom = 400) {
  let d = `M0 ${y}`;
  for (let x = 0; x < 1280 + P; x += P) {
    d += ` C ${x + P*0.25} ${y - A}, ${x + P*0.25} ${y - A}, ${x + P*0.5} ${y}`;
    d += ` C ${x + P*0.75} ${y + A}, ${x + P*0.75} ${y + A}, ${x + P} ${y}`;
  }
  return extra ? d : d + ` L ${1280 + 2*P} ${bottom} L 0 ${bottom} Z`;
}
function palm(x, y, s, flip = 1) {
  const fr = [[-62,-6],[-48,-30],[-18,-42],[16,-40],[46,-24],[60,4],[34,-4],[-34,2]];
  const fronds = fr.map(([dx,dy]) => `<path d="M0 0 Q ${dx*0.45} ${dy-16}, ${dx} ${dy} Q ${dx*0.5} ${dy-6}, 0 0 Z"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s*flip} ${s})" fill="#04181B">
    <path d="M-3 170 C 4 120, 2 60, 10 0 L 16 2 C 10 60, 14 120, 7 170 Z"/>
    <g transform="translate(13 0)">${fronds}<circle r="5" cx="2" cy="4"/></g>
  </g>`;
}
function banner() {
  const W = 1280, H = 400, SX = 1010, SY = 150, HZ = 262;
  const stars = [[640,52,1.6],[702,96,1.1],[566,128,1.2],[820,40,1.4],[760,148,1],[880,108,1.2],[600,74,1],[540,40,1.3],[910,58,1]];
  const glints = Array.from({length: 11}, (_, i) => {
    const y = HZ + 10 + i * 11, w = 120 - i * 7 + (i % 2 ? 18 : 0);
    return `<rect class="gl g${i % 4}" x="${SX - w/2}" y="${y}" width="${w}" height="2.2" rx="1.1" fill="#FEF3C7" opacity="${(0.9 - i*0.05).toFixed(2)}"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">
  <title id="t">Tory Belloise</title>
  <desc id="d">Operations and technology for hospitality and real estate, from Clearwater Beach, Florida to Waterford, Ireland.</desc>
  <style>
    .drift1{animation:dr1 22s linear infinite}.drift2{animation:dr2 16s linear infinite}.drift3{animation:dr3 11s linear infinite}
    @keyframes dr1{to{transform:translateX(-640px)}}@keyframes dr2{to{transform:translateX(-480px)}}@keyframes dr3{to{transform:translateX(-400px)}}
    .halo{animation:breathe 7s ease-in-out infinite;transform-origin:${SX}px ${SY}px}
    @keyframes breathe{0%,100%{opacity:.85;transform:scale(1)}50%{opacity:1;transform:scale(1.06)}}
    .ring{animation:ring 7s ease-out infinite;transform-origin:${SX}px ${SY}px;opacity:0}
    .ring2{animation-delay:3.5s}
    @keyframes ring{0%{opacity:.35;transform:scale(1)}100%{opacity:0;transform:scale(2.3)}}
    .gl{animation:glint 3.2s ease-in-out infinite}.g1{animation-delay:-.8s}.g2{animation-delay:-1.6s}.g3{animation-delay:-2.4s}
    @keyframes glint{0%,100%{opacity:.15}50%{opacity:.8}}
    .st{animation:tw 4s ease-in-out infinite}.st:nth-child(2n){animation-delay:-1.3s}.st:nth-child(3n){animation-delay:-2.6s}
    @keyframes tw{0%,100%{opacity:.25}50%{opacity:1}}
    .birds{animation:fly 40s linear infinite}
    @keyframes fly{from{transform:translate(-120px,0)}to{transform:translate(1400px,-40px)}}
    @media (prefers-reduced-motion: reduce){*{animation:none!important}.ring{opacity:0}}
  </style>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0" stop-color="#03181B"/><stop offset=".3" stop-color="#0A3D42"/><stop offset=".55" stop-color="#7C2D12"/>
      <stop offset=".78" stop-color="#EA580C"/><stop offset="1" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="skyV" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#03181B" stop-opacity=".55"/><stop offset=".55" stop-color="#03181B" stop-opacity="0"/>
      <stop offset="1" stop-color="#FDBA74" stop-opacity=".18"/>
    </linearGradient>
    <radialGradient id="glow" cx="${SX}" cy="${SY}" r="260" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#FFF7ED"/><stop offset=".16" stop-color="#FDE68A" stop-opacity=".95"/>
      <stop offset=".42" stop-color="#FB923C" stop-opacity=".45"/><stop offset="1" stop-color="#EA580C" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="core" cx="38%" cy="34%" r="72%">
      <stop offset="0" stop-color="#FFFBEB"/><stop offset=".5" stop-color="#FDE68A"/><stop offset="1" stop-color="#F59E0B"/>
    </radialGradient>
    <linearGradient id="w1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F97316" stop-opacity=".45"/><stop offset=".3" stop-color="#0F766E" stop-opacity=".7"/><stop offset="1" stop-color="#042F2E"/></linearGradient>
    <linearGradient id="w2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#115E59"/><stop offset="1" stop-color="#022624"/></linearGradient>
    <linearGradient id="w3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05262A"/><stop offset="1" stop-color="#010B0D"/></linearGradient>
    <linearGradient id="name" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFBEB"/><stop offset="1" stop-color="#FCD98A"/></linearGradient>
    <linearGradient id="rule" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FDE68A"/><stop offset=".7" stop-color="#FDBA74" stop-opacity=".35"/><stop offset="1" stop-color="#FDBA74" stop-opacity="0"/></linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#03181B" stop-opacity=".55"/><stop offset=".45" stop-color="#03181B" stop-opacity="0"/></linearGradient>
    <clipPath id="water"><rect x="0" y="${HZ}" width="${W}" height="${H-HZ}"/></clipPath>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  <rect width="${W}" height="${H}" fill="url(#skyV)"/>
  <g fill="#FFFBEB">${stars.map(([x,y,r])=>`<circle class="st" cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  <circle class="halo" cx="${SX}" cy="${SY}" r="260" fill="url(#glow)"/>
  <circle class="ring" cx="${SX}" cy="${SY}" r="66" fill="none" stroke="#FFFBEB" stroke-width="1.2"/>
  <circle class="ring ring2" cx="${SX}" cy="${SY}" r="66" fill="none" stroke="#FFFBEB" stroke-width="1.2"/>
  <circle cx="${SX}" cy="${SY}" r="62" fill="url(#core)"/>
  <circle cx="${SX}" cy="${SY}" r="62" fill="none" stroke="#FFFBEB" stroke-opacity=".4" stroke-width="1.2"/>
  <g class="birds" fill="none" stroke="#2A1A12" stroke-width="2" stroke-linecap="round" opacity=".55">
    <path d="M600 92 q7 -7 14 0 q7 -7 14 0"/><path d="M632 76 q5 -5 10 0 q5 -5 10 0"/><path d="M586 70 q4 -4 8 0 q4 -4 8 0"/>
  </g>
  <rect x="0" y="${HZ-1}" width="${W}" height="1.2" fill="#FDE68A" opacity=".35"/>
  <g clip-path="url(#water)">
    <rect x="0" y="${HZ}" width="${W}" height="${H-HZ}" fill="url(#w1)"/>
    ${glints}
    <g class="drift1"><path d="${wavePath(640, 9, 292)}" fill="url(#w1)" opacity=".9"/></g>
    <g class="drift2"><path d="${wavePath(480, 11, 322)}" fill="url(#w2)"/>
      <path d="${wavePath(480, 11, 322, true)}" fill="none" stroke="#99F6E4" stroke-opacity=".28" stroke-width="1.4"/></g>
    <g class="drift3"><path d="${wavePath(400, 8, 360)}" fill="url(#w3)"/>
      <path d="${wavePath(400, 8, 360, true)}" fill="none" stroke="#FDE68A" stroke-opacity=".22" stroke-width="1.2"/></g>
  </g>
  <path d="M1050 400 C 1090 352, 1150 326, 1210 318 C 1240 314, 1262 314, 1280 316 L 1280 400 Z" fill="#03161A"/>
  <path d="M1050 400 C 1090 352, 1150 326, 1210 318 C 1240 314, 1262 314, 1280 316" fill="none" stroke="#FDBA74" stroke-opacity=".25" stroke-width="1.2"/>
  ${palm(1170, 168, 0.95)}${palm(1232, 206, 0.68, -1)}
  <rect width="${W}" height="${H}" fill="url(#fade)"/>
  <g font-family="${FONT}">
    <g transform="translate(72 70)">
      <rect x=".75" y=".75" width="50.5" height="50.5" rx="13" fill="#03181B" fill-opacity=".35" stroke="#FDE68A" stroke-width="1.5"/>
      <text x="26" y="33.5" text-anchor="middle" font-size="19" font-weight="800" letter-spacing=".5" fill="url(#name)">TB</text>
    </g>
    <text x="70" y="186" font-size="72" font-weight="800" letter-spacing="5" fill="url(#name)">TORY BELLOISE</text>
    <rect x="72" y="208" width="440" height="2" fill="url(#rule)"/>
    <text x="72" y="242" font-size="18" font-weight="600" letter-spacing="3.6" fill="#FDE68A">OPERATIONS &amp; TECHNOLOGY</text>
    <text x="72" y="272" font-size="15" font-weight="500" letter-spacing="2.6" fill="#CCFBF1">HOSPITALITY  ·  REAL ESTATE  ·  SOFTWARE</text>
    <g transform="translate(72 318)" font-size="14" letter-spacing="1" fill="#E2E8F0">
      <text x="0" y="0"><tspan fill="#F97316">●</tspan> Clearwater Beach, Florida<tspan fill="#FDE68A" dx="10">———</tspan><tspan dx="10" fill="#5EEAD4">●</tspan> Waterford, Ireland</text>
    </g>
  </g>
</svg>
`;
}

// Tech panel: logo tiles in three groups. Logos from scripts/icons.json (simple-icons, CC0).
const LOGOS = JSON.parse(fs.readFileSync(new URL('./icons.json', import.meta.url)));
const LOGO_DARK = { nextdotjs: '#FFFFFF', debian: '#F0627A', wordpress: '#5DB0DD', php: '#A9ACE6', typescript: '#5A9BE6' };
const LOGO_LIGHT = { nextdotjs: '#111111' };
const TECH = [
  { name: 'Languages', items: ['typescript', 'javascript', 'swift', 'php', 'html5'] },
  { name: 'Frameworks', items: ['astro', 'nextdotjs', 'wordpress'] },
  { name: 'Hosting & ops', items: ['cloudflare', 'debian', 'docker'] },
];
function tech(t) {
  const T = THEMES[t], TW = 84, TH = 92, G = 10, PAD = 18, GAP = 16, TOP = 44;
  let x = 0, groups = '';
  for (const g of TECH) {
    const w = PAD * 2 + g.items.length * TW + (g.items.length - 1) * G;
    const tiles = g.items.map((k, i) => {
      const L = LOGOS[k], col = (t === 'dark' ? LOGO_DARK : LOGO_LIGHT)[k] || L.hex;
      const tx = PAD + i * (TW + G);
      const tint = L.hex === '#000000' ? col : L.hex;
      return `<g transform="translate(${tx} ${TOP})">
        <rect width="${TW}" height="${TH}" rx="14" fill="${tint}" fill-opacity="${t === 'dark' ? 0.1 : 0.07}" stroke="${tint}" stroke-opacity="${t === 'dark' ? 0.35 : 0.25}"/>
        <g transform="translate(${TW/2 - 17} 16) scale(${34/24})"><path d="${L.d}" fill="${col}"/></g>
        <text x="${TW/2}" y="${TH - 14}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${T.body}">${esc(L.title)}</text>
      </g>`;
    }).join('');
    groups += `<g transform="translate(${x} 0)">
      <rect x="1" y="1" width="${w - 2}" height="${TOP + TH + PAD - 2}" rx="18" fill="${T.bg}" stroke="${T.border}" stroke-width="1.5"/>
      <text x="${PAD}" y="28" font-size="12" font-weight="700" letter-spacing="1.6" fill="${T.kick}">${esc(g.name.toUpperCase())}</text>
      ${tiles}
    </g>`;
    x += w + GAP;
  }
  const W = x - GAP, H = TOP + TH + PAD;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tech I work with: ${TECH.map(g => g.items.map(k => LOGOS[k].title).join(', ')).join('; ')}">
  <g font-family="${FONT}">${groups}</g>
</svg>
`;
}

// Connect buttons.
const BUTTONS = [
  { id: 'site', label: 'tory.expert', sub: 'My living CV', accent: '#EA580C',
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
  fs.writeFileSync(new URL(`tech-${t}.svg`, OUT), tech(t));
  for (const b of BUTTONS) fs.writeFileSync(new URL(`btn-${b.id}-${t}.svg`, OUT), button(b, t));
}

fs.writeFileSync(new URL('banner.svg', OUT), banner());
for (const c of CARDS) for (const t of Object.keys(THEMES)) fs.writeFileSync(new URL(`card-${c.id}-${t}.svg`, OUT), card(c, t));
fs.writeFileSync(new URL('tagline.svg', OUT), tagline());
console.log(`wrote ${CARDS.length * 2} cards + tagline`);
