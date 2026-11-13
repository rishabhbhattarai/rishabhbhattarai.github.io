/**
 * certifications.js
 * Renders the "Badges and Certificates" section from data/certifications.json.
 * - Badges go into a 3-column grid; missing cells in the final row are
 *   auto-padded with empty placeholder cells (no manual padding needed).
 * - Certificates go into the bulleted list.
 *
 * Requires content-loader.js to be loaded first.
 */

(function () {
  'use strict';

  const BADGES_CONTAINER_ID = 'badges-grid';
  const CERTS_CONTAINER_ID = 'certificates-list';
  const DATA_PATH = 'data/certifications.json';
  const GRID_COLUMNS = 3;

  /** Sort by `order`, DESCENDING (highest first = top of list). */
  function sortNewestFirst(items) {
    return items.slice().sort((a, b) => {
      const oa = Number.isFinite(a.order) ? a.order : -Infinity;
      const ob = Number.isFinite(b.order) ? b.order : -Infinity;
      return ob - oa;
    });
  }

  /** Single badge cell — same markup and attributes as the current HTML. */
  function renderBadge(badge) {
    return `
      <div class="badge-item" title="${esc(badge.name)}">
        <img src="${esc(badge.image)}" alt="${esc(badge.name)}">
      </div>
    `.trim();
  }

  /** Invisible padding cell to complete a row. */
  function renderEmptyBadge() {
    return '<div class="badge-item empty"></div>';
  }

  /** Single certificate line — same markup as `<li><strong>Name</strong> | Issuer</li>`. */
  function renderCertificate(cert) {
    return `<li><strong>${esc(cert.name)}</strong> | ${esc(cert.issuer)}</li>`;
  }

  /** Render all badges, padded to complete the final 3-column row. */
  function renderBadges(badges) {
    const visible = sortNewestFirst(onlyVisible(badges));
    const cells = visible.map(renderBadge);
    const padding = (GRID_COLUMNS - (visible.length % GRID_COLUMNS)) % GRID_COLUMNS;
    for (let i = 0; i < padding; i++) cells.push(renderEmptyBadge());
    return cells.join('\n');
  }

  /** Render all certificates. */
  function renderCertificates(certs) {
    return sortNewestFirst(onlyVisible(certs)).map(renderCertificate).join('\n');
  }

  async function init() {
    const data = await loadJSON(DATA_PATH);
    if (!data) {
      console.warn('[certifications] No data; section left empty.');
      return;
    }
    if (Array.isArray(data.badges)) {
      mount(BADGES_CONTAINER_ID, renderBadges(data.badges));
    }
    if (Array.isArray(data.certificates)) {
      mount(CERTS_CONTAINER_ID, renderCertificates(data.certificates));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();