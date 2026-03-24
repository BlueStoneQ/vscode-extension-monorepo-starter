# vscode-extension-monorepo-starter

A monorepo template for building VSCode extensions with multiple packages.

## Tech Stack

- **pnpm workspace** — monorepo management
- **esbuild** — fast bundling for the extension
- **Vue 3 + Vite** — webview UI
- **UnoCSS** — utility-first CSS
- **TypeScript** — type safety across all packages
- **ESLint + Prettier** — code quality
- **Husky** — git hooks

## Project Structure

```
packages/
├── extension/   # VSCode extension entry point
├── shared/      # Shared utilities across packages
└── webview/     # Vue 3 webview UI (built into extension/dist/webview)
```

## Getting Started

```bash
# Install dependencies
pnpm install

# Development — watch extension
cd packages/extension && pnpm run watch

# Development — watch webview
cd packages/webview && pnpm run dev

# Build & package .vsix
pnpm run package
```

## Adding a New Package

1. Create a directory under `packages/`
2. Add a `package.json` with name `@subPkg/your-package`
3. Add `tsconfig.json` extending `../../tsconfig.base.json`
4. Reference it from other packages via `"@subPkg/your-package": "workspace:*"`
