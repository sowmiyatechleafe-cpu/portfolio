<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project. -->


# Portfolio demo (React + React Router)

## What this includes
- `App.jsx` — routes and page components (Home, About, Projects, Project detail, Contact, 404)
- `App.css` — basic styling
- `main.jsx` — React entry point

## Run it locally

```bash
# 1. Create a new Vite React project
npm create vite@latest my-portfolio -- --template react
cd my-portfolio

# 2. Install React Router
npm install react-router-dom

# 3. Replace src/App.jsx, src/App.css, src/main.jsx with the files here

# 4. Start the dev server
npm run dev
```

## What it demonstrates
- **Static routes**: `/`, `/about`, `/projects`, `/contact`
- **Dynamic routes**: `/projects/:projectId` (click any project card)
- **Active link styling** with `NavLink`
- **Redirects** with `<Navigate />` (`/home` → `/`)
- **Catch-all 404 route** with `path="*"`
- **Nested navigation** with `<Link>` inside page content

## Next steps to make it your own
- Replace the `projects` array with your real projects (or fetch from an API)
- Add a `Resume` or `Skills` page/route
- Wire the contact form up to a service like Formspree or EmailJS
- Add page transition animations if you want extra polish
