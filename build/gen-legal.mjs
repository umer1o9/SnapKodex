// Generates /privacy/ and /terms/ from contact/index.html chrome. Usage: node build/gen-legal.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = fs.readFileSync(path.join(ROOT, "contact/index.html"), "utf8");
const UPDATED = "1 December 2026";
const MAIL = '<a href="mailto:hello@snapkodex.com">hello@snapkodex.com</a>';

const privacy = {
  slug: "privacy", name: "Privacy Policy",
  title: "Privacy Policy | Snap Kodex",
  desc: "How Snap Kodex collects, uses and protects personal data on snapkodex.com: contact enquiries, analytics, cookies, processors and your rights.",
  lead: "What we collect on snapkodex.com, why, who processes it, and how you can control it.",
  body: `
<h2>1. Who we are</h2>
<p>This policy applies to the Snap Kodex website at snapkodex.com (&ldquo;the site&rdquo;). Snap Kodex (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is the controller of personal data collected through the site. You can reach us at ${MAIL}, Monday to Friday, 9:00 to 18:00. Our products (for example Taaweel, the Homeschooling platform and the Snap Projects desktop app) and other websites we link to have their own privacy terms and are not covered here.</p>

<h2>2. What we collect and why</h2>
<table><thead><tr><th>Data</th><th>How it reaches us</th><th>Why</th></tr></thead><tbody>
<tr><td>Name, email address, topic and message</td><td>You submit the contact form</td><td>To read and reply to your enquiry and to discuss a possible project (our legitimate interest, or steps taken at your request before a contract).</td></tr>
<tr><td>Date and time of the message and the site hostname it was sent from</td><td>Added automatically when you submit the form</td><td>To keep the inbox in order and detect misuse.</td></tr>
<tr><td>Usage data: pages viewed, approximate location, device, browser and referrer, and an IP address processed by Google</td><td>Google Analytics 4 (measurement ID G-KY185RDQ32), loaded only if you accept analytics cookies</td><td>To understand how the site is used and improve it, based on your consent.</td></tr>
<tr><td>Technical request data such as IP address and user agent</td><td>Standard web server and hosting logs kept by Firebase Hosting and Cloud Functions</td><td>To deliver the site, keep it secure and diagnose faults.</td></tr>
<tr><td>Your theme choice (light or dark) and your cookie choice</td><td>Stored in your browser only (local storage)</td><td>To remember your display preference and whether you accepted or rejected analytics. Neither is sent to us.</td></tr>
</tbody></table>
<p>We do not ask for payment details, do not run user accounts for visitors, and do not knowingly collect data from children. Please do not put sensitive personal data in the contact form.</p>

<h2>3. Cookies and similar technologies</h2>
<ul>
<li><strong>Google Analytics</strong> runs only if you click Accept in the cookie banner. Until then, Google Analytics is not loaded and sets no cookies. Once accepted, it sets first-party cookies (typically named <code>_ga</code> and <code>_ga_&lt;ID&gt;</code>) to tell visits apart and measure usage. We use Google Consent Mode, so analytics storage is denied by default, and advertising storage and personalisation stay denied.</li>
<li><strong>Local storage:</strong> the key <code>sk-theme</code> remembers your light or dark theme choice, and the key <code>sk-consent</code> remembers your cookie choice and when you made it. We ask again after 12 months. These are not cookies and are not sent to us.</li>
<li>We do not use advertising or social-media tracking pixels on the site.</li>
</ul>
<p>Full details are in our <a href="/cookies/">Cookie Policy</a>. You can change your mind at any time with the &ldquo;Cookie settings&rdquo; link in the footer of every page. Rejecting turns analytics off again and removes the Google Analytics cookies on this site. You can also block or delete cookies in your browser settings. The site works without them.</p>

<h2>4. Who processes your data</h2>
<ul>
<li><strong>Google (Firebase and Google Cloud):</strong> hosts the site (Firebase Hosting), runs our server functions (Cloud Functions) and stores contact messages in Cloud Firestore. The Firebase SDK is loaded from Google&rsquo;s content network (gstatic.com).</li>
<li><strong>Google Analytics:</strong> receives usage data as described above, only if you accept.</li>
<li><strong>Google Fonts:</strong> fonts and icons are loaded from fonts.googleapis.com and fonts.gstatic.com, which means your IP address is sent to Google when a page loads.</li>
<li><strong>Blog content service:</strong> blog articles are retrieved by our servers from a content service at autoblogging.snaprytr.com. Only the article address requested is passed on, not your personal details.</li>
</ul>
<p>We do not sell personal data. We share it only with the providers above, where the law requires it, or to protect our rights. Because Google operates globally, data may be processed outside your country; where this applies we rely on the transfer safeguards the provider offers, such as standard contractual clauses.</p>

<h2>5. How we protect and store it</h2>
<p>Contact messages are written to a private database. Our security rules allow the public site to add a message but not to read or delete one; only an authorised Snap Kodex administrator signed in with a password can read the inbox. No method of transmission or storage is perfectly secure, but we limit access to the people who need it.</p>

<h2>6. How long we keep it</h2>
<ul>
<li><strong>Contact enquiries:</strong> kept for as long as needed to handle your request and any resulting project, then deleted or anonymised when no longer needed. We have not set a fixed number of months; ask us if you want a specific message removed.</li>
<li><strong>Analytics data:</strong> kept for the retention period configured in our Google Analytics property.</li>
<li><strong>Hosting logs:</strong> kept for the period set by the hosting provider.</li>
</ul>

<h2>7. Your rights</h2>
<p>Depending on where you live (for example under the GDPR, UK GDPR or similar laws), you may have the right to access your personal data, correct it, have it deleted, restrict or object to our processing, receive a portable copy, withdraw consent at any time, and complain to your local data protection authority. To use any of these rights, email ${MAIL} from the address you used to contact us. We may need to verify your identity first and will reply within the time the law requires.</p>

<h2>8. Third-party links</h2>
<p>The site links to other websites, including our product sites and partners such as SnapRytr, FasttechBPO and Sycurely. We are not responsible for their privacy practices. Please read their policies.</p>

<h2>9. Changes to this policy</h2>
<p>We may update this policy as the site changes. The date at the top shows the latest revision. Material changes will be reflected on this page.</p>

<h2>10. Contact</h2>
<p>Questions or requests about privacy: ${MAIL}.</p>`
};

