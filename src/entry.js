const path = location.pathname.replace(/\/$/, "") || "/";
if (["/", "/collection", "/gems", "/bespoke-gallery"].includes(path) || /^\/boutique(\/|$)/.test(path)) {
  import("./storefront/shop.js");
} else {
  import("./main.tsx");
}
