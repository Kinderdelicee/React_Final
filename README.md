# React Final

Production-ready React + TypeScript + Vite scaffold for a university assignment.

## Folder Structure

```text
src/
	components/
		common/        Shared UI pieces like Loader, Modal, and cards
		layout/        App shell components such as the Navbar
	context/         Global context providers, including theme state
	hooks/           Reusable custom hooks
	pages/           Route-level pages: Home, Explore, Favorites
	routes/          React Router v6 route configuration
	services/        Axios API clients and request helpers
	styles/          SCSS abstracts, base styles, and global entry file
	types/           Strict TypeScript API and domain models
	App.tsx          App shell with provider composition
	main.tsx         React entry point
```

## Core Files

- [package.json](package.json) - Vite scripts and project dependencies.
- [vite.config.ts](vite.config.ts) - Vite configuration with React plugin.
- [src/main.tsx](src/main.tsx) - App bootstrap and global styles import.
- [src/App.tsx](src/App.tsx) - Top-level shell with providers and layout.
- [src/routes/AppRoutes.tsx](src/routes/AppRoutes.tsx) - React Router v6 route definitions.
- [src/context/ThemeContext.tsx](src/context/ThemeContext.tsx) - Light/Dark mode context with LocalStorage persistence.
- [src/pages/ExplorePage.tsx](src/pages/ExplorePage.tsx) - Axios-driven API page with loading, error, modal, and favorites storage.

## Included Features

- Functional components only.
- Strict TypeScript typing.
- SCSS variables, mixins, and responsive layout rules.
- React Router v6 with Home, Explore, and Favorites pages.
- Axios integration for public API data.
- Theme toggle persisted in LocalStorage.
- Modal overlay and simple transitions.