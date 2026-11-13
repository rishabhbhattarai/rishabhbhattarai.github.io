/**
 * skills.js
 * Renders the "Technical & Professional Skills" section from data/skills.json.
 * - `tools` render in array order (left to right) into the logo row.
 * - `professional` renders as columns; each column's `skills` render in
 *   array order (top to bottom). No sorting — array order IS display order.
 *
 * Requires content-loader.js to be loaded first.
 */

(function () {
  'use strict';

  const LOGOS_CONTAINER_ID = 'logo-container';
  const SKILLS_CONTAINER_ID = 'professional-skills';
  const DATA_PATH = 'data/skills.json';

  /** Sanitise a height value for inline CSS. Falls back to '50px'. */
  function safeHeight(h) {
    if (typeof h !== 'string') return '50px';
    return /^\d+(\.\d+)?(px|em|rem|%)$/.test(h) ? h : '50px';
  }

  /** Single tool logo — same markup and inline styles as the current HTML. */
  function renderLogo(tool) {
    return `
      <div class="logo-item" style="flex: 0 0 auto;">
        <img src="${esc(tool.image)}" alt="${esc(tool.name)}" style="height: ${safeHeight(tool.height)}; width: auto; filter: brightness(0.9);">
      </div>
    `.trim();
  }

  /**
   * One professional skill bullet.
   * The last item in each column drops its bottom margin/border/padding —
   * exactly as in the current hardcoded HTML.
   */
  function renderSkillItem(skill, isLast) {
    const style = isLast
      ? 'margin-bottom: 0; position: relative; padding-left: 1.8em; white-space: nowrap;'
      : 'margin-bottom: 1.2em; padding-bottom: 1.2em; border-bottom: 1px solid rgba(144, 144, 144, 0.15); position: relative; padding-left: 1.8em; white-space: nowrap;';
    return `
      <li style="${style}">
        <span style="color: #6bd4c8; font-weight: bold; position: absolute; left: 0;">▸</span>
        ${esc(skill.name)}
      </li>
    `.trim();
  }

  /** One column of professional skills. */
  function renderColumn(column) {
    const skills = Array.isArray(column.skills)
      ? column.skills.filter(s => s && s.visible !== false)
      : [];
    const items = skills.map((s, i) => renderSkillItem(s, i === skills.length - 1));
    return `
      <div class="skills-column">
        <ul class="skills-list" style="list-style: none; padding-left: 0; margin: 0;">
          ${items.join('\n')}
        </ul>
      </div>
    `.trim();
  }

  async function init() {
    const data = await loadJSON(DATA_PATH);
    if (!data) {
      console.warn('[skills] No data; section left empty.');
      return;
    }

    if (Array.isArray(data.tools)) {
      const tools = data.tools.filter(t => t && t.visible !== false);
      mount(LOGOS_CONTAINER_ID, tools.map(renderLogo).join('\n'));
    }

    if (Array.isArray(data.professional)) {
      mount(SKILLS_CONTAINER_ID, data.professional.map(renderColumn).join('\n'));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();