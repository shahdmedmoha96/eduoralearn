/** Arabic mode only: swaps known English UI strings, including ones React renders later. */
import raw from './ar-dictionary.txt?raw';

const clean = (s) => s.replace(/’/g, "'").replace(/\s+/g, ' ').trim();
const dict = new Map(raw.trim().split('\n').map((line) => line.split('~')).map(([en, ar]) => [clean(en), ar]));
const ATTRS = ['placeholder', 'aria-label', 'title'];

const text = (node) => {
  if (node.parentElement?.closest('script,style,textarea')) return;
  const hit = dict.get(clean(node.nodeValue));
  if (hit) node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), () => hit);
};
const attrs = (el) => ATTRS.forEach((a) => {
  const hit = el.hasAttribute(a) && dict.get(clean(el.getAttribute(a)));
  if (hit) el.setAttribute(a, hit);
});
const walk = (root) => {
  if (root.nodeType === 3) return text(root);
  if (root.nodeType !== 1) return undefined;
  attrs(root);
  root.childNodes.forEach(walk);
  return undefined;
};

export function startArabic() {
  walk(document.body);
  new MutationObserver((changes) => changes.forEach((c) => {
    if (c.type === 'childList') c.addedNodes.forEach(walk);
    else if (c.type === 'characterData') text(c.target);
    else attrs(c.target);
  })).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}
