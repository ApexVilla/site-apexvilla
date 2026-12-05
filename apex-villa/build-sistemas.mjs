/**
 * Gera as páginas de sistema em dist/ (3 pt-BR + 3 es) — PRJ-000715.
 *
 * Por que existem: os sistemas eram só cartões na home (#systems). Sem URL própria
 * não há página para o Google nem para as IAs indicarem quando alguém procura
 * «sistema para funerária» ou «sistema para clínica de estética».
 *
 * Reaproveita cabeçalho, menu e rodapé das landings (build-landings.mjs). O visual
 * 3D é CSS puro (perspective + camadas) e um JS pequeno em /assets/ com hash no nome
 * (contrato de cache do /assets/ — ver CLAUDE.md). Nada de biblioteca externa.
 *
 * Conteúdo: sistemas.content.mjs.   Uso: node build-sistemas.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAIRS, UI } from './landings.content.mjs';
import { SYS_PAGES, SYS_PAIRS, SYS_UI } from './sistemas.content.mjs';

// nav() resolve o par pt↔es em PAIRS: os pares dos sistemas entram antes do import.
for (const p of SYS_PAIRS) if (!PAIRS.some((x) => x.pt === p.pt)) PAIRS.push(p);
const { BASE, esc, jsonld, criticalCss, fontPreloads, cssBundle, nav, footer } = await import('./build-landings.mjs');

const ROOT = dirname(fileURLToPath(import.meta.url));

/* ── JS com hash no nome ── */
const js = readFileSync(join(ROOT, 'tools-sistemas', 'sistema.js'), 'utf8');
const jsName = `sistema-${createHash('sha256').update(js).digest('base64url').slice(0, 8)}.js`;
for (const f of readdirSync(join(ROOT, 'dist', 'assets'))) {
  if (/^sistema-[\w-]{8}\.js$/.test(f) && f !== jsName) unlinkSync(join(ROOT, 'dist', 'assets', f));
}
writeFileSync(join(ROOT, 'dist', 'assets', jsName), js, 'utf8');

