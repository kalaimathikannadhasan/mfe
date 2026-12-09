# Small React Micro Frontend project (Webpack 5 Module Federation)

This project has two apps:

- **App1 (host):** http://localhost:3001
- **App2 (remote):** http://localhost:3002

App1 loads App2 using `React.lazy()` and `Suspense`.

## Requirements
- Node.js 18 or newer
- npm

## 1. Install dependencies

Open two terminals.

Terminal 1:
```bash
cd app2
npm install
npm start
```

Terminal 2:
```bash
cd app1
npm install
npm start
```

Start App2 first so its `remoteEntry.js` is available before App1 tries to load it.

## 2. Open the host app

Visit http://localhost:3001

You should see the App1 heading and the App2 remote component.

## Notes
- Keep both terminals running.
- App2 exposes `./RemoteApp` through Module Federation.
- App1 imports it as `app2/RemoteApp`.
- If you change the remote port, update `app1/webpack.config.js` too.