const terms = {
  slug: "terms", name: "Terms of Use",
  title: "Terms of Use | Snap Kodex",
  desc: "Terms of use for the Snap Kodex website and enquiries: acceptable use, intellectual property, disclaimers, liability, third-party links and contact.",
  lead: "The rules for using snapkodex.com and sending us enquiries.",
  body: `
<h2>1. About these terms</h2>
<p>These terms govern your use of the Snap Kodex website at snapkodex.com (&ldquo;the site&rdquo;) and any enquiry you send us through it. By using the site you agree to them. If you do not agree, please do not use the site.</p>
<p><strong>Not covered:</strong> these terms do not license or govern our software products. The Snap Projects desktop app has its own in-app terms, and other products (such as Taaweel, the Homeschooling platform or SnapRytr) and any custom work are governed by their own terms or a separate written agreement.</p>

<h2>2. Using the site</h2>
<ul>
<li>Use the site lawfully and in good faith.</li>
<li>Do not attempt to disrupt, probe or gain unauthorised access to the site, its servers or the admin area.</li>
<li>Do not scrape the site at a rate or in a way that harms its performance, or use it to send spam or malicious content through the contact form.</li>
<li>Information you send us must be accurate and yours to share.</li>
</ul>

<h2>3. Enquiries are not contracts</h2>
<p>Sending a message does not create a client relationship. A project begins only when we both agree a written proposal or contract. Any estimates or timelines discussed before then are non-binding.</p>

<h2>4. Intellectual property</h2>
<p>The site&rsquo;s content, text, graphics, logos, illustrations, layout and code are owned by Snap Kodex or its licensors and are protected by intellectual property laws. You may view the site and share links to it. You may not copy, republish, modify or commercially exploit our content without written permission, except where the law allows. Product names and logos belong to their respective owners. If you send us feedback or ideas, you allow us to use them to improve our services without obligation to you; this does not transfer ownership of your confidential material.</p>

<h2>5. Disclaimers</h2>
<p>The site and its content, including articles and technical insights, are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; for general information. They are not professional, legal, financial or security advice. We make reasonable efforts to keep the content accurate and the site available, but we do not guarantee that it will be error-free, uninterrupted or always up to date. To the fullest extent the law allows, we disclaim all warranties, express or implied.</p>

<h2>6. Limitation of liability</h2>
<p>To the fullest extent permitted by law, Snap Kodex is not liable for any indirect, incidental, special or consequential loss, or for loss of profits, data or business, arising from your use of or inability to use the site. Nothing in these terms excludes or limits liability that cannot be excluded by law, such as liability for fraud or for death or personal injury caused by negligence.</p>

<h2>7. Third-party links</h2>
<p>The site links to third-party websites and services, including our product sites and partners. We do not control them and are not responsible for their content, availability, terms or privacy practices. A link is not an endorsement.</p>

<h2>8. Privacy</h2>
<p>How we handle personal data is described in our <a href="/privacy/">Privacy Policy</a>.</p>

<h2>9. Changes</h2>
<p>We may change the site or these terms at any time. The date at the top shows the latest revision, and continued use after a change means you accept the updated terms.</p>

<h2>10. Governing law</h2>
<p>These terms are governed by the laws of the country where Snap Kodex is established, and the courts of that country have jurisdiction, unless mandatory consumer law where you live provides otherwise.</p>

<h2>11. Contact</h2>
<p>Questions about these terms: ${MAIL}.</p>`
};