const CSS = `
    .sx-main{padding-top:120px;overflow-x:clip}
    .sx a:focus-visible,.sx summary:focus-visible{outline:2px solid var(--gold);outline-offset:4px;border-radius:4px}
    .sx-crumb{font-family:var(--font-mono);font-size:.72rem;text-transform:uppercase;letter-spacing:.12em;color:var(--text-secondary);margin-bottom:28px}
    .sx-crumb a{color:var(--gold)}
    .sx-hero{position:relative;padding:10px 0 96px}
    .sx-hero-grid{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,.98fr);gap:56px;align-items:center}
    .sx-eyebrow{display:inline-flex;align-items:center;gap:12px;font-family:var(--font-mono);font-size:.75rem;text-transform:uppercase;letter-spacing:.15em;color:var(--gold);margin-bottom:26px}
    .sx-eyebrow::before{content:"";width:40px;height:1px;background:var(--gold)}
    .sx-h1{font-family:var(--font-display);font-size:clamp(2.5rem,5.2vw,4.5rem);font-weight:600;line-height:1.06;letter-spacing:-.02em;margin-bottom:26px}
    .sx-h1 em{font-style:italic;color:var(--gold)}
    .sx-lead{font-size:1.1rem;line-height:1.75;color:var(--text-secondary);max-width:58ch;margin-bottom:34px}
    .sx-ctas{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:34px}
    .sx-chips{display:flex;gap:10px;flex-wrap:wrap;list-style:none;padding:0;margin:0}
    .sx-chips li{font-family:var(--font-mono);font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--gold-light);border:1px solid var(--gold-border);border-radius:999px;padding:8px 14px;background:rgba(212,175,55,.04)}

    /* ── Palco 3D ── */
    .sx-stage{position:relative;height:520px;perspective:1400px;perspective-origin:50% 40%}
    .sx-scene{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(calc(9deg + var(--rx,0deg))) rotateY(calc(-17deg + var(--ry,0deg))) translateZ(calc(var(--sz,0) * -1px));transition:transform .35s cubic-bezier(.16,1,.3,1);will-change:transform}
    .sx-orb{position:absolute;left:18%;top:10%;width:64%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(212,175,55,.26),rgba(212,175,55,.06) 45%,transparent 70%);transform:translateZ(-220px);filter:blur(6px)}
    .sx-floor{position:absolute;left:-30%;right:-30%;bottom:-150px;height:460px;transform:rotateX(80deg) translateZ(-60px);background-image:linear-gradient(rgba(212,175,55,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.22) 1px,transparent 1px);background-size:46px 46px;-webkit-mask-image:radial-gradient(ellipse at 50% 40%,#000 0,transparent 68%);mask-image:radial-gradient(ellipse at 50% 40%,#000 0,transparent 68%);animation:sx-grid 14s linear infinite}
    @keyframes sx-grid{to{background-position:0 46px,46px 0}}
    .sx-win{position:absolute;left:5%;top:9%;width:80%;border:1px solid rgba(212,175,55,.28);border-radius:14px;background:linear-gradient(160deg,rgba(13,43,46,.96),rgba(6,20,19,.97));box-shadow:0 40px 90px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.03) inset;transform:translateZ(0)}
    .sx-bar{display:flex;align-items:center;gap:7px;padding:12px 16px;border-bottom:1px solid var(--gold-border)}
    .sx-bar i{width:9px;height:9px;border-radius:50%;background:rgba(212,175,55,.45)}
    .sx-bar i:nth-child(2){opacity:.6}.sx-bar i:nth-child(3){opacity:.35}
    .sx-bar span{margin-left:10px;font-family:var(--font-mono);font-size:.68rem;letter-spacing:.08em;color:var(--text-secondary)}
    .sx-win-body{padding:18px 18px 20px}
    .sx-win-title{font-family:var(--font-display);font-size:1.25rem;font-weight:600;color:var(--text);margin-bottom:14px}
    .sx-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 12px;border:1px solid rgba(255,255,255,.05);border-radius:9px;background:rgba(255,255,255,.02);margin-bottom:8px;font-size:.84rem;color:var(--text-secondary)}
    .sx-row b{font-weight:500;font-family:var(--font-mono);font-size:.66rem;letter-spacing:.06em;text-transform:uppercase;padding:5px 9px;border-radius:999px;white-space:nowrap}
    .sx-ok{color:#8fe0b6;background:rgba(74,197,138,.12)}
    .sx-warn{color:var(--gold-light);background:rgba(212,175,55,.14)}
    .sx-alert{color:#f2b3a3;background:rgba(226,120,96,.14)}
    .sx-bars{display:flex;align-items:flex-end;gap:7px;height:54px;margin-top:14px}
    .sx-bars i{flex:1;border-radius:4px 4px 0 0;background:linear-gradient(180deg,var(--gold),rgba(212,175,55,.18))}
    .sx-float{position:absolute;transform-style:preserve-3d}
    .sx-float-a{right:-3%;top:1%;width:46%;transform:translateZ(120px)}
    .sx-float-b{left:-4%;bottom:5%;width:48%;transform:translateZ(190px)}
    .sx-chip3d{border:1px solid rgba(212,175,55,.34);border-radius:12px;padding:14px 16px;background:linear-gradient(150deg,rgba(18,52,54,.94),rgba(8,26,25,.96));box-shadow:0 24px 50px rgba(0,0,0,.5);animation:sx-bob 7s ease-in-out infinite}
    .sx-float-b .sx-chip3d{animation-duration:9s;animation-delay:-3s}
    @keyframes sx-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
    .sx-chip3d small{display:block;font-family:var(--font-mono);font-size:.64rem;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);margin-bottom:6px}
    .sx-chip3d span{font-size:.9rem;color:var(--text)}
    .sx-chip3d::after{content:"";display:block;height:4px;border-radius:4px;margin-top:12px;background:linear-gradient(90deg,var(--gold) 62%,rgba(255,255,255,.08) 62%)}
    .sx-note{position:absolute;right:0;bottom:-34px;font-family:var(--font-mono);font-size:.66rem;letter-spacing:.1em;text-transform:uppercase;color:var(--text-secondary)}

    /* ── Seções ── */
    .sx-section{padding:84px 0;border-top:1px solid var(--gold-border);position:relative}
    .sx-h2{font-family:var(--font-display);font-size:clamp(1.9rem,3.6vw,2.9rem);font-weight:600;line-height:1.15;margin-bottom:14px}
    .sx-h2 em{font-style:italic;color:var(--gold)}
    .sx-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;margin-top:44px;perspective:1200px}
    .sx-card{position:relative;border:1px solid var(--gold-border);border-radius:16px;padding:28px 26px;background:linear-gradient(165deg,rgba(255,255,255,.035),rgba(255,255,255,.01));transform-style:preserve-3d;transform:rotateX(var(--tx,0deg)) rotateY(var(--ty,0deg));transition:transform .25s ease-out,border-color .3s}
    .sx-card:hover{border-color:rgba(212,175,55,.45)}
    .sx-card-n{display:block;font-family:var(--font-mono);font-size:.72rem;letter-spacing:.14em;color:var(--gold);margin-bottom:16px}
    .sx-card h3{font-family:var(--font-display);font-size:1.35rem;font-weight:600;color:var(--gold-light);margin-bottom:10px}
    .sx-card p{font-size:.96rem;line-height:1.65;color:var(--text-secondary)}
    .sx-pain .sx-card{background:linear-gradient(165deg,rgba(226,120,96,.06),rgba(255,255,255,.01))}
    .sx-steps{list-style:none;padding:0;margin:48px 0 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px;counter-reset:sx}
    .sx-steps li{position:relative;padding-top:54px;counter-increment:sx}
    .sx-steps li::before{content:counter(sx,decimal-leading-zero);position:absolute;top:0;left:0;width:38px;height:38px;display:grid;place-items:center;border:1px solid var(--gold);border-radius:50%;font-family:var(--font-mono);font-size:.74rem;color:var(--gold);background:var(--bg1,#05100f)}
    .sx-steps li::after{content:"";position:absolute;top:19px;left:46px;right:-20px;height:1px;background:linear-gradient(90deg,var(--gold-border),transparent)}
    .sx-steps li:last-child::after{display:none}
    .sx-steps h3{font-family:var(--font-display);font-size:1.25rem;font-weight:600;color:var(--text);margin-bottom:8px}
    .sx-steps p{font-size:.94rem;line-height:1.65;color:var(--text-secondary)}
    .sx-custom{display:flex;align-items:center;justify-content:space-between;gap:28px;flex-wrap:wrap;border:1px solid rgba(212,175,55,.3);border-radius:18px;padding:34px 36px;background:radial-gradient(120% 160% at 0 0,rgba(212,175,55,.12),transparent 60%)}
    .sx-custom h2{font-family:var(--font-display);font-size:1.8rem;font-weight:600;margin-bottom:8px}
    .sx-custom p{color:var(--text-secondary);line-height:1.7;max-width:60ch}
    .sx-faq{border-top:1px solid var(--gold-border)}
    .sx-faq:last-of-type{border-bottom:1px solid var(--gold-border)}
    .sx-faq summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:44px;padding:22px 0}
    .sx-faq summary::-webkit-details-marker{display:none}
    .sx-faq summary h3{font-family:var(--font-display);font-size:1.25rem;font-weight:600;color:var(--text);margin:0}
    .sx-faq summary::after{content:"+";font-family:var(--font-mono);font-size:1.2rem;color:var(--gold);flex:none;transition:transform .3s}
    .sx-faq[open] summary::after{transform:rotate(45deg)}
    .sx-faq p{font-size:.98rem;line-height:1.75;color:var(--text-secondary);max-width:74ch;padding:0 0 24px}
    .sx-related{display:flex;gap:16px;flex-wrap:wrap;margin-top:22px}
    .sx-related a{display:inline-flex;align-items:center;min-height:44px;padding:10px 22px;border:1px solid var(--gold-border);border-radius:2px;color:var(--gold);font-size:.9rem;transition:border-color .3s}
    .sx-related a:hover{border-color:var(--gold)}
    .sx-close{text-align:center;padding:96px 0}
    .sx-close .sx-ctas{justify-content:center;margin:30px 0 0}
    .sx-close p{color:var(--text-secondary);font-size:1.05rem}

    /* Entrada em profundidade: só com JS (a classe sx-js vem do script). */
    .sx-js .sx-reveal{opacity:0;transform:perspective(900px) translateY(34px) rotateX(10deg);transition:opacity .8s var(--ease-out),transform .9s var(--ease-out);transition-delay:calc(var(--i,0) * 80ms)}
    .sx-js .sx-reveal.is-in{opacity:1;transform:none}
    .sx-js .sx-card.sx-reveal.is-in{transform:rotateX(var(--tx,0deg)) rotateY(var(--ty,0deg));transition:transform .25s ease-out,border-color .3s,opacity .8s var(--ease-out)}

    @media(max-width:980px){
      .sx-hero-grid{grid-template-columns:1fr;gap:40px}
      .sx-stage{height:430px;max-width:560px;width:100%;margin:0 auto}
      .sx-grid3{grid-template-columns:1fr}
      .sx-steps{grid-template-columns:1fr 1fr}
      .sx-steps li::after{display:none}
    }
    @media(max-width:560px){
      .sx-main{padding-top:96px}
      .sx-stage{height:400px;margin-bottom:34px}
      .sx-bars{display:none}
      .sx-note{right:auto;left:0}
      .sx-scene{transform:rotateX(calc(7deg + var(--rx,0deg))) rotateY(calc(-11deg + var(--ry,0deg)))}
      .sx-win{left:4%;top:12%;width:88%}
      .sx-float-a{right:1%;top:-3%;width:54%;transform:translateZ(60px)}.sx-float-b{left:6%;bottom:-2%;width:60%;transform:translateZ(80px)}
      .sx-steps{grid-template-columns:1fr}
      .sx-custom{padding:26px 22px}
      .sx-ctas a{width:100%;justify-content:center}
    }
    @media(prefers-reduced-motion:reduce){
      .sx-floor,.sx-chip3d{animation:none}
      .sx-scene,.sx-card{transition:none}
      .sx-js .sx-reveal{opacity:1;transform:none;transition:none}
    }`;

