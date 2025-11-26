# Phoenix Rising: Life Transformation Blueprint

A high-performance web application built with **Astro + React Islands** architecture, featuring a comprehensive 365-day reading plan with 72+ books across 12 categories.

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ (check with `node --version`)
- **npm** or **pnpm** package manager

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Start development server**
```bash
npm run dev
```

3. **Open your browser**
Navigate to: `http://localhost:4321`

### Build for Production
```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
phoenix-rising/
├── src/
│   ├── pages/              # Routes (index.astro = homepage)
│   │   └── index.astro     # Main page
│   ├── layouts/            # Page layouts
│   │   └── BaseLayout.astro
│   ├── components/         # Reusable components
│   │   ├── astro/         # Static Astro components (no JS)
│   │   └── react/         # Interactive React islands
│   ├── data/              # Data structures
│   │   └── books.ts       # All book information
│   └── styles/            # CSS files
│       └── global.css     # Global styles + Tailwind
├── public/                # Static assets
├── astro.config.mjs       # Astro configuration
├── tailwind.config.mjs    # Tailwind configuration
└── package.json
```

## 🎯 Key Technologies

- **Astro**: Fast, content-focused framework
- **React**: For interactive components (islands)
- **Tailwind CSS**: Utility-first styling
- **TypeScript**: Type safety

## 🏗️ Architecture: Islands Pattern

This project uses the **Islands Architecture**:

### Static Ocean (Astro Components)
- Headers, footers, text content
- Renders to HTML at build time
- **Zero JavaScript** shipped to browser
- Lightning fast!

### Interactive Islands (React Components)
- Accordions, tabs, modals
- Only loads JavaScript where needed
- Hydrates independently

## 📝 Development Notes

### Adding a New Page
Create a file in `src/pages/`:
```astro
// src/pages/about.astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout title="About">
  <h1>About Page</h1>
</BaseLayout>
```

### Creating Components

**Static Component (Astro)**
```astro
// src/components/astro/MyComponent.astro
---
const { title } = Astro.props;
---
<div>
  <h2>{title}</h2>
</div>
```

**Interactive Component (React Island)**
```tsx
// src/components/react/MyButton.tsx
import { useState } from 'react';

export default function MyButton() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicks: {count}
    </button>
  );
}
```

Then use in Astro with `client:` directive:
```astro
---
import MyButton from '../components/react/MyButton';
---
<MyButton client:load />
```

## 🎨 Styling

We use **Tailwind CSS** for styling. Classes are defined in `tailwind.config.mjs`.

Custom global styles are in `src/styles/global.css`.

## 📚 Data Management

All book data is in `src/data/books.ts`. This makes it easy to:
- Update book information
- Add new categories
- Eventually connect to a CMS

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 4321
npx kill-port 4321
# Or use different port
npm run dev -- --port 3000
```

### TypeScript errors
Make sure you have the latest dependencies:
```bash
npm install
```

### Styles not loading
Clear the cache and restart:
```bash
rm -rf node_modules/.vite
npm run dev
```

## 📖 Learn More

- [Astro Documentation](https://docs.astro.build)
- [React Islands Pattern](https://docs.astro.build/en/concepts/islands/)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🎯 Current Progress

✅ Project setup
✅ Base layout and styling
✅ Header component
✅ Introduction section
✅ Data structure for books
🚧 Category sections (in progress)
⏳ Interactive components
⏳ All 12 categories
⏳ Timeline visualization

---

Built with ❤️ using Astro + React Islands