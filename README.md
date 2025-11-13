# CUSTOM BOILER PLATE MONOREPO NEST + NEXT FROM MY SELF 🔥

This is a monorepo for NEST + NEXT, managed by [Turborepo](https://turbo.build/repo).

## Structure

This monorepo includes the following apps and packages:

### Apps

- `apps/api`: A NestJS application
- `apps/web`: a Next.js app

### Packages

- `packages/contracts`: Zod schemas for validation
- `packages/core`: Core business logic
- `packages/eslint-config`: Shared ESLint configurations
- `packages/prisma`: Prisma schema and client
- `packages/typescript-config`: Shared `tsconfig.json`s
- `packages/ui`: Shared React components
- `packages/utils`: Shared utility functions

## Getting Started

To get started with this monorepo, you'll need to have [pnpm](https://pnpm.io/) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/falahyan/BAKAS_v3.git
   ```
2. Install dependencies:
   ```bash
   pnpm install
   ```

### Development

To start the development servers for all apps, run the following command:

```bash
pnpm dev
```

## Available Scripts

The following scripts are available at the root of the monorepo:

- `build`: Build all apps and packages
- `dev`: Start all apps in development mode
- `lint`: Lint all apps and packages
- `format`: Format all files with Prettier
- `check-types`: Type-check all packages
- `postinstall`: Generate Prisma client after installation