function head(page) {
  const url = `${BASE}/${page.slug}/`;
  const pair = SYS_PAIRS.find((x) => x.pt === page.slug || x.es === page.slug);
  const alt = { pt: `${BASE}/${pair.pt}/`, es: `${BASE}/${pair.es}/` };
  const isEs = page.lang === 'es';
  const t = UI[page.lang], s = SYS_UI[page.lang];
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: page.appName,
      applicationCategory: page.appCategory,
      operatingSystem: 'Web',
      description: page.description,
      url,
      inLanguage: page.lang,
      featureList: page.modules.map(([h]) => h),
      provider: { '@id': `${BASE}/#organization` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.home, item: isEs ? `${BASE}/es/` : `${BASE}/` },
        { '@type': 'ListItem', position: 2, name: s.systemsCrumb, item: `${BASE}${s.systemsHref}` },
        { '@type': 'ListItem', position: 3, name: page.breadcrumb, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: page.lang,
      mainEntity: page.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];

  return `<!DOCTYPE html>
<html lang="${page.lang}">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests" />
  <meta name="theme-color" content="#05050A" />
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}" />
  <meta name="keywords" content="${esc(page.keywords)}" />
  <meta name="author" content="ApexVilla" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <link rel="canonical" href="${url}" />
  <link rel="alternate" hreflang="pt-BR" href="${alt.pt}" />
  <link rel="alternate" hreflang="es" href="${alt.es}" />
  <link rel="alternate" hreflang="es-VE" href="${alt.es}" />
  <link rel="alternate" hreflang="es-419" href="${alt.es}" />
  <link rel="alternate" hreflang="x-default" href="${alt.pt}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${url}" />
  <meta property="og:site_name" content="ApexVilla" />
  <meta property="og:title" content="${esc(page.title)}" />
  <meta property="og:description" content="${esc(page.description)}" />
  <meta property="og:image" content="${BASE}/images/banner.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:locale" content="${isEs ? 'es_419' : 'pt_BR'}" />
  <meta property="og:locale:alternate" content="${isEs ? 'pt_BR' : 'es_419'}" />
  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:title" content="${esc(page.title)}" />
  <meta property="twitter:description" content="${esc(page.description)}" />
  <meta property="twitter:image" content="${BASE}/images/banner.png" />
  <link rel="icon" href="/images/logo-1.1.png" />
  <link rel="apple-touch-icon" href="/images/logo-1.1.png" />
  <link rel="dns-prefetch" href="https://wa.me" />
  ${fontPreloads}
  ${criticalCss}
  <style>${CSS}
  </style>
  <script type="application/ld+json">
${jsonld(ld)}
  </script>
  ${cssBundle}
</head>
`;
}

