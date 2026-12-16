/**
 * Turns the plain text the client types into a Sheet cell into safe HTML.
 *   blank line   → new paragraph
 *   "- " or "• " → bullet list item
 *   "## "        → subheading
 * Everything is HTML-escaped; no other markup is recognised.
 */
const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function plainTextToHtml(text: string, headingClass = 'heading-3'): string {
  const out: string[] = [];
  let list: string[] = [];
  let para: string[] = [];
  const flushList = () => { if (list.length) out.push(`<ul>${list.map((l) => `<li>${l}</li>`).join('')}</ul>`); list = []; };
  const flushPara = () => { if (para.length) out.push(`<p>${para.join(' ')}</p>`); para = []; };

  for (const raw of text.replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.trim();
    if (!line) { flushList(); flushPara(); continue; }
    const bullet = line.match(/^[-•*]\s+(.*)$/);
    const heading = line.match(/^#{1,3}\s+(.*)$/);
    if (bullet) { flushPara(); list.push(escape(bullet[1])); }
    else if (heading) { flushList(); flushPara(); out.push(`<h4 class="${headingClass}">${escape(heading[1])}</h4>`); }
    else { flushList(); para.push(escape(line)); }
  }
  flushList();
  flushPara();
  return out.join('');
}
