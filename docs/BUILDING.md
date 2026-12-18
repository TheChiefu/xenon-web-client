# Building Web Client

## Requirements

Requires Node.js `^20.19.0` or `>=22.12.0`, which includes npm.

System packages may provide an older version, if so install it with
[nvm](https://github.com/nvm-sh/nvm) or from [nodejs.org](https://nodejs.org).

### Linux

```bash
# Arch
sudo pacman -S nodejs npm

# Debian, Ubuntu, Fedora, and others, through nvm
nvm install --lts
```

### macOS

```bash
brew install node
```

### Windows

```powershell
winget install OpenJS.NodeJS.LTS
```

## Build

Install dependencies from the lockfile, then build:
```bash
npm ci
npm run build
```

The built files are written to `dist`.

## Standalone Build

For running the web client without a web server:
```bash
npm run build:standalone
```

The built files are written to `dist-standalone`. Open `dist-standalone/index.html`
in a browser directly from disk.

A page opened from disk cannot use push notifications or be added as an app. Its
origin is `null`, so it can only connect to servers that allow every origin (`"*"`)
or list `"null"` in `allowed_origins`.

> [!WARNING]
> Browsers may share storage between all pages opened from disk, so other local HTML
> files can read the saved login. Only open trusted files from disk while signed in.

## Development Server

```bash
npm run dev
```

Serves the web client with live reload, reachable from other devices on the
network. The login form starts empty in development, so enter the server's
address, such as [http://localhost:3000](http://localhost:3000).

## Type Checking

```bash
npm run check
```

Runs `svelte-check` on the Svelte and TypeScript sources, and `tsc` on the Vite
configuration.
