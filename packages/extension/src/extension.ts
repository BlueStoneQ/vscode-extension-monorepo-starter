import type vscode from 'vscode';
import { formatMessage } from '@subPkg/shared';

export function activate(context: vscode.ExtensionContext) {
  const { commands, window, ViewColumn } = require('vscode') as typeof vscode;

  // Hello World command
  context.subscriptions.push(
    commands.registerCommand('my-extension.helloWorld', () => {
      window.showInformationMessage(formatMessage('Hello World!'));
    })
  );

  // Webview panel command
  context.subscriptions.push(
    commands.registerCommand('my-extension.openWebview', () => {
      const panel = window.createWebviewPanel('myWebview', 'My Webview', ViewColumn.One, {
        enableScripts: true,
        localResourceRoots: [],
      });

      const distUri = panel.webview.asWebviewUri(
        require('vscode').Uri.joinPath(context.extensionUri, 'dist', 'webview')
      );

      panel.webview.html = getWebviewHtml(distUri.toString());
    })
  );

  console.info(formatMessage('Extension activated.'));
}

function getWebviewHtml(baseUri: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script>const vscode = acquireVsCodeApi();</script>
  <link rel="stylesheet" href="${baseUri}/assets/index.css" />
</head>
<body>
  <div id="app"></div>
  <script type="module" src="${baseUri}/assets/index.js"></script>
</body>
</html>`;
}

export function deactivate() {}
