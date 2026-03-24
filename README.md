# vscode-extension-monorepo-starter

[English](#english) | [中文](#中文)

📖 **使用指南 / Usage Guide**: [中文](./docs/guide-zh.md) | [English](./docs/guide-en.md)

---

## 中文

一个基于 pnpm monorepo 的 VSCode 插件开发模板，开箱即用。

### 技术栈

- **pnpm workspace** — monorepo 多包管理
- **esbuild** — 插件快速打包
- **Vue 3 + Vite** — Webview UI 开发
- **UnoCSS** — 原子化 CSS
- **TypeScript** — 全包类型安全
- **ESLint + Prettier** — 代码规范
- **Husky** — Git 提交钩子

### 项目结构

```
packages/
├── extension/   # VSCode 插件入口（esbuild 打包）
├── shared/      # 跨包共享的工具函数
└── webview/     # Vue 3 Webview UI（构建产物输出到 extension/dist/webview）
```

### 快速开始

```bash
# 安装依赖
pnpm install

# 开发 — 监听插件变更
cd packages/extension && pnpm run watch

# 开发 — 监听 webview 变更
cd packages/webview && pnpm run dev

# 构建并打包 .vsix
pnpm run package
```

### 新增子包

1. 在 `packages/` 下创建目录
2. 添加 `package.json`，包名使用 `@subPkg/你的包名`
3. 添加 `tsconfig.json`，继承 `../../tsconfig.base.json`
4. 在其他包中通过 `"@subPkg/你的包名": "workspace:*"` 引用

### 示例说明

模板内置了最小可运行示例：

- **extension** — 注册了两个命令：`Hello World`（弹出消息）和 `Open Webview`（打开 Webview 面板）
- **shared** — 导出了 `getExtensionName()` 和 `formatMessage()` 两个工具函数，被 extension 和 webview 共同引用
- **webview** — 一个最简 Vue 3 页面，展示从 shared 包获取的插件名称

---

## English

A monorepo starter template for building VSCode extensions, ready out of the box.

### Tech Stack

- **pnpm workspace** — monorepo management
- **esbuild** — fast extension bundling
- **Vue 3 + Vite** — webview UI
- **UnoCSS** — utility-first CSS
- **TypeScript** — type safety across all packages
- **ESLint + Prettier** — code quality
- **Husky** — git hooks

### Project Structure

```
packages/
├── extension/   # VSCode extension entry point (esbuild)
├── shared/      # Shared utilities across packages
└── webview/     # Vue 3 webview UI (builds into extension/dist/webview)
```

### Getting Started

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

### Adding a New Package

1. Create a directory under `packages/`
2. Add a `package.json` with name `@subPkg/your-package`
3. Add `tsconfig.json` extending `../../tsconfig.base.json`
4. Reference it from other packages via `"@subPkg/your-package": "workspace:*"`

### Built-in Examples

- **extension** — Two commands: `Hello World` (shows a message) and `Open Webview` (opens a webview panel)
- **shared** — Exports `getExtensionName()` and `formatMessage()`, used by both extension and webview
- **webview** — A minimal Vue 3 page displaying the extension name from the shared package

---

📦 **GitHub**: [https://github.com/BlueStoneQ/vscode-extension-monorepo-starter](https://github.com/BlueStoneQ/vscode-extension-monorepo-starter)
