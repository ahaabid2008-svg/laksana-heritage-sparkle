import { pieces } from "./catalog.js";
import {
  categories, eyebrow, whatsApp, archiveCard, archiveBespoke, archiveGems,
  fullJewellery, fullGems, fullBespoke, archiveDialog, bindArchiveDialog
} from "./archive.js";

for (const href of [new URL("./maison.css", import.meta.url), new URL("./shop.css", import.meta.url)]) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  document.head.append(link);
}

const home = location.pathname === "/";
const photos = {
  facade: new URL("../assets/heritage-storefront.jpg", import.meta.url),
  entrance: new URL("../assets/shop-entrance.jpg", import.meta.url),
  gemologist: new URL("../assets/amaan-gemstone.jpeg", import.meta.url),
  microscope: new URL("../assets/amaan-microscope.jpeg", import.meta.url),
};
const heading = (label, title) => eyebrow(label) + `<h2 class="mt-3 text-4xl md:text-5xl">${title}</h2>`;
const productLink = p => "/boutique/" + p.id;
function card(p, i = 0) {
  return `<a data-reveal style="--i:${i % 4}" class="group block" href="${productLink(p)}"><div class="picture"><img loading="lazy" src="${p.photo}" alt="${p.name}"></div><div class="card-copy">${eyebrow(p.stone)}<h3>${p.name}</h3></div></a>`;
}
function header() {
  return `<header class="site-header topbar"><nav class="eyebrow"><a href="/boutique"><span class="desktop">Catalogue</span><span class="mobile">Explore</span></a><a class="desktop" href="/gems">Gemstones</a><a class="desktop" href="/bespoke-gallery">Bespoke</a><a class="desktop" href="/#contact">Contact</a></nav><a class="brand" href="/">LAKSANA<small>Galle Fort · Since 1980</small></a><a class="enquiry eyebrow" href="/#contact">Enquire</a></header>`;
}
function footer() {
  return `<footer class="dark"><div class="wrap foot"><div><div class="brand">LAKSANA</div><p>Galle Fort’s oldest jeweller. Four generations of coloured stone mastery.</p></div><div>${eyebrow("Visit")}<p>Galle Fort, Galle, Sri Lanka<br>Every day · 9 AM – 7 PM</p></div><div>${eyebrow("Follow")}<a href="https://www.instagram.com/laksana._">Instagram</a><a href="https://www.facebook.com/laksanajewellery">Facebook</a><a href="mailto:info.laksana@gmail.com">info.laksana@gmail.com</a></div></div><nav class="wrap archive-links" aria-label="Explore the archive"><a href="/boutique">Gold &amp; silver jewellery</a><a href="/gems">Gemstones</a><a href="/inclusions">Gem inclusions</a><a href="/bespoke-gallery">Bespoke gallery</a></nav><div class="wrap footnote">© ${new Date().getFullYear()} Laksana Jewellery</div></footer>`;
}
function intro() {
  return `<div class="intro" aria-hidden="true"><div class="intro__panel intro__panel--top"></div><div class="intro__panel intro__panel--bottom"></div><div class="intro__content"><div class="intro__word">${[..."LAKSANA"].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join("")}</div><div class="intro__rule"></div><div class="intro__sub">Galle Fort · Since 1980</div></div></div>`;
}
function homepage() {
  const collections = Object.entries(categories).map(([key,name],i)=>`<a data-reveal style="--i:${i}" class="group text-center" href="/boutique?cat=${key}"><div class="picture"><img loading="lazy" src="${pieces[[5,15,22,30][i]].photo}" alt="${name}"></div><p class="card-title mt-4 font-serif text-2xl">${name}</p></a>`).join("");
  const facts = [["1980","Established in Galle Fort"],["4","Generations of jewellers"],["GIA","Graduate gemologist in-house"],["100%","Handcrafted in our atelier"]];
  return `${intro()}<section class="hero dark"><img class="hero-bg" src="${pieces[2].photo}" alt="" fetchpriority="high"><div class="shade"></div><div class="hero-light"></div>${[[26,47],[69,32],[78,57],[40,23]].map(([x,y],i)=>`<span class="sparkle" style="left:${x}%;top:${y}%;--d:${i*1.4}s">✦</span>`).join("")}<div class="hero-copy"><p class="eyebrow text-gold soft-in"><span class="desktop">Haute Joaillerie · </span>Galle Fort, Sri Lanka</p><h1 class="hero-word">LAKSANA</h1><div class="since soft-in" style="--d:.8s"><i class="hero-rule"></i>Since 1980<i class="hero-rule"></i></div><div class="mask" style="--d:1.1s"><p>Galle Fort&rsquo;s Oldest Jewellery House.<br>Transforming nature&rsquo;s finest treasures into timeless expressions of beauty and individuality.<br>Hand selected and set in our own atelier within the walls of Galle Fort</p></div><div class="actions soft-in" style="--d:1.4s"><a class="btn-sweep button" href="#heritage">Discover our legacy</a><a class="button gold" href="/boutique">Explore the catalogue</a></div></div><div class="cue soft-in">Scroll<i class="scroll-cue"></i></div></section>
  <section class="dark"><div class="wrap facts">${facts.map(([n,t],i)=>`<div data-reveal style="--i:${i}"><strong>${n}</strong>${eyebrow(t)}</div>`).join("")}</div></section>
  <section class="wrap space"><div class="text-center" data-reveal>${heading("The collections","Explore by piece")}</div><div class="cards">${collections}</div></section>
  <section class="wrap archive-entry" aria-label="Browse collections"><a class="under" href="/boutique?metal=gold">Gold Jewellery</a><a class="under" href="/boutique?metal=sterling-silver">Sterling Silver Jewellery</a><a class="under" href="/gems">Gemstones</a><a class="under" href="/bespoke-gallery">Bespoke Gallery</a></section>
  <section id="heritage" class="warm"><div class="wrap split space"><div class="portrait" data-reveal><img loading="lazy" src="${photos.facade}" alt="The illuminated Laksana storefront at 30 Hospital Street"></div><div data-reveal>${heading("Our story","A legacy spanning four generations")}<p>For over four generations, LAKSANA has proudly stood as Galle Fort's oldest and most cherished jeweller.</p><p>Nestled within this historical city, we've honed the art of crafting unique designs, meticulously handcrafted in our own factory in Galle.</p><p>Our passion extends beyond tradition, as we specialize in crafting bespoke jewellery pieces, tailored to your desires. What truly sets us apart is our expertise as colored stone specialists, adding a vibrant touch to every creation.</p><p>Join us on a journey through time and artistry, where LAKSANA brings history and innovation together in every precious piece we create.</p><a class="under" href="#contact">Visit the atelier</a></div></div></section>
  <section class="wrap space"><div class="row" data-reveal><div>${heading("Signature pieces","Selected for you")}</div><a class="under" href="/boutique">View all jewellery</a></div><div class="cards">${[0,20,13,32].map((n,i)=>card(pieces[n],i)).join("")}</div></section>
  <section class="warm"><div class="wrap space"><div class="row" data-reveal><div>${heading("Loose stones","Gemstones")}</div><a class="under" href="/gems">View all gemstones</a></div><div class="cards">${archiveGems.slice(0,4).map(group=>archiveCard(group.gems[0])).join("")}</div></div></section>
  <section class="wrap space"><div class="row" data-reveal><div>${heading("Custom creations","Bespoke Gallery")}</div><a class="under" href="/bespoke-gallery">View all bespoke pieces</a></div><div class="cards">${archiveBespoke.slice(0,4).map(archiveCard).join("")}</div></section>
  <section class="dark"><div class="wrap split space"><div class="pair" data-reveal><img loading="lazy" src="${photos.gemologist}" alt="Amaan Hussain examining a gemstone"><img loading="lazy" src="${photos.microscope}" alt="Amaan Hussain at a microscope"></div><div data-reveal>${eyebrow("The gemologist")}<blockquote>“Having graduated from the Gemological Institute of America, I bring not only a lifetime of family tradition but the highest standards of gemological education to our work.”</blockquote>${eyebrow("— Amaan Hussain, GIA Graduate Gemologist")}</div></div></section>
  <section id="contact" class="wrap space"><div data-reveal class="text-center">${heading("Visit us","The atelier in Galle Fort")}</div><div class="contact" data-reveal><div>${eyebrow("Location")}<a href="https://maps.app.goo.gl/deM1sDEcGMU9gBZ5A">30 Hospital Street, Galle Fort, Sri Lanka</a></div><div>${eyebrow("WhatsApp")}${["0741900974","0777900170","0767900974"].map(n=>`<a href="https://wa.me/94${n.slice(1)}">${n.slice(0,3)} ${n.slice(3,6)} ${n.slice(6)}</a>`).join("")}</div><div>${eyebrow("Hours")}Every day · 9 AM – 7 PM<br>Friday closed 12 – 1:30 PM</div></div><img class="visit-photo" data-reveal loading="lazy" src="${photos.entrance}" alt="The open entrance to Laksana Jewellery at dusk"></section>${archiveDialog()}`;
}

