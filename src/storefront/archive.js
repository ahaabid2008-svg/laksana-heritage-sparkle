import { jewelleryByMetal } from "./jewellery.js";
import { gemCategories } from "./gemstones.js";
import { bespokeItems } from "./bespoke.js";

const categories = { rings: "Rings", earrings: "Earrings", necklaces: "Necklaces", bracelets: "Bracelets & Bangles" };
const eyebrow = text => `<p class="eyebrow text-accent">${text}</p>`;
const whatsApp = message => "https://wa.me/94741900974?text=" + encodeURIComponent(message);

const archiveSlug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
const archiveEscape = value => String(value).replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[c]);
const archiveJewels = jewelleryByMetal.flatMap(metal => metal.categories.flatMap(category =>
  category.pieces.map((piece, index) => ({
    ...piece, metal: metal.metal, category: category.category,
    id: metal.id + "-" + archiveSlug(category.category) + "-" + (index + 1)
  }))
));
const archiveGems = gemCategories.map(group => ({
  ...group, gems: group.gems.map((gem, index) => ({ ...gem, id: "gem-" + archiveSlug(group.category) + "-" + (index + 1) }))
}));
const archiveBespoke = bespokeItems.map((piece, index) => ({ ...piece, id: "bespoke-" + (index + 1) }));
const archiveItems = new Map([...archiveJewels, ...archiveGems.flatMap(group => group.gems), ...archiveBespoke].map(piece => [piece.id, piece]));

