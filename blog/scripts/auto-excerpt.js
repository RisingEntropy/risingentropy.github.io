'use strict';
// Show a short excerpt on index pages for posts without <!-- more -->,
// instead of rendering every full post on the home page.
// Text is stripped of markup and truncated; KaTeX formulas are kept rendered.
const MATH = /<section><eqn>[\s\S]*?<\/eqn><\/section>|<eqn>[\s\S]*?<\/eqn>|<eq>[\s\S]*?<\/eq>/g;
const MATH_WEIGHT = 8; // how many characters a formula counts as toward the limit

hexo.extend.filter.register('after_post_render', function (data) {
  const limit = (this.theme.config && this.theme.config.auto_excerpt) || 0;
  if (!limit || data.layout !== 'post' || (data.excerpt && data.excerpt.length)) return data;

  const formulas = [];
  const text = data.content
    .replace(MATH, m => {
      const display = m.startsWith('<section>');
      formulas.push(display ? '<span class="excerpt-display-math">' + m.replace(/^<section>|<\/section>$/g, '') + '</span>' : m);
      return '\u0000' + (formulas.length - 1) + '\u0000';
    })
    .replace(/<(script|style|pre|figure)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // split into plain-text pieces and formula tokens, then truncate by weighted length
  const parts = text.split(/\u0000(\d+)\u0000/);
  let out = '';
  let used = 0;
  let truncated = false;
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 1) {
      if (used + MATH_WEIGHT > limit) { truncated = true; break; }
      out += formulas[Number(parts[i])];
      used += MATH_WEIGHT;
    } else {
      const piece = parts[i];
      const room = limit - used;
      const escaped = s => s.replace(/&(?![a-z#0-9]+;)/gi, '&amp;').replace(/</g, '&lt;');
      if (piece.length > room) { out += escaped(piece.slice(0, room)); truncated = true; break; }
      out += escaped(piece);
      used += piece.length;
    }
  }
  if (truncated) out += '…';
  data.excerpt = '<div class="auto-excerpt">' + out + '</div>';
  return data;
});
