# BeyondPDF

A monorepo project built with Bun workspaces.

## Structure

```
beyondpdf/
├── packages/
│   ├── api/         # Elysia API server
│   ├── web/         # Web application
│   ├── ui/          # Shared UI components
│   └── db/          # Database layer
├── .vscode/         # VS Code settings
├── eslint.config.js # ESLint configuration
├── .prettierrc      # Prettier configuration
└── tsconfig.json    # Root TypeScript config
```

## Getting Started

### Install dependencies

```bash
bun install
```

### Development

Run the API server:

```bash
bun run --filter @beyondpdf/api dev
```

Run all packages in dev mode:

```bash
bun run --workspaces dev
```

### Scripts

| Command                | Description                    |
| ---------------------- | ------------------------------ |
| `bun install`          | Install all dependencies       |
| `bun run lint`         | Run ESLint across all packages |
| `bun run lint:fix`     | Fix ESLint issues              |
| `bun run format`       | Format code with Prettier      |
| `bun run format:check` | Check code formatting          |
| `bun run typecheck`    | Run TypeScript type checking   |

### Filtering by Package

Run commands for specific packages:

```bash
# Run dev for api package only
bun run --filter @beyondpdf/api dev

# Run dev for multiple packages
bun run --filter "@beyondpdf/*" dev
```

## Packages

### @beyondpdf/api

Elysia-based API server.

### @beyondpdf/web

Web application (add your preferred framework).

### @beyondpdf/ui

Shared UI components library.

### @beyondpdf/db

Database client and schema definitions.

## VS Code Setup

This project includes VS Code configuration for:

- Format on save with Prettier
- ESLint auto-fix on save
- Recommended extensions

Install recommended extensions when prompted, or run:

```
Extensions: Show Recommended Extensions
```

## License

MIT
