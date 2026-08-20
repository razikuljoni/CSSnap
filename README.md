<div align="center">

# CSSnap

**Beautiful CSS Effects, Ready to Copy**

A curated collection of 50+ production-ready CSS effects with live interactive previews and one-click copy. Browse, preview, and copy any effect into your project in seconds.

[Live Demo](https://cssnap-beta.vercel.app) · [Report a Bug](https://github.com/YOUR_USERNAME/cssnap/issues) · [Request an Effect](https://github.com/YOUR_USERNAME/cssnap/issues)

</div>

---

## Features

- **50+ CSS Effects** across 10 categories: Hover, Animation, Gradient, Text, Shadow, Border, Background, Loading, Transform, and Advanced components
- **Live Interactive Previews** — every effect renders in real-time; hover, click, and interact with the demos before copying
- **One-Click Copy** — copy CSS or HTML code instantly with a single click, complete with toast notifications
- **Dark Mode** — full dark mode support with system preference detection and manual toggle
- **Responsive Design** — works flawlessly on mobile, tablet, and desktop with an adaptive grid layout
- **Search & Filter** — search by name, tag, or category; filter by 9 effect categories
- **Zero Dependencies for Effects** — all effects are pure CSS, no JavaScript libraries required
- **Detail Modals** — click any card to see a full-screen live preview with copyable CSS and HTML code

## Tech Stack

| Technology | Purpose |
| --- | --- |
| [Next.js 16](https://nextjs.org/) | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe development |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com/) | Accessible UI components |
| [next-themes](https://github.com/pacocoursey/next-themes) | Dark mode support |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.17 or later
- [npm](https://www.npmjs.com/), [yarn](https://yarnpkg.com/), [pnpm](https://pnpm.io/), or [bun](https://bun.sh/)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/cssnap.git
cd cssnap

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
cssnap/
├── public/
│   ├── logo.svg              # CSSnap brand logo
│   └── robots.txt            # Search engine directives
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles, dark mode palette, scrollbar
│   │   ├── layout.tsx        # Root layout with metadata, ThemeProvider, fonts
│   │   └── page.tsx          # Main page: Hero, Search/Filter, Effects Grid, Footer
│   ├── components/
│   │   ├── css-effects/
│   │   │   └── EffectCard.tsx  # Effect card with live preview + detail dialog
│   │   ├── theme-provider.tsx   # next-themes wrapper
│   │   ├── theme-toggle.tsx     # Animated sun/moon dark mode toggle
│   │   └── ui/                  # shadcn/ui component library
│   └── lib/
│       ├── css-effects-data.ts  # All 50+ effects data (CSS code, HTML, tags)
│       └── utils.ts             # Utility functions (cn helper)
├── package.json
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── README.md
```

## Adding a New Effect

Effects are defined in `src/lib/css-effects-data.ts`. Each effect follows this structure:

```typescript
{
  id: 'unique-effect-id',
  name: 'Effect Name',
  category: 'hover',          // hover | animation | gradient | text | shadow | border | background | loading | transform | advanced
  description: 'Short description of the effect.',
  cssCode: `.my-class {\n  /* CSS properties here */\n}`,
  htmlPreview: `<div class="my-class">Content</div>`,
  tags: ['css', 'hover', 'transition'],
}
```

### Steps to add an effect:

1. Open `src/lib/css-effects-data.ts`
2. Add your effect object to the `cssEffects` array
3. Choose an existing category or extend the `categories` array
4. Ensure your `cssCode` is self-contained and production-ready
5. Test the preview by running `npm run dev`

## Effect Categories

| Category | Icon | Description | Count |
| --- | --- | --- | --- |
| Hover | ✨ | Interactive hover effects | 8+ |
| Animation | 🎬 | Keyframe animations | 6+ |
| Gradient | 🎨 | Color gradients | 5+ |
| Text | 🔤 | Typography effects | 5+ |
| Shadow | 💠 | Box and text shadows | 5+ |
| Border | 🔲 | Creative border styles | 5+ |
| Background | 🖼 | Background effects | 4+ |
| Loading | ⏳ | Loading spinners and indicators | 5+ |
| Transform | 🔄 | 2D/3D transforms | 4+ |
| Advanced | ⚡ | Complex interactive components | 4+ |

## Deployment

### Deploy to Vercel (Recommended)

CSSnap is built with Next.js and deploys seamlessly to [Vercel](https://vercel.com/).

**Option 1: Via Vercel Dashboard (Easiest)**

1. Push your code to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your `cssnap` repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Your site will be live at `cssnap-beta.vercel.app` (or your custom domain)

**Option 2: Via Vercel CLI**

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy (follow the prompts)
vercel

# Deploy to production
vercel --prod
```

### Deploy to Other Platforms

CSSnap uses `output: "standalone"` in `next.config.ts`, which means it can be deployed to any platform that supports Node.js:

- **Docker**: Use the official Next.js standalone Dockerfile
- **Railway**: Connect your GitHub repo and auto-deploy
- **Netlify**: Use the [Next.js adapter](https://docs.netlify.com/frameworks/next-js/overview/)
- **AWS Amplify**: Native Next.js support
- **Self-hosted**: Run `npm run build && npm start` on any VPS

## Contributing

Contributions are welcome! Here's how you can help:

1. **Add new effects** — see [Adding a New Effect](#adding-a-new-effect) above
2. **Fix bugs** — open an issue or submit a PR
3. **Improve documentation** — this README or inline code comments
4. **Suggest features** — open an issue with the `enhancement` label

### Development Workflow

```bash
# Fork and clone
 git clone https://github.com/YOUR_USERNAME/cssnap.git
 cd cssnap

# Install and run
 npm install
 npm run dev

# Make your changes, then:
 git add .
 git commit -m "Add: your feature"
 git push
```

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

Free to use, modify, and distribute. Attribution appreciated but not required.

---

<div align="center">

**CSSnap** — Snap up beautiful CSS effects instantly.

Built with Next.js, Tailwind CSS, and shadcn/ui.

</div>
