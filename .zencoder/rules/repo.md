# Repository Summary

This project is a React single-page application bootstrapped with Vite. Styling is primarily handled with Tailwind CSS via the `@tailwindcss` directive in `src/style.css`, and icons are provided by `react-icons`.

## Key Entry Points
1. `src/main.jsx` — Vite entry file that renders the app.
2. `src/App.jsx` — Defines routing and top-level layout.
3. `src/pages` — Contains page-level components such as `Home.jsx`, `Services.jsx`, `About.jsx`, etc.
4. `src/components` — Shared UI components like `Navbar.jsx`, `Hero.jsx`, `Footer.jsx`, and various sections used across pages.

## Routing
- Uses `react-router-dom` for client-side routing.
- Primary navigation items link to both internal pages (`/about`, `/history`) and hash links on the home page (`/#products`).

## Styling
- Tailwind CSS utility classes cover most of the styling.
- Some inline styles are used for animations (e.g., in `Hero.jsx`).
- Global styles are minimal beyond Tailwind configuration.

## Development Notes
- Ensure components remain responsive; Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`) are commonly used.
- Components are designed to be reusable across multiple pages with props to adjust content.
- Check for proper alignment and spacing using Tailwind utilities like `mx-auto`, `max-w-7xl`, `px-4`, etc.