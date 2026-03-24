# Usage Guide

This guide walks you through creating your own VSCode extension project from this template.

## Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- [pnpm](https://pnpm.io/) >= 9
- [VS Code](https://code.visualstudio.com/) >= 1.99

## Step 1: Create Your Project

```bash
# Clone the template
git clone https://github.com/BlueStoneQ/vscode-extension-monorepo-starter.git my-extension
cd my-extension

# Remove template git history and reinitialize
rm -rf .git
git init
git add .
git commit -m "init: from monorepo template"
```

## Step 2: Customize Project Info

### 1. Change Package Name Prefix

The template uses `@subPkg/` as the default scope. Do a global find-and-replace with your own scope.

Files to update:

- `packages/shared/package.json` — `name` field
- `packages/webview/package.json` — `name` and `devDependencies`
- `packages/extension/package.json` — `devDependencies`

For example, replace `@subPkg/` with `@my-team/`.

### 2. Update Extension Metadata

Edit `packages/extension/package.json`:

```jsonc
{
  "name": "your-extension-id",
  "displayName": "Your Extension Name",
  "description": "Your extension description",
  "publisher": "your-publisher-id",
  // ...
}
```

### 3. Modify Commands

Update `contributes.commands` in `packages/extension/package.json`:

```jsonc
{
  "contributes": {
    "commands": [
      {
        "command": "my-extension.myCommand",
        "title": "My Command",
      },
    ],
  },
}
```

Then register the command handler in `packages/extension/src/extension.ts`.

## Step 3: Development

### Start Dev Mode

You need two terminals:

```bash
# Terminal 1: Watch extension code
cd packages/extension
pnpm run watch

# Terminal 2: Watch webview (if you use webview)
cd packages/webview
pnpm run dev
```

Then press `F5` in VS Code to launch the Extension Development Host.

### Package Dependency Graph

```
extension  ──depends on──>  shared
webview    ──depends on──>  shared
extension  ──loads──>       webview build output (dist/webview/)
```

Import shared utilities from any sub-package:

```typescript
import { formatMessage } from '@subPkg/shared';
```

## Step 4: Add a New Package

Say you want to add a `@subPkg/api` package:

```bash
mkdir -p packages/api/src
```

Create `packages/api/package.json`:

```json
{
  "name": "@subPkg/api",
  "version": "0.0.1",
  "private": true,
  "main": "src/index.ts",
  "exports": {
    ".": { "import": "./src/index.ts" }
  }
}
```

Create `packages/api/tsconfig.json`:

```json
{
  "extends": "../../tsconfig.base.json"
}
```

Create `packages/api/src/index.ts`:

```typescript
export function fetchData() {
  return 'hello from api package';
}
```

Add the dependency in the consuming package:

```json
{
  "devDependencies": {
    "@subPkg/api": "workspace:*"
  }
}
```

Then run `pnpm install`.

## Step 5: Build & Publish

```bash
# Package as .vsix
pnpm run package

# Output will be in the project root, e.g. my-extension-0.0.1.vsix
```

### Publish to VS Code Marketplace

```bash
cd packages/extension

# Pre-release
pnpm run publish:pre

# Production release
pnpm run publish
```

> You need to set up a [Personal Access Token](https://code.visualstudio.com/api/working-with-extensions/publishing-extension#get-a-personal-access-token) before publishing.

## FAQ

### Q: Changes in shared package not reflected in the extension?

esbuild watch mode automatically detects workspace dependency changes. If it doesn't work, restart `pnpm run watch`.

### Q: Webview shows a blank page?

Make sure you build the webview first (`cd packages/webview && pnpm run build-only`). The output goes to `packages/extension/dist/webview/`.

### Q: How to debug the Webview?

In the Extension Development Host window, press `Ctrl+Shift+P` and run `Developer: Open Webview Developer Tools`.
