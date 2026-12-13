# Ian Mattas — Personal Site

Personal portfolio, blog, and security research archive for Ian Mattas. This project replaces the previous site implementation with the codebase of [Project SEKAI's website](https://github.com/project-sekai-ctf/sekai.team), adapted with Ian's profile, writing, research, and projects.

## Development

```sh
npm ci
npm run dev
```

## GitHub Pages

```sh
npm run build
```

Next.js is configured for static export. The build writes a complete static site to `out/`, and the GitHub Actions workflow deploys that folder to GitHub Pages. The custom domain is configured through `CNAME`.

## Content

- Blog: `data/blog/`
- Research: `data/research/`
- Profile: `data/authors/ian.mdx`
- Projects: `data/projects.ts`

The template code is MIT-licensed. Ian's writing and research remain his own.