const cookies = {
  slug: "cookies", name: "Cookie Policy",
  title: "Cookie Policy | Snap Kodex",
  desc: "Which cookies and similar storage snapkodex.com uses, what they are for, how long they last, and how to change your choice.",
  lead: "What cookies and similar storage this site uses, and how you stay in control.",
  body: `
<h2>1. What are cookies?</h2>
<p>Cookies are small text files a website stores in your browser. Similar technologies, such as your browser&rsquo;s local storage and IndexedDB, work in comparable ways. They are used to make sites work, remember your preferences and measure how sites are used. This policy explains what snapkodex.com uses. See our <a href="/privacy/">Privacy Policy</a> for how we handle personal data more generally.</p>

<h2>2. Categories we use</h2>
<ul>
<li><strong>Essential and functional:</strong> needed to run the site or to remember a choice you made. These do not need consent and are always on.</li>
<li><strong>Analytics:</strong> help us understand how the site is used. These are <strong>off by default</strong> and only set if you click Accept in the cookie banner.</li>
</ul>
<p>We do not use advertising, remarketing or social-media tracking cookies.</p>

<h2>3. What this site sets</h2>
<table><thead><tr><th>Name</th><th>Type</th><th>Category</th><th>Provider</th><th>Purpose</th><th>Duration</th></tr></thead><tbody>
<tr><td><code>_ga</code></td><td>Cookie</td><td>Analytics</td><td>Google Analytics (set on snapkodex.com)</td><td>Tells visitors apart and measures usage. Only set after you accept.</td><td>Up to 2 years</td></tr>
<tr><td><code>_ga_&lt;ID&gt;</code> (for example <code>_ga_KY185RDQ32</code>)</td><td>Cookie</td><td>Analytics</td><td>Google Analytics</td><td>Keeps session state for Google Analytics 4. Only set after you accept.</td><td>Up to 2 years</td></tr>
<tr><td><code>sk-consent</code></td><td>Local storage</td><td>Essential</td><td>Snap Kodex</td><td>Remembers whether you accepted or rejected analytics, and when.</td><td>12 months, then we ask again</td></tr>
<tr><td><code>sk-theme</code></td><td>Local storage</td><td>Functional</td><td>Snap Kodex</td><td>Remembers your light or dark theme.</td><td>Until you clear your browser data</td></tr>
<tr><td><code>firebaseLocalStorageDb</code>, <code>firebase-heartbeat-database</code></td><td>IndexedDB</td><td>Essential</td><td>Google Firebase</td><td>Created by the Firebase library that powers the contact form. Used for the service to work and for diagnostics; contains no advertising or tracking identifier of ours.</td><td>Until you clear your browser data</td></tr>
</tbody></table>
<p>Google Fonts is loaded from fonts.googleapis.com and fonts.gstatic.com. In our testing it does not set cookies, but your browser sends your IP address to Google to fetch the files. Blog articles are fetched by our servers from our content service, which does not set anything in your browser. Links to other sites (for example our product sites and partners) are covered by their own policies.</p>

<h2>4. Changing your choice</h2>
<p>The first time you visit, a banner asks you to accept or reject analytics cookies. Nothing analytics-related runs until you accept. To change your mind, click <strong>Cookie settings</strong> in the footer of any page and choose Accept or Reject. Rejecting turns analytics off and removes the Google Analytics cookies from this site. We ask again after 12 months.</p>
<p><a href="#cookie-settings" data-cookie-settings>Open cookie settings</a></p>

<h2>5. Managing cookies in your browser</h2>
<p>You can also block or delete cookies and site data in your browser settings. Look for &ldquo;Cookies and site data&rdquo; or &ldquo;Privacy&rdquo; in Chrome, Edge, Firefox or Safari. Blocking all storage may stop the theme and cookie preferences from being remembered, and you may be asked again on each visit. Google also provides an opt-out add-on for Google Analytics.</p>

<h2>6. Changes</h2>
<p>We may update this policy if the cookies we use change. The date at the top shows the latest revision.</p>

<h2>7. Contact</h2>
<p>Questions about cookies: ${MAIL}.</p>`
};

