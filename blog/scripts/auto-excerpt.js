'use strict';
// Show a short plain-text excerpt on index pages for posts without <!-- more -->,
// instead of rendering every full post on the home page.
hexo.extend.filter.register('after_post_render', function (data) {
  const limit = (this.theme.config && this.theme.config.auto_excerpt) || 0;
  if (!limit || data.layout !== 'post' || (data.excerpt && data.excerpt.length)) return data;
  let text = data.content
    .replace(/<span class="katex[\s\S]*?<\/annotation><\/semantics><\/math><\/span>/g, ' ')
    .replace(/<(script|style|pre|figure)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length > limit) text = text.slice(0, limit) + '…';
  data.excerpt = '<p>' + text.replace(/&(?![a-z#0-9]+;)/gi, '&amp;').replace(/</g, '&lt;') + '</p>';
  return data;
});
