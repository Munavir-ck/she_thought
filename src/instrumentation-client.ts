// Some browser extensions annotate SSR markup before React hydrates, even
// Next's metadata wrapper. Set aside only the observed extension markers
// during hydration, then restore them. Keep genuine React warnings enabled.
const markers = new Map<Element, Map<string, string>>();
function detach(el: Element, name: string) {
  if (name !== "bis_skin_checked" && name !== "bis_register" &&
      !(el === document.body && /^__processed_[0-9a-f-]{36}__$/i.test(name))) return;
  const value = el.getAttribute(name);
  if (value === null) return;
  if (!markers.has(el)) markers.set(el, new Map());
  markers.get(el)!.set(name, value);
  el.removeAttribute(name);
}
function scan() {
  document.querySelectorAll("[bis_skin_checked]").forEach(el => detach(el, "bis_skin_checked"));
  document.body?.getAttributeNames().forEach(name => detach(document.body, name));
}
const observer = new MutationObserver(records => {
  for (const {target, attributeName} of records) {
    if (target instanceof Element && attributeName) detach(target, attributeName);
  }
});
scan();
observer.observe(document.documentElement, { attributes: true, subtree: true });
window.addEventListener("favora:mounted", () => {
  observer.disconnect();
  markers.forEach((attrs, el) => {
    attrs.forEach((value, name) => {
      if (el.isConnected && !el.hasAttribute(name)) el.setAttribute(name, value);
    });
  });
  markers.clear();
}, { once: true });
