# Ian Mattas Portfolio

Personal portfolio and research site for Ian Mattas, built with AstroPaper.

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

Posts and research notes live in `src/data/blog/` and `src/data/research/`. Draft entries stay out of the published site until their frontmatter `draft` value is set to `false`.

## Writing mathematical notation

Blog posts and research notes support LaTeX-style math through KaTeX. Use single dollar signs for inline math, such as `$E = mc^2$`, and double dollar signs on their own lines for a centered equation:

$$
Q = [d]G
$$

Common commands include `\alpha`, `\mathbb{F}`, `\sum`, `\sqrt{}`, `\frac{}{}`, `\times`, `\leq`, and `\in`. Ordinary Unicode symbols such as `λ`, `→`, `≤`, and `∑` can also be written directly in Markdown text. Math is rendered to HTML and MathML at build time, so readers do not need JavaScript to see equations.
