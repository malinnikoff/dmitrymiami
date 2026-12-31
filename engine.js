/* Мини-движок: рисует шаблон из <template id="tpl"> по данным из renderVals() */
(function () {
  const EXPR = /\{\{\s*([^}]*?)\s*\}\}/g;
  const FULL = /^\s*\{\{\s*([^}]*?)\s*\}\}\s*$/;
  function lookup(path, scope) {
    const parts = path.split('.');
    let cur = scope[parts[0]];
    for (let i = 1; i < parts.length; i++) { if (cur == null) return undefined; cur = cur[parts[i]]; }
    return cur;
  }
  function evalPath(expr, scope) {
    expr = expr.trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (expr.charAt(0) === '!') return !lookup(expr.slice(1).trim(), scope);
    return lookup(expr, scope);
  }
  function interpolate(str, scope) {
    return str.replace(EXPR, (m, e) => { const v = evalPath(e, scope); return v == null || v === false ? '' : String(v); });
  }
  function renderNodes(parent, scope, out) {
    for (let n = parent.firstChild; n; n = n.nextSibling) renderNode(n, scope, out);
  }
  function renderNode(node, scope, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(node.nodeValue.indexOf('{{') < 0 ? node.nodeValue : interpolate(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.localName;
    if (tag === 'sc-if') {
      const m = FULL.exec(node.getAttribute('value') || '');
      if (m && evalPath(m[1], scope)) renderNodes(node, scope, out);
      return;
    }
    if (tag === 'sc-for') {
      const m = FULL.exec(node.getAttribute('list') || '');
      const list = m ? evalPath(m[1], scope) : null;
      const as = node.getAttribute('as') || 'item';
      if (Array.isArray(list)) list.forEach((item) => { const s = Object.create(scope); s[as] = item; renderNodes(node, s, out); });
      return;
    }
    const el = node.namespaceURI && node.namespaceURI !== 'http://www.w3.org/1999/xhtml'
      ? document.createElementNS(node.namespaceURI, tag) : document.createElement(tag);
    for (let i = 0; i < node.attributes.length; i++) {
      const a = node.attributes[i];
      const name = a.name; const val = a.value;
      if (val.indexOf('{{') < 0) { el.setAttribute(name, val); continue; }
      const full = FULL.exec(val);
      if (full) {
        const v = evalPath(full[1], scope);
        if (name.slice(0, 2) === 'on' && typeof v === 'function') { el.addEventListener(name.slice(2), v); continue; }
        if (name === 'checked') { el.checked = !!v; if (v) el.setAttribute('checked', ''); continue; }
        if (name.indexOf('aria-') === 0) { el.setAttribute(name, String(!!v)); continue; }
        if (v == null || v === false) continue;
        el.setAttribute(name, v === true ? '' : String(v));
      } else el.setAttribute(name, interpolate(val, scope));
    }
    renderNodes(node, scope, el);
    out.appendChild(el);
  }
  class DCLogic {
    constructor() { this.state = {}; this._q = false; }
    setState(patch) { Object.assign(this.state, patch); this._schedule(); }
    _schedule() { if (this._q) return; this._q = true; Promise.resolve().then(() => { this._q = false; this._paint(); }); }
  }
  window.DCLogic = DCLogic;
  window.__dcRender = function (tpl, vals, root) {
    const frag = document.createDocumentFragment();
    renderNodes(tpl.content, vals, frag);
    root.replaceChildren(frag);
  };
})();
