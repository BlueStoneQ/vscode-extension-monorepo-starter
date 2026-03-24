# 使用指南

本文档帮助你从零开始使用这个模板创建自己的 VSCode 插件项目。

## 前置要求

- [Node.js](https://nodejs.org/) >= 18
- [pnpm](https://pnpm.io/) >= 9
- [VS Code](https://code.visualstudio.com/) >= 1.99

## 第一步：用模板创建项目

```bash
# 克隆模板
git clone https://github.com/BlueStoneQ/vscode-extension-monorepo-starter.git my-extension
cd my-extension

# 删除模板的 git 历史，重新初始化
rm -rf .git
git init
git add .
git commit -m "init: from monorepo template"
```

## 第二步：修改项目信息

### 1. 修改包名前缀

模板默认使用 `@subPkg/` 作为包名前缀。全局替换为你自己的前缀：

需要修改的文件：

- `packages/shared/package.json` — `name` 字段
- `packages/webview/package.json` — `name` 和 `devDependencies`
- `packages/extension/package.json` — `devDependencies`

例如把 `@subPkg/` 替换为 `@my-team/`。

### 2. 修改插件信息

编辑 `packages/extension/package.json`：

```jsonc
{
  "name": "你的插件ID",
  "displayName": "你的插件名称",
  "description": "你的插件描述",
  "publisher": "你的发布者ID",
  // ...
}
```

### 3. 修改命令

在 `packages/extension/package.json` 的 `contributes.commands` 中修改或添加命令：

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

然后在 `packages/extension/src/extension.ts` 中注册对应的命令处理逻辑。

## 第三步：开发

### 启动开发模式

你需要两个终端：

```bash
# 终端 1：监听插件代码变更
cd packages/extension
pnpm run watch

# 终端 2：监听 webview 变更（如果你用到 webview）
cd packages/webview
pnpm run dev
```

然后在 VS Code 中按 `F5` 启动调试，会打开一个新的 Extension Development Host 窗口。

### 项目中的包引用关系

```
extension  ──依赖──>  shared
webview    ──依赖──>  shared
extension  ──加载──>  webview 的构建产物 (dist/webview/)
```

在任何子包中引用 shared：

```typescript
import { formatMessage } from '@subPkg/shared';
```

## 第四步：新增子包

假设你要新增一个 `@subPkg/api` 包：

```bash
mkdir -p packages/api/src
```

创建 `packages/api/package.json`：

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

创建 `packages/api/tsconfig.json`：

```json
{
  "extends": "../../tsconfig.base.json"
}
```

创建 `packages/api/src/index.ts`：

```typescript
export function fetchData() {
  return 'hello from api package';
}
```

在需要使用的包中添加依赖：

```json
{
  "devDependencies": {
    "@subPkg/api": "workspace:*"
  }
}
```

然后运行 `pnpm install`。

## 第五步：打包发布

```bash
# 打包为 .vsix 文件
pnpm run package

# 产物在项目根目录下，文件名类似 my-extension-0.0.1.vsix
```

### 发布到 VS Code Marketplace

```bash
cd packages/extension

# 预发布
pnpm run publish:pre

# 正式发布
pnpm run publish
```

> 发布前需要先配置 [Personal Access Token](https://code.visualstudio.com/api/working-with-extensions/publishing-extension#get-a-personal-access-token)。

## 常见问题

### Q: 修改 shared 包后插件没有更新？

esbuild 的 watch 模式会自动检测 workspace 依赖的变更。如果没有生效，重新运行 `pnpm run watch`。

### Q: Webview 页面空白？

确保先构建 webview（`cd packages/webview && pnpm run build-only`），构建产物会输出到 `packages/extension/dist/webview/`。

### Q: 如何调试 Webview？

在 Extension Development Host 窗口中，按 `Ctrl+Shift+P` 输入 `Developer: Open Webview Developer Tools`。