for (const p of [privacy, terms, cookies]) {
  const url = `https://snapkodex.com/${p.slug}/`;
  let h = base;
  h = h.replace(/<title>[\s\S]*?<\/title>/, `<title>${p.title}</title>`);
  h = h.replace(/(<meta name="description" content=")[^"]*/, `$1${p.desc}`);
  h = h.replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`);
  h = h.replace(/(<meta property="og:title" content=")[^"]*/, `$1${p.title}`);
  h = h.replace(/(<meta property="og:description" content=")[^"]*/, `$1${p.desc}`);
  h = h.replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`);
  h = h.replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${p.title}`);
  h = h.replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${p.desc}`);
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "SnapKodex", item: "https://snapkodex.com/" },
      { "@type": "ListItem", position: 2, name: p.name, item: url } ] },
    { "@type": "WebPage", name: p.name, url } ] });
  h = h.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${ld}</script>`);
  const main = `<main id="main" class="pg"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">SnapKodex</a></li><li aria-current="page">${p.name}</li></ol></nav>
<article class="article" style="padding:28px 0 56px"><span class="phero__eyebrow">Legal</span><h1>${p.name}</h1><p class="meta">Last updated: ${UPDATED}</p><p>${p.lead}</p>${p.body.replace(/<table>/g, '<div class="table-scroll"><table>').replace(/<\/table>/g, '</table></div>')}</article>
</div></main>`;
  h = h.replace(/<main id="main"[\s\S]*?<\/main>/, () => main);
  h = h.replace('<script type="module" src="/js/contact-form.js"></script>', "");
  fs.mkdirSync(path.join(ROOT, p.slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, p.slug, "index.html"), h, "utf8");
}
