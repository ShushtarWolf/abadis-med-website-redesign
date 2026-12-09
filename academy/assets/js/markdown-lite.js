/** Minimal markdown → HTML (headings, lists, paragraphs). No external deps. */
window.AbadisMarkdownLite = function mdLite(src) {
  if (!src) return '';
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  let html = '';
  let inUl = false;
  let inOl = false;
  const closeLists = () => {
    if (inUl) { html += '</ul>'; inUl = false; }
    if (inOl) { html += '</ol>'; inOl = false; }
  };
  for (const line of lines) {
    const t = line.trim();
    if (!t) { closeLists(); continue; }
    if (t.startsWith('### ')) { closeLists(); html += `<h3>${esc(t.slice(4))}</h3>`; continue; }
    if (t.startsWith('## ')) { closeLists(); html += `<h2>${esc(t.slice(3))}</h2>`; continue; }
    if (t.startsWith('# ')) { closeLists(); html += `<h2>${esc(t.slice(2))}</h2>`; continue; }
    if (/^[-*]\s+/.test(t)) {
      if (!inUl) { closeLists(); html += '<ul>'; inUl = true; }
      html += `<li>${inline(t.replace(/^[-*]\s+/, ''))}</li>`;
      continue;
    }
    if (/^\d+\.\s+/.test(t)) {
      if (!inOl) { closeLists(); html += '<ol>'; inOl = true; }
      html += `<li>${inline(t.replace(/^\d+\.\s+/, ''))}</li>`;
      continue;
    }
    closeLists();
    html += `<p>${inline(t)}</p>`;
  }
  closeLists();
  return html;
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function inline(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}