# Content Management Guide

This guide explains how to add, edit, and remove content on your portfolio.
You do **not** need to touch any HTML, CSS, or JavaScript to update the
site's content. Everything editable lives in the `data/` folder.

---

## The one rule

> **Edit only the files inside `data/`. Never edit `index.html`,
> `assets/css/*`, or `assets/js/*` to change content.**

If you follow that rule, you cannot break the site's design.

---

## Before you start

### Tools you need

- A plain text editor. [VS Code](https://code.visualstudio.com/) (free) is
  recommended because it highlights JSON syntax errors for you. Notepad,
  TextEdit, or any editor also works.
- A web browser (Chrome, Edge, Firefox).
- A terminal only if you want to preview locally (see below).

### Always validate your JSON after editing

JSON is strict: one missing comma or one stray quote makes the entire file
unreadable, and that section of the site will simply not appear.

**After every edit, paste the file's contents into
[jsonlint.com](https://jsonlint.com/).** If it says "Valid JSON", you are
safe. If not, it tells you the exact line with the problem.

VS Code shows JSON errors in the bottom status bar and underlines the
offending line — much faster than jsonlint if you use it.

### The three things that most commonly break JSON

1. **A missing comma between items.** Every `}` in an array of objects must
   be followed by a comma, **except the last one.**
2. **A trailing comma after the last item.** A comma after the final `}`
   in an array is invalid. The last item must end with `}` and no comma.
3. **Curly quotes.** Word, Google Docs, and some editors replace straight
   quotes with curly ("smart") quotes. JSON only accepts straight quotes.

Keep those three in mind and you'll rarely have a problem.

---

## The `visible` field

Every project, badge, certificate, tool, skill, and article has a
`"visible"` property:

- `"visible": true` — appears on the site (the default for all current items).
- `"visible": false` — hidden from the site, **but kept in the file**.

To *temporarily* hide something without deleting it, set `visible` to
`false`. To bring it back, change it to `true`. This is safer than deleting
when you're unsure.

---

## The ordering rule (read this once, remember it forever)

### Projects, certifications, and articles — highest number appears first

These three files (`projects.json`, `certifications.json`, `writing.json`)
each item has an `"order"` number. The site sorts **highest first**.

- **To add a new item to the top of the section:** give it
  `"order": <biggest number currently in the file> + 1`.
- Example: if the highest `order` in `projects.json` is `12`, a new project
  gets `"order": 13` and it appears at the very top.
- **Never renumber existing items.** Just increment by one.

### Skills — array position IS the display position

`skills.json` does not use `order`. The first tool in the `tools` array
appears first (leftmost), and the first skill in each column's `skills`
array appears at the top of that column. **To reorder, cut and paste.**
New tools or skills appear wherever you place them in the array.

---

## Adding a project

1. Open `data/projects.json`.
2. Find the highest `"order"` number in the file. (Currently `12`.)
3. Copy any project object — everything between one `{` and its matching `}`.
4. Paste it directly after the last project, and add a comma after the
   previous project's closing `}`.
5. Edit the fields:

```json
{
  "id": "project-013",
  "title": "Your Project Title",
  "description": "One or two sentences describing the project and what you found.",
  "category": "python",
  "categoryLabel": "Python",
  "image": "https://example.com/your-image.jpg",
  "imageAlt": "Your Project Title",
  "github": "https://github.com/rishabhbhattarai/your-repo-name",
  "live": "",
  "featured": false,
  "visible": true,
  "order": 13
}
```

6. Validate the file at [jsonlint.com](https://jsonlint.com/).
7. Preview locally (see below) or commit and push.
8. The new project appears at the top of the grid.

**Field-by-field:**

| Field | What it does | Notes |
| :--- | :--- | :--- |
| `id` | Internal identifier | Must be unique. Just increment it. |
| `title` | Card heading | Any text. |
| `description` | Card description | Keep it 1–2 sentences for consistent card height. |
| `category` | Which filter it belongs to | **Must match a `value` in the `filters` array.** |
| `categoryLabel` | Text on the tag | Human-readable (e.g. "Google Sheets"). |
| `image` | Image URL | Must be a full URL (https://…) or a path like `images/file.jpg`. |
| `imageAlt` | Image alt text for accessibility | Can be the same as the title. |
| `github` | Repository link | The card links here unless `live` is set. |
| `live` | Live demo URL | **Leave `""` if there's no live demo.** If set, the card links here instead of GitHub. |
| `featured` | Reserved for future use | Leave as `false`. |
| `visible` | Show or hide | `true` to show, `false` to hide. |
| `order` | Display position | Highest appears first. |

---

## Editing a project

1. Open `data/projects.json`.
2. Find the project by its `title`.
3. Edit any field **except the `id`** (leave it alone).
4. To move the project to the top: change its `order` to `(highest order) + 1`.
5. Validate, preview, commit, push.

**To change only the description:** edit the `"description"` value. Nothing
else needs to change.

---

## Removing a project

**Safest option — hide it:**
Set `"visible": false`. It disappears from the site but the data stays in
the file, in case you want to bring it back later.

**To delete it permanently:**
1. Delete the entire object from its opening `{` to its closing `}` —
   **including the comma after it**.
2. If you deleted the last project in the array, make sure the new last
   project has **no trailing comma** after its closing `}`.
3. Validate at jsonlint.com before committing.

---

## Adding a filter button

The five filter buttons (All / Excel / Google Sheets / Tableau / Python)
are defined in the `"filters"` array at the top of `projects.json`.

**To add a new filter** (say, "SQL"):

1. Add a line to the `filters` array:

```json
{ "value": "sql", "label": "SQL" }
```

Place it wherever you want it to appear in the row of buttons.
2. Set `"category": "sql"` on any project you want to appear under it.
3. Validate, commit, push.

**Important caveat:** existing filters (Excel, Google Sheets, Tableau,
Python, All) have custom brand colours defined in the `<style>` block of
`index.html`. A **new** filter will appear in the default grey style, with
no active-state colour highlight. To give it a colour, you'd need to add
two small CSS rules to `index.html`. Everything else (filtering, button
display, active state) works automatically.

---

## Adding a badge

Badges are the square images in the left half of the "Badges and
Certificates" section.

1. Open `data/certifications.json`.
2. Find the `"badges"` array. Note the highest `"order"` (currently `8`).
3. Copy any badge object and paste it after the last one, adding a comma
   after the previous item's closing `}`.
4. Edit:

```json
{
  "id": "badge-009",
  "name": "Your Badge Name",
  "image": "https://example.com/badge-image.png",
  "visible": true,
  "order": 9
}
```

5. Validate, commit, push.

**The grid pads itself.** Badges appear in a 3-column grid. If the total
number of badges isn't a multiple of 3, empty cells are added automatically
to complete the last row. You never need to add empty cells yourself.

---

## Adding a text certificate

Text certificates are the list in the right half of the same section.

1. Open `data/certifications.json`.
2. Find the `"certificates"` array. Note the highest `"order"` (currently `8`).
3. Add:

```json
{
  "id": "cert-009",
  "name": "Your Certificate Name",
  "issuer": "Issuing Organization",
  "visible": true,
  "order": 9
}
```

4. Validate, commit, push. It appears at the top of the list as
   **Name** | Issuer.

---

## Adding a tool logo

Tool logos are the icons in the row above the skills divider.

1. Open `data/skills.json`.
2. Find the `"tools"` array.
3. Add a tool object **at the position where you want it to appear**
   (append for far-right, insert at the top for far-left):

```json
{
  "id": "tool-008",
  "name": "Your Tool Name",
  "image": "https://example.com/tool-logo.png",
  "height": "50px",
  "visible": true
}
```

**`height`** controls the size of the logo. Existing values are `"50px"`
or `"45px"` depending on the aspect ratio of the source image. Use `"50px"`
by default; only change it if a logo looks obviously too big or too small.

**Removing a tool:** delete its object and its trailing comma.

---

## Editing, adding, or moving a professional skill

Professional skills are grouped into columns in `data/skills.json`.

1. Open `data/skills.json`.
2. Find the `"professional"` array. It contains **3 objects**, one per
   column. Inside each column is a `"skills"` array listing skills
   top-to-bottom.

**To edit a skill:** change its `"name"` string.

**To add a skill to the bottom of column 2:** add a new object to column
2's `"skills"` array:

```json
{ "name": "Your New Skill", "visible": true }
```

**To move a skill between columns:** cut the object from one column's
`"skills"` array and paste it into another column's array at the desired
position.

**To hide a skill:** set `"visible": false`.

**Note on layout:** the section uses a **3-column layout on desktop**
(2 on tablet, 1 on mobile). Adding more skills within those 3 columns is
completely free. Adding a **4th column object** to the `professional`
array will wrap onto a new row and may look cramped — that's a CSS
limitation of the current design, not a JSON one.

---

## Adding an article

1. Open `data/writing.json`.
2. Note the highest `"order"` (currently `2`).
3. Add:

```json
{
  "id": "article-003",
  "title": "Your Article Title",
  "url": "https://medium.com/@reticentrisb/your-article-slug",
  "image": "https://example.com/article-image.jpg",
  "imageAlt": "Your Article Title",
  "visible": true,
  "order": 3
}
```

4. Validate, commit, push. It appears at the top-left of the articles grid.

**Note on card styling:** article card styling lives inline in
`assets/js/writing.js`, not in `data/writing.json`. If you want to change
the look of the cards (colour, shadow, font), that's an edit to `writing.js`,
not JSON. Ask before making that change — it affects every article card.

---

## Changing images

Wherever a `"image"` field appears, you have two options:

**Option 1 — Use a web URL:**
Paste the full `https://…` URL of the image. This is what the current site
uses for project and article images.

**Option 2 — Use a local file:**
1. Put the file in the `images/` folder (or any subfolder).
2. Reference it as a relative path: `"images/my-image.png"`.

Relative paths must **not** start with a `/`. `"images/pic.jpg"` works;
`"/images/pic.jpg"` may break on GitHub Pages.

**Recommended image sizes:**
- Project card image: 16:9 landscape, around 1200×675
- Article card image: 16:9 landscape, around 1100×620
- Badge image: square, around 400×400

---

## Updating external links

Links appear in these places:

| Where | Field |
| :--- | :--- |
| Project cards (code) | `"github"` in `projects.json` |
| Project cards (live demo) | `"live"` in `projects.json` |
| Article cards | `"url"` in `writing.json` |
| Footer (LinkedIn, GitHub, Medium, etc.) | Inside `index.html` — **the only content still hardcoded** |

The footer icons are the one piece of content still in `index.html`. If you
ever need to change the LinkedIn URL or email address, that's a small edit
in the footer section of `index.html`. Ask for help if unsure.

---

## Previewing changes locally

`fetch()` (which loads the JSON files) does **not** work when you open
`index.html` directly by double-clicking it. You must run a local server.

### One-time setup

Open a terminal in the repository folder.

- **Mac / Linux:** `python3 -m http.server 8000`
- **Windows:** `py -m http.server 8000` (or `python -m http.server 8000`)

Leave the terminal open. Then open:

```
http://localhost:8000
```

You'll see your site running locally, exactly as it will appear on GitHub
Pages after deployment. Refresh the browser after each JSON edit to see
changes.

**To stop the server:** press `Ctrl+C` in the terminal.

---

## Publishing to GitHub

Once the change looks right locally:

1. Open your terminal in the repository folder.
2. Run:

```bash
git add .
git commit -m "Add project: Your Project Title"
git push
```

(Replace the message with a short description of what you changed.)

GitHub Pages rebuilds automatically in **30–60 seconds**. Visit
https://rishabhbhattarai.github.io/ and refresh to see the change.

**If you don't see the change:** hard-refresh the browser
(**Ctrl+F5** on Windows, **Cmd+Shift+R** on Mac) to bypass the browser cache.
If it still doesn't appear, wait another minute and refresh again.

---

## Troubleshooting

### A whole section is empty (projects, badges, skills, or articles)

Almost always a **JSON syntax error**. Open the browser's developer console:

- **Chrome / Edge:** press F12 → Console tab
- **Firefox:** press F12 → Console tab

Look for a line starting with `[content-loader] Could not load "data/…"`.
That tells you *which file* has the problem.

Then **paste that file into [jsonlint.com](https://jsonlint.com/)**. It
will tell you the exact line and character where the JSON is broken.

Common causes:
- A missing comma between two objects
- A trailing comma after the last object in an array
- Curly ("smart") quotes instead of straight quotes — this happens when
  copy-pasting from Word, Google Docs, or some websites
- An unescaped quote inside a string value
- A missing closing `}`, `]`, or `"`

### "No projects found for this category"

The filter has no visible projects in that category. Either the filter
was added without any matching projects, or all projects in that category
have `"visible": false`.

### A single image doesn't appear

- Check the `"image"` URL works if pasted into a browser tab.
- If it's a local path, confirm the file exists in the folder you named.
- Path must not start with `/`.

### The header name / tagline needs changing

That content is still hardcoded in `index.html` (the `<section id="header">`
block). It's a small edit — ask for help, or edit the `<h1>` and `<p>` tags
inside that section directly.

---

## Known limitations

These are things the current design doesn't support without a code change:

1. **Header content is hardcoded.** Name, tagline, and logo image live in
   `index.html`, not in `data/`.
2. **Footer links are hardcoded.** LinkedIn, GitHub, Tableau, Medium, and
   email live in `index.html`.
3. **New filter categories need CSS.** A new `filters` entry works, but
   uses the default grey button styling until two CSS rules are added to
   `index.html`.
4. **Professional skills are limited to 3 columns on desktop.** Adding a
   4th column wraps onto a new row and may look cramped.
5. **Article card styling lives in `writing.js`,** not in
   `data/writing.json`. Changing the look requires editing JavaScript.
6. **Section headings and subtitles** ("Featured Projects", "Badges and
   Certificates", etc.) are hardcoded in `index.html`.

None of these affect content that changes frequently. If any of them become
a bottleneck, we can extend the JSON architecture to cover it — but for now
they're kept structural intentionally.

---

## Quick reference — what to edit for what

| I want to change… | Edit this file |
| :--- | :--- |
| Add / edit / remove a project | `data/projects.json` |
| Reorder projects | `data/projects.json` (`order` field) |
| Add a filter button | `data/projects.json` (`filters` array) |
| Add / edit a badge | `data/certifications.json` (`badges` array) |
| Add / edit a text certificate | `data/certifications.json` (`certificates` array) |
| Add / edit a tool logo | `data/skills.json` (`tools` array) |
| Add / edit / reorder a professional skill | `data/skills.json` (`professional` array) |
| Add / edit an article | `data/writing.json` |
| Hide something without deleting it | Set `"visible": false` in its file |
| Change the site's name / tagline | `index.html` (header section — ask first) |
| Change footer social links | `index.html` (footer section — ask first) |
| Change colours or layout | `index.html` `<style>` blocks — ask first |