const TAGS_DEFAULT = ['sx-ok', 'sx-ok', 'sx-warn', 'sx-alert'];
const TAGS_BY_KIND = { estetica: ['sx-ok', 'sx-ok', 'sx-warn', 'sx-ok'] };
const BARS = [38, 56, 44, 70, 62, 84, 76, 100];

function stage(page) {
  const m = page.mock, s = SYS_UI[page.lang];
  return `
          <div class="sx-stage" aria-hidden="true" data-sx-stage>
            <div class="sx-scene">
              <div class="sx-orb"></div>
              <div class="sx-floor"></div>
              <div class="sx-win">
                <div class="sx-bar"><i></i><i></i><i></i><span>${esc(m.url)}</span></div>
                <div class="sx-win-body">
                  <div class="sx-win-title">${esc(m.title)}</div>
${m.rows.map(([l, tag], i) => `                  <div class="sx-row"><span>${esc(l)}</span><b class="${(TAGS_BY_KIND[page.kind] || TAGS_DEFAULT)[i]}">${esc(tag)}</b></div>`).join('\n')}
                  <div class="sx-bars">${BARS.map((h) => `<i style="height:${h}%"></i>`).join('')}</div>
                </div>
              </div>
              <div class="sx-float sx-float-a"><div class="sx-chip3d"><small>${esc(m.a[0])}</small><span>${esc(m.a[1])}</span></div></div>
              <div class="sx-float sx-float-b"><div class="sx-chip3d"><small>${esc(m.b[0])}</small><span>${esc(m.b[1])}</span></div></div>
            </div>
            <span class="sx-note">${esc(s.mockNote)}</span>
          </div>`;
}

