# Thought Conditioners

Nine short talks on trust, surrender, peace and more, built around 40 Bible verses. Based on Norman Vincent Peale's *Thought Conditioners*.

It's a single static page (`index.html`). There's no build step and nothing to install.

## Sections

1. Trust
2. Surrender
3. Peace and Rest
4. Overcoming Fear
5. Faith and Prayer
6. Strength and Energy
7. Renewing Your Mind
8. Forgiveness and Healing
9. Expecting Good Things

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Any static host works, because the page is one self-contained HTML file. For GitHub Pages, go to **Settings → Pages** and pick the `main` branch with the `/ (root)` folder.

## How it's built

- **One file.** The HTML, the CSS (in a `<style>` tag) and a small vanilla JS script are all in `index.html`. It uses no frameworks, external fonts or network requests.
- **Responsive layout.** On phones the section nav is a sticky bar you scroll sideways. From 64rem wide it becomes a sidebar on the left (CSS grid).
- **Active-section highlight.** On scroll, the script marks the nav link for the section near the top of the screen with `aria-current` and scrolls the mobile nav so that link stays visible. It runs at most once per frame (`requestAnimationFrame`), and the listener is passive.
- **Light and dark mode.** It follows the system setting through `prefers-color-scheme` and CSS variables.
- **Accessibility and print.** The page has focus outlines, a labelled nav and support for `prefers-reduced-motion`. The print stylesheet hides the nav.

## Editing content

Each talk is a `<section id="...">` holding `<blockquote>` verses, each with a `<cite>` reference. To add a section, add a `<section>` with a new `id` and a matching `<li><a href="#id">` in the `<nav>`. The script picks it up automatically.

## Credits

- Inspired by Norman Vincent Peale's *Thought Conditioners*.
- The verses come from the [World English Bible](https://worldenglish.bible/) (public domain), with "the Lord" in place of "Yahweh".

## License

[MIT](LICENSE)
