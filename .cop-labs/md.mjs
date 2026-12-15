// Mini Markdown partagé par les générateurs PDF de Copilot avancé (guide.mjs, tp6.mjs).
// ─── Mini Markdown (titres, listes imbriquées, blocs de code, tableaux, `code`, **gras**) ──
export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const inline = (s) => {
  const parts = s.split(/(`[^`]+`)/g);
  return parts
    .map((p) =>
      p.startsWith('`') && p.endsWith('`') && p.length > 1
        ? `<code>${esc(p.slice(1, -1))}</code>`
        : esc(p)
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/(^|[\s(«])\*([^*\s][^*]*?)\*(?=[\s).,;:!?»]|$)/g, '$1<em>$2</em>'),
    )
    .join('');
};

export function md(src) {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  const isItem = (l) => /^(\s*)(-|\d+\.) /.test(l);
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) {
      i++;
      continue;
    }
    const fence = l.match(/^(\s*)```(\w*)/);
    if (fence) {
      const ind = fence[1].length;
      const buf = [];
      i++;
      while (i < lines.length && !/^\s*```/.test(lines[i])) buf.push(lines[i++].slice(ind));
      i++;
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      out.push(
        `<table><thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${body
          .map((r) => `<tr>${r.map((c) => `<td>${c === '☐' ? '<span class="box"></span>' : inline(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`,
      );
      continue;
    }
    const h = l.match(/^(#{1,4}) (.+)/);
    if (h) {
      out.push(`<h${h[1].length + 1}>${inline(h[2])}</h${h[1].length + 1}>`);
      i++;
      continue;
    }
    if (isItem(l)) {
      const ordered = /^\s*\d+\. /.test(l);
      const items = [];
      while (i < lines.length) {
        // A blank line between two items of the same list does not end it.
        if (!lines[i].trim()) {
          let j = i;
          while (j < lines.length && !lines[j].trim()) j++;
          if (j < lines.length && /^(-|\d+\.) /.test(lines[j]) && /^\d+\. /.test(lines[j]) === ordered) {
            i = j;
            continue;
          }
          break;
        }
        const m = lines[i].match(/^(\s*)(-|\d+\.) (.*)/);
        if (!m || m[1].length > 0) break;
        const body = [m[3]];
        i++;
        while (i < lines.length && (lines[i].startsWith('   ') || (!lines[i].trim() && i + 1 < lines.length && lines[i + 1].startsWith('   ')))) {
          body.push(lines[i].replace(/^ {3}/, ''));
          i++;
        }
        items.push(body.join('\n'));
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map((it) => `<li><div>${md(it).replace(/^<p>([\s\S]*?)<\/p>/, '$1')}</div></li>`).join('')}</${tag}>`);
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !isItem(lines[i]) && !/^(#|\||\s*```)/.test(lines[i])) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out.join('\n');
}

// Sections « ## Titre » ; une ligne « ## » à l’intérieur d’un bloc de code ne compte pas.
export const sections = (src) => {
  const map = {};
  let cur = null;
  let fence = false;
  for (const l of src.split('\n')) {
    if (/^\s*```/.test(l)) fence = !fence;
    const h = !fence && l.match(/^## (.+)$/);
    if (h) map[(cur = h[1].trim())] = [];
    else if (cur) map[cur].push(l);
  }
  for (const k of Object.keys(map)) map[k] = map[k].join('\n').trim();
  return map;
};


// Cases à cocher (« ☐ » en tête d’item) et touches <kbd> autorisées dans le texte.
export const html2 = (s) =>
  md(s)
    .replace(/<li><div>☐ /g, '<li><span class="box"></span><div>')
    .replace(/&lt;(\/?)kbd&gt;/g, '<$1kbd>');
