# teometry.github.io

Teoman Yalcinkaya, personal webpage

Plain HTML and CSS, with one small script that loads MathJax on pages containing
TeX. There is no build step: the files here are the website.

## Preview

    python3 -m http.server 8000 --bind 127.0.0.1

Run this in the repository folder and open <http://localhost:8000>. Reload the page
after saving a file. Press Ctrl-C to stop.

## Where things are

| To change | Edit |
| --- | --- |
| Home / about me | `index.html` |
| Research interests | `research.html` |
| Education and CV | `cv.html` |
| Teaching | `teaching.html` |
| List of notes and projects | `notes.html` |
| List of writings | `writings.html` |
| Contact | `contact.html` |
| Support form | `support.html` (messages arrive through [Web3Forms](https://web3forms.com); its `access_key` sets the inbox) |
| Colours, widths, type | the `:root` block at the top of `css/style.css` |
| TeX macros | `js/math.js` |

PDFs and images go in `files/`.

## Placeholders

Anything still to be filled in is highlighted in yellow. When you replace one, remove
the surrounding `<span class="todo">…</span>` as well. To list those that remain:

    grep -rn 'class="todo"' --include='*.html' .

## Common updates

**Add a dated entry** (a course, talk, award, paper). Copy one pair inside
`<dl class="entries">`, newest first:

    <dt>Fall 2030</dt>
    <dd>Course number and title, role</dd>

**Add a note.** Copy `notes/sample-note.html` to, say, `notes/crystals.html`. Change its
`<title>`, description, heading, date and text, then add an entry linking to it in
`notes.html`. The sample shows definitions, theorems, proofs, numbered equations and
tableaux. For a PDF, put the file in `files/` and link to it from `notes.html`.

**Add an essay.** The same, with `writings/sample-essay.html` and `writings.html`.

**Publish a note or essay.** Keep the sample files marked `noindex`. When a copy is ready,
remove its robots meta tag, add a canonical link with its full HTTPS URL, and add that
URL to `sitemap.xml`. Link it from the corresponding listing page.

**Write mathematics.** Use `$...$` inline and `$$...$$` or `\begin{align}` for displays.
In HTML, write `&lt;` for a less-than sign (or `\lt` in TeX). On a page with
mathematics, write `\$` for a dollar sign.

**Change the menu.** The menu is repeated near the top of every HTML file, so change it
in each one.

## Publish on GitHub Pages

1. Commit and push to `main`:

       git add .
       git commit -m "Update website"
       git push origin main

2. The first time only: on GitHub, open **Settings → Pages**. Under **Build and
   deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.

The site appears at <https://teometry.github.io>, usually within a few minutes. Every
later push to `main` updates it.
