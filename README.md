# Journey Builder React Coding Challenge

A React + TypeScript implementation of the Avantos Journey Builder challenge.

## What is implemented

- Fetches the blueprint graph from the provided mock server endpoint.
- Renders the returned form DAG in a clean node-based UI.
- Shows a prefill configuration panel when a form node is selected.
- Allows mapping each target field to:
  - fields from directly dependent forms,
  - fields from transitively dependent forms,
  - global data sources.
- Allows clearing an existing prefill mapping.
- Keeps data-source logic extensible so future source types can be added without changing the UI components.
- Includes a local fallback graph so the UI still opens when the mock server is not running. When the mock server is available, the app uses the real endpoint first.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## Optional mock server

The challenge mock server can be started separately:

```bash
git clone https://github.com/mosaic-avantos/frontendchallengeserver.git
cd frontendchallengeserver
npm start
```

Then run this app in another terminal. The app defaults to:

```bash
VITE_GRAPH_API_BASE=http://localhost:3000
VITE_TENANT_ID=1
VITE_BLUEPRINT_ID=bp_01jk766tckfwx84xjcxazggzyc
```

To force the app to fail instead of using fallback sample data when the server is unavailable:

```bash
VITE_USE_FALLBACK=false npm run dev
```

## Verified commands

```bash
npm install --no-audit --no-fund
npm run build
npm run dev -- --host 127.0.0.1
npm run preview -- --port 4173
```