function body(page) {
  const t = UI[page.lang], s = SYS_UI[page.lang];
  const home = page.lang === 'es' ? '/es/' : '/';
  const wa = `https://wa.me/5562981254228?text=${page.whatsapp}`;
  const [h1a, h1b, h1c] = page.h1;
  const h2 = ([a, b]) => `${esc(a)}<em>${esc(b)}</em>`;
  const n2 = (i) => String(i + 1).padStart(2, '0');

  return `
  <main class="sx sx-main">
    <div class="container">
      <nav class="sx-crumb" aria-label="${t.breadcrumbAria}">
        <a href="${home}">${t.home}</a> &rsaquo; <a href="${s.systemsHref}">${s.systemsCrumb}</a> &rsaquo; <span>${esc(page.breadcrumb)}</span>
      </nav>
    </div>

    <section class="sx-hero">
      <div class="container sx-hero-grid">
        <div>
          <span class="sx-eyebrow">${esc(page.eyebrow)}</span>
          <h1 class="sx-h1">${esc(h1a)}<em>${esc(h1b)}</em>${esc(h1c)}</h1>
          <p class="sx-lead">${esc(page.lead)}</p>
          <div class="sx-ctas">
            <a href="${wa}" class="btn-primary" target="_blank" rel="noopener"><span>${esc(page.ctaPrimary)}</span></a>
            <a href="#modulos" class="btn-ghost"><span>${esc(page.ctaSecondary)}</span></a>
          </div>
          <ul class="sx-chips">
${page.chips.map((c) => `            <li>${esc(c)}</li>`).join('\n')}
          </ul>
        </div>
${stage(page)}
      </div>
    </section>

    <section class="sx-section sx-pain">
      <div class="container">
        <h2 class="sx-h2 sx-reveal">${h2(s.painTitle)}</h2>
        <div class="sx-grid3">
${page.pains.map(([h, d], i) => `          <article class="sx-card sx-reveal" data-sx-tilt style="--i:${i}"><span class="sx-card-n" aria-hidden="true">${n2(i)}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></article>`).join('\n')}
        </div>
      </div>
    </section>

    <section class="sx-section" id="modulos">
      <div class="container">
        <h2 class="sx-h2 sx-reveal">${h2(s.modulesTitle)}</h2>
        <div class="sx-grid3">
${page.modules.map(([h, d], i) => `          <article class="sx-card sx-reveal" data-sx-tilt style="--i:${i % 3}"><span class="sx-card-n" aria-hidden="true">${n2(i)}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></article>`).join('\n')}
        </div>
      </div>
    </section>

    <section class="sx-section">
      <div class="container">
        <h2 class="sx-h2 sx-reveal">${h2(s.stepsTitle)}</h2>
        <ol class="sx-steps">
${s.steps.map(([h, d], i) => `          <li class="sx-reveal" style="--i:${i}"><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join('\n')}
        </ol>
      </div>
    </section>

    <section class="sx-section">
      <div class="container">
        <div class="sx-custom sx-reveal">
          <div>
            <h2>${esc(s.customTitle)}</h2>
            <p>${esc(s.customText)}</p>
          </div>
          <a href="${s.customHref}" class="btn-ghost"><span>${esc(s.customCta)} →</span></a>
        </div>
      </div>
    </section>

    <section class="sx-section">
      <div class="container">
        <h2 class="sx-h2">${esc(t.faqTitle)}</h2>
        <div style="margin-top:34px">
