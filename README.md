# Modern Personal Portfolio

A modern, high-performance, responsive personal portfolio website replicating the minimalist editorial design system with an interactive hero, left vertical sidebar rail, metrics grid with animated counters, architectural schematic vector lines, and frosted glass cards.

## 🚀 Quick Start

To run locally in development mode:
```bash
npm run dev
```

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

---

## 📂 Project Architecture

```
Portfolio 20th Sept/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx             # Header navigation + "Let's Collaborate ↗"
│   │   ├── SidebarRail.tsx        # Pinned left vertical rail with rotated text & year
│   │   ├── Hero.tsx               # Pixel-perfect replica of reference screenshot
│   │   ├── About.tsx              # Editorial about, engineering axiom, CV download
│   │   ├── Projects.tsx           # Filterable projects grid + live/code links
│   │   ├── ProjectModal.tsx       # Detailed case study dialog
│   │   ├── Experience.tsx         # Career journey & education timeline
│   │   ├── Skills.tsx             # Categorized tech arsenal with interactive badges
│   │   ├── Process.tsx            # 4-step engineering methodology ("PROCESS")
│   │   ├── Insights.tsx           # Technical notes & thought leadership ("INSIGHTS")
│   │   ├── Contact.tsx            # Contact form, direct copy email, social links
│   │   ├── CollaborateModal.tsx   # Popup modal for instant collaboration
│   │   └── Footer.tsx             # Clean minimalist footer
│   ├── data/
│   │   └── portfolioData.ts       # ⭐️ Single source of truth for all personal data!
│   ├── index.css                  # Tailored utilities, fonts, glassmorphism
│   ├── App.tsx                    # Main page assembly
│   └── main.tsx                   # React root mount
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## ✏️ Updating Your Data

All data is centralized in:
[`src/data/portfolioData.ts`](./src/data/portfolioData.ts)

Whenever you share your information, you can simply update the relevant section or provide it here in chat, and it will be updated immediately.
