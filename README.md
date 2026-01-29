# The Classics of Web

An open-source educational website that documents the history, problems, and evolution of web technologies.

## What is this?

The Classics of Web helps developers understand:

- How websites were built before modern frameworks
- Real-world problems engineers faced in early web days
- Why today's abstractions exist
- Technical evolution and lessons learned

## Project Philosophy

- **Stories over hype**: Real experiences, not marketing
- **Simple language**: Accessible to all skill levels
- **Backed by examples**: Real code, real problems
- **Community-driven**: Open to contributions

## Project Structure

```
classicsOfWeb/
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Home page
│   ├── stories/           # Stories section
│   ├── evolution/         # Evolution section
│   └── contribute/        # Contribution guide
├── content/               # Markdown content
│   ├── stories/          # Story articles
│   └── evolution/        # Evolution articles
├── components/           # React components
└── styles/              # Global styles
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Contributing

We welcome contributions! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

### Quick Start for Contributors

1. Fork this repository
2. Add your Markdown file to `content/stories/` or `content/evolution/`
3. Follow the content template
4. Open a Pull Request

## Content Template

Create a new `.md` file with frontmatter:

```markdown
---
title: "Your Title Here"
description: "A brief description"
date: "2025-01-29"
---

Your content here in Markdown format...
```

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **gray-matter** - Markdown frontmatter parsing
- **react-markdown** - Markdown rendering

## Design Philosophy

The UI is intentionally minimal:

- Serif headings, sans-serif body
- Text-focused, calm aesthetic
- Slightly retro feel
- No heavy gradients or animations
- Focus on readability

Think: "Engineering blog meets archive, not startup landing page"

## License

MIT License - feel free to use this for your own projects

## Questions?

Open an issue or start a discussion. We're here to help!
