/**
 * writing.js
 * Renders the "Articles & Insights" grid from data/writing.json.
 * Highest `order` appears first (same rule as projects).
 *
 * Requires content-loader.js to be loaded first.
 */

(function () {
  'use strict';

  const CONTAINER_ID = 'articles-grid';
  const DATA_PATH = 'data/writing.json';

  /** Sort by `order`, DESCENDING (highest first). */
  function sortNewestFirst(items) {
    return items.slice().sort((a, b) => {
      const oa = Number.isFinite(a.order) ? a.order : -Infinity;
      const ob = Number.isFinite(b.order) ? b.order : -Infinity;
      return ob - oa;
    });
  }

  /**
   * Single article card — same markup and inline styles as the current HTML.
   * The card is the whole <a>, so clicking anywhere opens the article.
   */
  function renderCard(article) {
    const imgTag = article.image
      ? `<img src="${esc(article.image)}" alt="${esc(article.imageAlt || article.title)}"
             style="width: 100%; height: 140px; object-fit: cover; display: block;">`
      : '';
    return `
      <a href="${esc(article.url)}"
         class="article-card"
         target="_blank"
         style="background-color: rgba(255, 255, 255, 0.05); border-radius: 12px; overflow: hidden; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3); transition: transform 0.3s ease, box-shadow 0.3s ease; border: solid 1px rgba(255, 255, 255, 0.1); display: flex; flex-direction: column; cursor: pointer; text-decoration: none; font-family: 'Source Sans Pro', Helvetica, sans-serif;">
        ${imgTag}
        <div class="article-content" style="padding: 1em; display: flex; flex-direction: column; flex-grow: 1;">
          <h3 style="font-size: 0.9em; margin-bottom: 0.5em; color: #fff; line-height: 1.3em; font-weight: 600; font-family: 'Source Sans Pro', Helvetica, sans-serif;">
            ${esc(article.title)}
          </h3>
        </div>
      </a>
    `.trim();
  }

  async function init() {
    const data = await loadJSON(DATA_PATH);
    if (!data || !Array.isArray(data.articles)) {
      console.warn('[writing] No usable data; section left empty.');
      return;
    }
    const visible = onlyVisible(data.articles);
    const ordered = sortNewestFirst(visible);
    mount(CONTAINER_ID, ordered.map(renderCard).join('\n'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();