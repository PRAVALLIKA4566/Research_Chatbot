import * as vscode from "vscode";
import { ArpApiClient } from "./apiClient";
import { ArpChatPanel } from "./chatPanel";
import { ChatSessionController } from "./sessionController";

function config(): vscode.WorkspaceConfiguration {
  return vscode.workspace.getConfiguration("arp");
}

function baseUrl(): string {
  const url = config().get<string>("baseUrl", "http://127.0.0.1:8000/api/v1") || "http://127.0.0.1:8000/api/v1";
  return url.replace(/\/+$/, "");
}

export function activate(context: vscode.ExtensionContext): void {
  const output = vscode.window.createOutputChannel("ARP Backend");
  const api = new ArpApiClient(baseUrl, output);

  context.subscriptions.push(output);

  context.subscriptions.push(
    vscode.commands.registerCommand("arp.openChat", () => {
      const pollIntervalMs = Number(config().get("chat.pollIntervalMs", 3000));
      const autoScroll = Boolean(config().get("chat.autoScroll", true));
      const defaultProjectRoot = String(config().get("chat.defaultProjectRoot", "") || "");

      const controller = new ChatSessionController(api, context, {
        pollIntervalMs: Number.isFinite(pollIntervalMs) && pollIntervalMs > 0 ? pollIntervalMs : 3000
      });

      ArpChatPanel.createOrShow(context, controller, output, {
        title: "ARP Assistant Chat",
        autoScroll,
        defaultProjectRoot
      });
    })
  );
}

export function deactivate(): void {}
