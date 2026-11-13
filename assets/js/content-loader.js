/**
 * content-loader.js
 * Core utilities for loading JSON content into the portfolio.
 * Vanilla JavaScript. No build step. No dependencies.
 * Designed to work on GitHub Pages at any subpath.
 */

/**
 * Resolve a relative path against the site root.
 * `document.baseURI` correctly reflects the GitHub Pages URL
 * (e.g. https://rishabhbhattarai.github.io/), so paths like
 * "data/projects.json" resolve without hardcoded leading slashes.
 */
function resolvePath(path) {
  return new URL(path, document.baseURI).href;
}

/**
 * Fetch and parse a JSON file.
 * Returns the parsed data on success, or `null` on any failure.
 * Logging to the console is intentional: one broken file should
 * never crash the rest of the page.
 */
async function loadJSON(path) {
  try {
    const url = resolvePath(path);
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (err) {
    console.error(`[content-loader] Could not load "${path}":`, err);
    return null;
  }
}

/**
 * Escape a value for safe insertion into HTML.
 * Prevents stray characters in JSON from breaking the markup.
 */
function esc(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Replace the inner HTML of a container by its element id.
 * Returns true if the container was found and updated.
 */
function mount(containerId, htmlString) {
  const el = document.getElementById(containerId);
  if (!el) {
    console.warn(`[content-loader] Container "#${containerId}" not found.`);
    return false;
  }
  el.innerHTML = htmlString;
  return true;
}

/**
 * Sort an array of items by their optional `order` property.
 * Items without an `order` are pushed to the end.
 * Non-mutating: returns a new array.
 */
function sortByOrder(items) {
  if (!Array.isArray(items)) return [];
  return items.slice().sort((a, b) => {
    const oa = Number.isFinite(a.order) ? a.order : Number.MAX_SAFE_INTEGER;
    const ob = Number.isFinite(b.order) ? b.order : Number.MAX_SAFE_INTEGER;
    return oa - ob;
  });
}

/**
 * Filter a list of items to those with `visible !== false`.
 * Treats `visible` as opt-out (default is visible).
 */
function onlyVisible(items) {
  if (!Array.isArray(items)) return [];
  return items.filter(item => item && item.visible !== false);
}