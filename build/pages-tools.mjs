// /tools/ hub and one page per free companion tool. Called from gen.mjs.
import { tools, UPDATED } from "./content-tools.mjs";

export function render({ write, L }) {
  const { SITE, esc, APP } = L;
  const [iso, shown] = UPDATED;
  const ORG_ID = `${SITE}/#organization`;
  const org = { "@type": "Organization", "@id": ORG_ID, name: "Snap Kodex", url: `${SITE}/` };
  const taaweelApp = {
    "@type": "SoftwareApplication",
    "@id": `${SITE}/products/taaweel/#software`,
    name: "Taaweel",
    url: `${SITE}/products/taaweel/`,
    applicationCategory: "ReferenceApplication",
    operatingSystem: "Web",
  };
  const pageUrl = (t) => `/tools/${t.slug}/`;
  const bySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));
  const updated = `<p class="updated">Last updated <time datetime="${iso}">${shown}</time></p>`;
  const openLink = (t, cls, label = "Open tool") =>
    `${t.note ? `<!-- ${t.note} -->` : ""}<a class="${cls}" href="${t.open}" target="_blank" rel="noopener">${label}<span class="sr-only">: ${esc(t.name)}</span><span aria-hidden="true">&nbsp;↗</span></a>`;
  const toolCard = (t) =>
    `<article class="card toolcard">${L.pict(t.icon)}<span class="card__tag">${t.badge}</span><h3><a href="${pageUrl(t)}">${esc(t.name)}</a></h3><p>${esc(t.benefit)}</p><div class="toolcard__links"><a class="card__more" href="${pageUrl(t)}">About ${esc(t.name)}</a>${openLink(t, "toolcard__open")}</div></article>`;
  const faq = (faqs) => `<div class="faq">${faqs.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("")}</div>`;

  // ---------- one page per tool ----------
  for (const t of tools) {
    const url = pageUrl(t);
    const bc = [["/", "SnapKodex"], ["/tools/", "Free tools"], [url, t.name]];
    const body = `${L.globalHeader("Free tools")}
<main id="main" class="pg"><div class="wrap">
${L.crumbs(bc)}
<section class="phero"><div><span class="phero__eyebrow">${t.badge}</span><h1>${t.h1}</h1><p class="phero__lead">${esc(t.summary)}</p><div class="phero__actions">${openLink(t, "btn btn--primary")}<a class="btn btn--ghost" href="#how">How to use it</a></div>${updated}</div><div class="phero__art">${L.heroArt(t.icon, t.sats, `${t.name} illustration`)}</div></section>
</div>
<section class="band" id="what"><div class="wrap split"><div>${L.secHead("Features", "What you can do")}</div><div>${L.checklist(t.can.map(esc))}</div></div></section>
<section class="band band--tint" id="how"><div class="wrap">${L.secHead("Guide", "How to use it")}<ol class="steps">${t.steps.map(([n, d]) => `<li class="step"><h3>${esc(n)}</h3><p>${esc(d)}</p></li>`).join("")}</ol></div></section>
<section class="band" id="audience"><div class="wrap">${L.secHead("Audience", "Who it's for")}<div class="cards">${t.who.map(([ic, title, text]) => L.cardPlain({ icon: ic, title: esc(title), text: esc(text) })).join("")}</div></div></section>
<section class="band band--tint" id="price"><div class="wrap split"><div>${L.secHead("Price", "Is it free?")}</div><div class="prose"><p>${esc(t.free)}</p></div></div></section>
<section class="band" id="faq"><div class="wrap">${L.secHead("FAQ", "Common questions")}${faq(t.faqs)}</div></section>
<section class="band"><div class="wrap"><div class="ctaband"><h2>Try ${esc(t.name)} now</h2><p>${esc(t.benefit)}</p><div class="phero__actions">${openLink(t, "btn btn--primary")}<a class="btn btn--ghost" href="/tools/">All free tools</a></div></div></div></section>
<section class="band band--tint" id="related"><div class="wrap">${L.secHead("Keep going", "Related tools", `Part of <a href="/products/taaweel/">Taaweel</a>, the Quranic research engine. Read more: <a href="${t.product[0]}">${esc(t.product[1])}</a>.`)}<div class="cards">${t.related.map((s) => toolCard(bySlug[s])).join("")}</div></div></section>
</main>${L.globalFooter()}`;

    const appId = `${SITE}${url}#app`;
    const schema = [
      org,
      {
        "@type": "WebPage",
        "@id": `${SITE}${url}#webpage`,
        url: SITE + url,
        name: t.title,
        description: t.desc,
        dateModified: iso,
        inLanguage: "en",
        about: { "@id": appId },
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "WebApplication",
        "@id": appId,
        name: `${t.name} (Taaweel)`,
        description: t.summary,
        url: t.open,
        applicationCategory: t.category,
        operatingSystem: "Web",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@id": ORG_ID },
        provider: { "@id": ORG_ID },
        isPartOf: taaweelApp,
      },
      L.breadcrumbSchema(bc),
      L.faqSchema(t.faqs),
      {
        "@type": "HowTo",
        name: `How to use ${t.name}`,
        step: t.steps.map(([name, text], i) => ({ "@type": "HowToStep", position: i + 1, name, text, url: `${SITE}${url}#how` })),
      },
    ];
    write(url, L.page(L.head({ title: t.title, description: t.desc, path: url, schema }), body, "theme-taaweel"), "tools", 0.8);
  }

  // ---------- hub ----------
  const url = "/tools/";
  const title = "Free Quran Research Tools Online | Snap Kodex";
  const desc = "Free Taaweel tools for the Quran and hadith: concordance search, word and abjad counts, a concept graph, reference lookup and a page for every verse.";
  const bc = [["/", "SnapKodex"], [url, "Free tools"]];
  const lead = "These are free online tools for studying the Quran and hadith, built by Snap Kodex as companions to its Taaweel research engine. Searching, counting and looking up with them runs no AI, although some of what they show, such as published research reports, was produced with AI. Most need no sign-in; two ask for a free account.";
  const body = `${L.globalHeader("Free tools")}
<main id="main" class="pg"><div class="wrap">
${L.crumbs(bc)}
<section class="phero"><div><span class="phero__eyebrow">Companion tools</span><h1>Free tools for <em>Quran study</em></h1><p class="phero__lead">${lead}</p><div class="phero__actions"><a class="btn btn--primary" href="#tools">Choose a tool</a><a class="btn btn--ghost" href="/products/taaweel/">About Taaweel</a></div>${updated}</div><div class="phero__art">${L.heroArt("compass", tools.map((t) => t.icon), "The free Taaweel tools")}</div></section>
</div>
<section class="band" id="tools"><div class="wrap">${L.secHead("Tools", `${tools.length} free tools`)}<div class="cards">${tools.map(toolCard).join("")}</div></div></section>
<section class="band band--tint"><div class="wrap">${L.secHead("Which one?", "Pick by what you want to do")}${L.checklist(tools.map((t) => `<strong><a href="${pageUrl(t)}">${esc(t.name)}</a>:</strong> ${esc(t.benefit)}`))}</div></section>
<section class="band"><div class="wrap">${L.cta({ title: "Need a researched answer, not just a lookup?", text: "Taaweel's research engine gathers evidence for a question and writes a cited report. Research runs use an account's AI allowance.", primary: [APP.taaweel, "Open Taaweel"], secondary: ["/products/taaweel/", "How Taaweel works"] })}</div></section>
</main>${L.globalFooter()}`;
  const schema = [
    org,
    {
      "@type": "CollectionPage",
      "@id": `${SITE}${url}#webpage`,
      url: SITE + url,
      name: title,
      description: desc,
      dateModified: iso,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
      mainEntity: { "@id": `${SITE}${url}#list` },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE}${url}#list`,
      numberOfItems: tools.length,
      itemListElement: tools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: SITE + pageUrl(t) })),
    },
    L.breadcrumbSchema(bc),
  ];
  write(url, L.page(L.head({ title, description: desc, path: url, schema }), body, "theme-taaweel"), "tools", 0.9);
}
