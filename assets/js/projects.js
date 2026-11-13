/**
 * projects.js
 * Renders the Featured Projects grid and the category filter buttons
 * from data/projects.json.
 *
 * Requires content-loader.js to be loaded first.
 */

(function () {
  'use strict';

  const CONTAINER_ID = 'projects-grid';
  const FILTERS_CONTAINER_ID = 'filter-buttons-container';
  const DATA_PATH = 'data/projects.json';

  /** Sort projects by `order`, DESCENDING (highest first). */
  function sortNewestFirst(projects) {
    return projects.slice().sort((a, b) => {
      const oa = Number.isFinite(a.order) ? a.order : -Infinity;
      const ob = Number.isFinite(b.order) ? b.order : -Infinity;
      return ob - oa;
    });
  }

  /** Build a single project card — identical markup to the current HTML. */
  function renderCard(project) {
    const href = project.live || project.github || '#';
    const imgTag = project.image
      ? `<img src="${esc(project.image)}" alt="${esc(project.imageAlt || project.title)}">`
      : '';
    return `
      <a href="${esc(href)}" class="project-card" data-category="${esc(project.category)}" target="_blank">
        ${imgTag}
        <div class="project-content">
          <h3>${esc(project.title)}</h3>
          <p>${esc(project.description)}</p>
          <span class="project-category">${esc(project.categoryLabel || project.category)}</span>
        </div>
      </a>
    `.trim();
  }

  /** Build the filter buttons markup from the `filters` array. */
  function renderFilters(filters) {
    return filters.map(f =>
      `<button class="filter-btn${f.active ? ' active' : ''}" data-filter="${esc(f.value)}">${esc(f.label)}</button>`
    ).join('\n');
  }

  /** Show/hide cards based on the selected filter value. */
  function applyFilter(filterValue, grid) {
    let visibleCount = 0;
    grid.querySelectorAll('.project-card').forEach(card => {
      const match = filterValue === 'all' || card.getAttribute('data-category') === filterValue;
      card.style.display = match ? 'flex' : 'none';
      if (match) visibleCount++;
    });

    let msg = grid.querySelector('.no-results');
    if (visibleCount === 0) {
      if (!msg) {
        msg = document.createElement('div');
        msg.className = 'no-results';
        msg.textContent = 'No projects found for this category.';
        grid.appendChild(msg);
      }
    } else if (msg) {
      msg.remove();
    }
  }

  /** Attach click handlers to the (already-rendered) filter buttons. */
  function initFilters(grid) {
    const buttons = document.querySelectorAll('.filter-btn');
    if (buttons.length === 0) return;

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        button.classList.add('active');
        applyFilter(button.getAttribute('data-filter'), grid);
      });
    });
  }

  async function init() {
    const data = await loadJSON(DATA_PATH);
    if (!data || !Array.isArray(data.projects)) {
      console.warn('[projects] No usable data; section left empty.');
      return;
    }

    // 1. Render filter buttons
    const filters = Array.isArray(data.filters) && data.filters.length > 0
      ? data.filters
      : [{ value: 'all', label: 'All', active: true }];
    mount(FILTERS_CONTAINER_ID, renderFilters(filters));

    // 2. Render project cards
    const visible = onlyVisible(data.projects);
    const ordered = sortNewestFirst(visible);
    const html = ordered.map(renderCard).join('\n');

    const grid = document.getElementById(CONTAINER_ID);
    if (!mount(CONTAINER_ID, html) || !grid) return;

    // 3. Wire up filters and apply the initially active one
    initFilters(grid);
    const activeBtn = document.querySelector('.filter-btn.active');
    if (activeBtn) {
      applyFilter(activeBtn.getAttribute('data-filter'), grid);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();