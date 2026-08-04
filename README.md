# Learn Deen

A learning site about Islam — the prophets, the Sahaba (companions), the four Imams, Hadith, how to pray Salah,
how to perform Wudu, and Islamic history — organized into topics in a side menu, with a floating AI chat assistant
that can answer questions about anything covered on the site.

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React 19 + TanStack Router, file-based routing)
- Tailwind CSS 4
- [Content Collections](https://www.content-collections.dev/) for type-safe markdown topics
- Anthropic Claude via [Netlify AI Gateway](https://docs.netlify.com/build/ai-gateway/overview/) for the chat assistant
- Deployed on Netlify

## Project structure

- `content/posts/*.md` — one file per topic (frontmatter: title, summary, categories, date)
- `src/components/Sidebar.tsx` — topic navigation grouped by category
- `src/components/TopicGrid.tsx` — the card grid used on the home page and category pages
- `src/components/ChatWidget.tsx` — the floating AI assistant
- `src/routes/api.chat.ts` — server route that calls Anthropic through AI Gateway

## Running locally

```bash
pnpm install
pnpm dev
```

This starts the Vite dev server on port 3000. For the AI chat assistant to work locally with full Netlify emulation
(env vars, functions, etc.), run it through the Netlify CLI instead:

```bash
netlify dev
```

## Adding a new topic

Add a new markdown file to `content/posts/`, with frontmatter matching the existing files (`title`, `summary`,
`categories`, `date`, `image`). It will automatically appear in the sidebar and home page grid under its category —
no other code changes required.

## Note

This site is an educational resource. For personal religious rulings or guidance specific to your situation, please
consult a qualified local scholar or Imam — the AI assistant is a learning aid, not a source of religious rulings.