function detail(p) {
  return `<section class="wrap space"><p class="eyebrow"><a href="/boutique">Catalogue</a> / <a href="/boutique?cat=${p.category}">${categories[p.category]}</a></p><div class="split detail"><button id="enlarge" class="picture" aria-label="Enlarge photograph of ${p.name}"><img src="${p.photo}" alt="${p.name}"><small>Click to enlarge</small></button><div>${eyebrow(p.stone)}<h1>${p.name}</h1><p>Handcrafted in our Galle Fort atelier. Contact our gemologist for details about this piece.</p><dl><dt>Gemstone</dt><dd>${p.stone}</dd><dt>Origin</dt><dd>Galle Fort, Sri Lanka</dd></dl><a class="button gold" href="${whatsApp("Hello, I'm interested in the "+p.name)}">Enquire on WhatsApp</a></div></div><dialog><button id="close" aria-label="Close enlarged photo">×</button><img src="${p.photo}" alt="${p.name}"></dialog><h2>You may also love</h2><div class="cards">${pieces.filter(other=>other!==p && other.category===p.category).slice(0,4).map(card).join("")}</div></section>`;
}
const path = location.pathname.replace(/\/$/, "") || "/";
const gemsPage = path === "/gems" || (path === "/collection" && /^#gems(?:-|$)/.test(location.hash));
const bespokePage = path === "/bespoke-gallery";
const id = path.split("/")[2];
const product = path.startsWith("/boutique/") ? pieces.find(piece => piece.id === id) : undefined;
const content = home ? homepage() : gemsPage ? fullGems() : bespokePage ? fullBespoke() :
  product ? detail(product) : !id ? fullJewellery() :
  '<section class="wrap space"><h1>Piece unavailable</h1><a href="/boutique">Return to the catalogue</a></section>';
document.documentElement.classList.add("js");
try {
  if (!home || sessionStorage.getItem("laksana-intro")) document.documentElement.classList.add("no-intro");
  if (home) sessionStorage.setItem("laksana-intro", "seen");
} catch {
  document.documentElement.classList.add("no-intro");
}
document.querySelector("#root").innerHTML = header() + "<main>"+content+"</main>" + footer();
document.title = (home ? "Fine Jewellery, Galle Fort since 1980" : gemsPage ? "Gemstones" : bespokePage ? "Bespoke Gallery" : product?.name || "Jewellery Catalogue") + " | LAKSANA";
function reveal() {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  }));
  document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(node => observer.observe(node));
}
reveal();
function updateHeader(){ document.querySelector("header").classList.toggle("solid", !home || scrollY>40); }
updateHeader();
addEventListener("scroll",updateHeader,{passive:true});
if (location.hash) requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
document.querySelector("#enlarge")?.addEventListener("click",()=>document.querySelector("dialog").showModal());
document.querySelector("#close")?.addEventListener("click",()=>document.querySelector("dialog").close());

bindArchiveDialog();
