# Osumare Landing Page

Responsive landing page for Osumare Marketing Solutions, built with React, Vite and Tailwind CSS.

## Tech stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting

## Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+
- npm (comes with Node.js)

## Getting started

```bash
# 1. Clone the repository
git clone <repository-url>
cd osumare-landing-page

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Available scripts

| Command           | Description                                      |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Start the development server with hot reload     |
| `npm run build`   | Create an optimized production build in `dist/`  |
| `npm run preview` | Serve the production build locally               |
| `npm run lint`    | Check the code with oxlint                       |

## Project structure

```
src/
├── assets/images/      SVG illustrations
├── components/
│   ├── ui/             Reusable pieces (Button, SectionHeading, FeatureCard, ImageTextSection)
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Services.jsx
│   ├── Expertise.jsx
│   ├── Driving.jsx
│   ├── Navigating.jsx
│   ├── Unlock.jsx
│   ├── Conversion.jsx
│   ├── Testimonial.jsx
│   ├── CtaBanner.jsx
│   ├── ContactForm.jsx
│   └── Footer.jsx
├── App.jsx             Puts the sections together
├── index.css           Tailwind import and base styles
└── main.jsx            App entry point
```

## Features

- **Responsive** layout for mobile, tablet and desktop
- **Accessible**: semantic HTML, labelled sections, keyboard focus styles, form errors announced to screen readers
- **Performance**: lightweight SVG images, lazy loading for images below the fold
- **Contact form** with client-side validation (frontend only, no data is sent)
