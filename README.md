# Gowtham Portfolio

Angular standalone application with Tailwind CSS and static prerendering. The current page includes the header, navigation, and hero; remaining portfolio sections are planned for later phases.

## Requirements

Node.js 22.23.2 and npm 10.9.8 were used for this foundation. The Node version is recorded in `.nvmrc`.

## Development

```bash
npm ci
npm start
```

Open the local URL reported by Angular CLI.

## Build and Test

```bash
npm run build
npm test -- --watch=false
```

The production build prerenders the home page. Publish `dist/gowtham-portfolio/browser` as the Cloudflare Pages build output; no Node.js runtime server is required for the deployed site. See [PROJECT_PLAN.md](PROJECT_PLAN.md) for the architecture and remaining phases.