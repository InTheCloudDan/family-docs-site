# ClanCal Public Docs Site

This site is built with [Docusaurus](https://docusaurus.io/) (TypeScript) and intended to be deployed at `https://docs.clancal.com/`.

## Installation

```bash
npm ci
```

## Local Development

```bash
npm start
```

Most changes are reflected live without having to restart the server.

## Environment

Copy the example env file and fill in values as needed:

```bash
cp .env.example .env
```

Only Algolia **search-only** keys should be used here (never admin keys).

## Verify

```bash
npm run verify
```

This runs:
- Public-scope checks (guards against accidentally including excluded content)
- A production build

## Writing guidelines (internal)

Docs voice and style lives at `internal/VOICE_AND_STYLE.md` (not deployed to the public site).

## VM Deployment (alongside marketing site)

This repo includes additive deployment artifacts:
- `docker-compose.yml` binds the docs container to `127.0.0.1:3001`
- `ansible/playbook.yml` provisions `docs.clancal.com` as a new Nginx vhost and proxies to `127.0.0.1:3001`

## Build

```bash
npm run build
```

This command generates static content into the `build` directory.
