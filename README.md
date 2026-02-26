# Autonomous Research Platform VS Code Extension

This extension connects VS Code to the backend API in this repository (`/api/v1`).

## Features

- Start an experiment (`POST /research/start`)
- Answer clarification questions (`POST /research/{id}/answer`)
- Confirm pending actions (`POST /research/{id}/confirm`)
- Check status (`GET /research/{id}/status`)
- Fetch logs (`GET /research/{id}/logs`)
- Fetch results (`GET /research/{id}/results`)
- List experiments (`GET /research`)
- Fetch experiment details (`GET /research/{id}`)
- Fetch report (`GET /research/{id}/report`)
- List files (`GET /research/{id}/files`)
- Fetch file content (`GET /research/{id}/files/{file_path}`)
- Retry experiment (`POST /research/{id}/retry`)
- Abort experiment (`DELETE /research/{id}/abort`)
- Check backend health (`GET /system/health`)
- Fetch system metrics (`GET /system/metrics`)

All responses are written to the `ARP Backend` output channel.
Primary UX is now `ARP: Open Assistant Chat` for step-by-step Copilot-style flow.
Inside chat, use the mode buttons:
- `Classical Research` (non-quantum guidance)
- `Quantum Research` (quantum-focused guidance)

## Settings

- `arp.baseUrl` (default: `http://127.0.0.1:8000/api/v1`)
- `arp.defaultPriority` (`low | normal | high`)
- `arp.defaultStartConfig` (JSON object for `config_overrides`)
- `arp.defaultLogLimit` (1-500)
- `arp.chat.pollIntervalMs` (default: `3000`)
- `arp.chat.autoScroll` (default: `true`)
- `arp.chat.showRawPayloads` (default: `false`)
- `arp.chat.defaultProjectRoot` (default: empty; set base folder for experiment creation)

## Commands

- `ARP: Open Assistant Chat`
- `ARP: Start Experiment`
- `ARP: Answer Clarification`
- `ARP: Confirm Pending Action`
- `ARP: Get Experiment Status`
- `ARP: Get Experiment Logs`
- `ARP: Get Experiment Results`
- `ARP: List Experiments`
- `ARP: Get Experiment Details`
- `ARP: Get Experiment Report`
- `ARP: List Experiment Files`
- `ARP: Read Experiment File`
- `ARP: Retry Experiment`
- `ARP: Abort Experiment`
- `ARP: Check Backend Health`
- `ARP: Get System Metrics`

## Local Development

1. Open `vscode-extension/` as a folder in VS Code.
2. Install dependencies:
   - `npm install`
3. Compile:
   - `npm run compile`
4. Press `F5` to launch Extension Development Host.
5. In your main workspace, start backend server:
   - `uvicorn src.api.app:app --reload --host 127.0.0.1 --port 8000`

## Package Extension

1. `npm install -g @vscode/vsce`
2. `npm install`
3. `npm run compile`
4. `npm run package`

This produces a `.vsix` file that can be installed in VS Code.