function archiveCard(piece) {
  const photo = [piece.src].flat()[0];
  const name = archiveEscape(piece.name);
  return '<article data-reveal><button type="button" class="archive-card group" data-piece="' + piece.id +
    '"><div class="picture"><img loading="lazy" src="' + archiveEscape(photo) + '" alt="' + name +
    '"></div><div class="card-copy">' + (piece.metal ? eyebrow(piece.metal) : "") + '<h3>' + name +
    '</h3><p>' + archiveEscape(piece.desc) + '</p></div></button></article>';
}
function archiveBanner(label, title, subtitle) {
  return '<section class="dark shop-banner">' + eyebrow(label) + '<h1>' + title + '</h1><p>' + subtitle + '</p></section>';
}
function archiveBlock(id, title, pieces) {
  return '<section id="' + id + '" class="archive-group"><h2>' + title + '</h2><div class="cards">' +
    pieces.map(archiveCard).join("") + '</div></section>';
}
function archiveTabs(options, selected, link, label) {
  return '<nav class="filters archive-filters" aria-label="' + label + '">' + options.map(([value, name]) =>
    '<a aria-current="' + (value === selected ? 'page' : 'false') + '" href="' + archiveEscape(link(value)) + '">' + name + '</a>'
  ).join("") + '</nav>';
}
function fullJewellery() {
  const query = new URLSearchParams(location.search);
  const metalChoices = [["", "All metals"], ...jewelleryByMetal.map(group => [archiveSlug(group.metal), group.metal])];
  const categoryChoices = [["", "All jewellery"], ...Object.entries(categories)];
  const legacyHash = location.hash.slice(1);
  const legacyMetal = jewelleryByMetal.find(group => legacyHash === group.id || legacyHash.startsWith(group.id + "-"));
  const requestedMetal = query.get("metal") ?? (legacyMetal ? archiveSlug(legacyMetal.metal) : "");
  const metal = metalChoices.some(([key]) => key === requestedMetal) ? requestedMetal : "";
  const cat = Object.hasOwn(categories, query.get("cat")) ? query.get("cat") : "";
  const filtered = archiveJewels.filter(piece => {
    const pieceCategory = archiveSlug(piece.category);
    return (!metal || archiveSlug(piece.metal) === metal) &&
      (!cat || pieceCategory === cat || (cat === "bracelets" && pieceCategory === "bangles"));
  });
  function link(filter, category) {
    const params = new URLSearchParams();
    if (filter) params.set("metal", filter);
    if (category) params.set("cat", category);
    return "/boutique" + (params.size ? "?" + params : "");
  }
  const sections = jewelleryByMetal.map(group => {
    const pieces = filtered.filter(piece => piece.metal === group.metal);
    if (!pieces.length) return "";
    return '<section id="' + group.id + '" class="archive-metal"><h2>' + group.metal + '</h2>' +
      group.categories.map(category => {
        const matching = pieces.filter(piece => piece.category === category.category);
        return matching.length ? archiveBlock(group.id + "-" + archiveSlug(category.category), category.category, matching) : "";
      }).join("") + '</section>';
  }).join("");
  return archiveBanner("The catalogue", "Jewellery", "Explore gold and sterling silver jewellery from Laksana.") +
    '<section class="wrap space" id="jewellery">' + archiveTabs(metalChoices, metal, value => link(value, cat), "Metal") +
    archiveTabs(categoryChoices, cat, value => link(metal, value), "Jewellery type") +
    '<p class="archive-count">' + filtered.length + ' pieces</p>' + sections + '</section>' + archiveDialog();
}
function fullGems() {
  const requested = new URLSearchParams(location.search).get("type") || "";
  const groups = [["", "All gemstones"], ...archiveGems.map(group => [archiveSlug(group.category), group.category])];
  const type = groups.some(([key]) => key === requested) ? requested : "";
  const matching = archiveGems.filter(group => !type || archiveSlug(group.category) === type);
  return archiveBanner("The collection", "Gemstones", "Explore Laksana’s collection of loose gemstones.") +
    '<section class="wrap space" id="gems">' +
    archiveTabs(groups, type, value => "/gems" + (value ? "?type=" + value : ""), "Gemstone type") +
    '<p class="archive-count">' + matching.reduce((sum, group) => sum + group.gems.length, 0) + ' gemstones</p>' +
    matching.map(group => archiveBlock("gems-" + archiveSlug(group.category), group.category, group.gems)).join("") +
    '</section>' + archiveDialog();
}
function fullBespoke() {
  return archiveBanner("Custom creations", "Bespoke Gallery", "Explore jewellery designed and handcrafted to commission in Galle Fort.") +
    '<section class="wrap space"><div data-reveal><h2>Bespoke commissions</h2>' +
    '<p>Contact Laksana to discuss the gemstone, setting, and design for your piece.</p>' +
    '<a class="button gold" href="' + whatsApp("Hello, I would like to discuss a bespoke commission.") + '">Discuss a bespoke piece</a></div>' +
    archiveBlock("bespoke-pieces", "Past commissions", archiveBespoke) + '</section>' + archiveDialog();
}
export function archiveDialog() {
  return '<dialog id="archive-dialog" class="archive-dialog" aria-labelledby="archive-name"><button id="archive-close" aria-label="Close">×</button>' +
    '<div class="archive-dialog-photo"><img alt=""></div><div class="archive-dialog-copy"><h2 id="archive-name"></h2>' +
    '<p id="archive-description"></p><div id="archive-photos" aria-label="Piece photographs"></div>' +
    '<a class="button gold" id="archive-enquire">Enquire on WhatsApp</a></div></dialog>';
}
function bindArchiveDialog() {
  const dialog = document.querySelector("#archive-dialog");
  if (!dialog) return;
  dialog.querySelector("#archive-close").addEventListener("click", () => dialog.close());
  document.querySelector("main").addEventListener("click", event => {
    const trigger = event.target.closest("[data-piece]");
    if (!trigger) return;
    const piece = archiveItems.get(trigger.dataset.piece);
    const image = dialog.querySelector("img");
    const images = [piece.src].flat();
    image.src = images[0];
    image.alt = piece.name;
    dialog.querySelector("#archive-name").textContent = piece.name;
    dialog.querySelector("#archive-description").textContent = piece.desc;
    dialog.querySelector("#archive-enquire").href = whatsApp("Hello, I'm interested in " + piece.name + ".");
    const choices = dialog.querySelector("#archive-photos");
    choices.replaceChildren(...(images.length > 1 ? images.map((photo, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Photo " + (index + 1);
      button.addEventListener("click", () => { image.src = photo; });
      return button;
    }) : []));
    dialog.showModal();
  });
}

export { categories, eyebrow, whatsApp, archiveCard, archiveBespoke, archiveGems, fullJewellery, fullGems, fullBespoke, bindArchiveDialog };