${page.faq.map(([q, a], i) => `          <details class="sx-faq"${i === 0 ? ' open' : ''}><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('\n')}
        </div>
        <h2 class="sx-h2" style="font-size:1.4rem;margin-top:56px">${esc(s.others)}</h2>
        <div class="sx-related">
${page.related.map(([l, h]) => `          <a href="${h}">${esc(l)} →</a>`).join('\n')}
          <a href="${s.customHref}">${esc(s.customCta)} →</a>
        </div>
      </div>
    </section>

    <section class="sx-section sx-close">
      <div class="container">
        <h2 class="sx-h2">${esc(page.closeTitle)}</h2>
        <p>${esc(page.closeText)}</p>
        <div class="sx-ctas">
          <a href="${wa}" class="btn-primary" target="_blank" rel="noopener"><span>${esc(page.ctaPrimary)}</span></a>
          <a href="${home}#contact" class="btn-ghost"><span>${esc(t.navCta)}</span></a>
        </div>
      </div>
    </section>
  </main>
`;
}

let n = 0;
for (const page of Object.values(SYS_PAGES)) {
  const foot = footer(page).replace('</body>', `  <script src="/assets/${jsName}" defer></script>\n</body>`);
  const html = head(page) + '\n<body>\n' + nav(page) + body(page) + foot;
  const dir = join(ROOT, 'dist', page.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html, 'utf8');
  console.log(`  ✓ dist/${page.slug}/index.html  (${(html.length / 1024).toFixed(1)} KB)`);
  n++;
}
console.log(`\n✓ ${n} páginas de sistema geradas · js: assets/${jsName}`);
