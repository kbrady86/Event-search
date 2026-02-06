# Event Search

A React + TypeScript application for searching and filtering events. Built with Vite, Tailwind CSS, and Vitest for testing.

## Features

- 🔍 Search events by name or location
- 📅 Events sorted by date (soonest first)
- 🎨 Highlighted search terms in results
- 📄 Pagination for results (5 items per page)
- 🌙 Light and dark mode support
- 💾 Theme preference persisted in localStorage
- 🎯 Clean, modern UI with Tailwind CSS

## Prerequisites

- Node.js (v16 or higher)
- npm (or yarn/pnpm)

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

## Running the Project

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

### Other Available Scripts

- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Running Tests

### Run Tests in Watch Mode

```bash
npm test
```

This will start Vitest in watch mode, automatically re-running tests when files change.

### Run Tests with UI

```bash
npm run test:ui
```

This opens the Vitest UI in your browser, providing a visual interface for running and debugging tests.

### Run Tests Once (CI Mode)

```bash
npm test -- --run
```

This runs all tests once and exits (useful for CI/CD pipelines).

## Project Structure

```
src/
├── components/          # React components
│   ├── EventSearch/     # Main search component
│   ├── Pagination/      # Pagination component
│   ├── HighlightText/   # Text highlighting component
│   ├── ThemeToggle/     # Theme toggle button
│   └── ThemeProvider/   # Theme context provider
├── stores/              # Zustand state stores
│   ├── themeStore.ts    # Theme state management
│   └── index.ts
├── helpers/             # Utility functions
│   └── date.ts         # Date formatting helpers
├── icons/               # SVG icon components
├── mocks/               # Mock data
│   └── events.ts        # Sample event data
├── tests/               # Test files
│   ├── EventSearch.test.tsx
│   ├── ThemeToggle.test.tsx
│   ├── ThemeProvider.test.tsx
│   ├── themeStore.test.ts
│   └── setup.ts
├── types/               # TypeScript type definitions
│   └── event.ts
├── App.tsx             # Main application component
└── main.tsx           # Application entry point
```

## Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling with dark mode support
- **Zustand** - Lightweight state management
- **Vitest** - Testing framework
- **React Testing Library** - Component testing utilities

## Development

The project uses:
- ESLint for code linting
- TypeScript for type checking
- Tailwind CSS v4 for styling (with class-based dark mode)
- Zustand for global state management
- Vitest for unit testing

## Testing

The project includes comprehensive tests for:
- Event search functionality
- Theme toggle and dark mode
- Theme store state management
- Component rendering and user interactions

Run tests with `npm test` or `npm run test:ui` for the visual test interface.
