# AdonisJS v6 API

Backend API application built with AdonisJS v6, integrated into the monorepo.

## Features

- ✅ AdonisJS v6 with API Starter Kit
- ✅ SQLite database (can be changed to PostgreSQL/MySQL)
- ✅ Access Token authentication
- ✅ Shared constants from `@repo/constants`
- ✅ TypeScript support
- ✅ Hot Module Replacement (HMR) in development

## Getting Started

### Development

```bash
# From root
pnpm dev

# Or specifically for API
pnpm --filter api dev
```

The API will run on `http://localhost:3333`

### Available Scripts

- `pnpm dev` - Start development server with HMR
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm test` - Run tests
- `pnpm lint` - Run ESLint
- `pnpm check-types` - Type check with TypeScript

## Using Shared Constants

This app uses `@repo/constants` package for shared constants:

```typescript
import { HTTP_STATUS, ERROR_CODES, ERROR_MESSAGES, API_ENDPOINTS } from '@repo/constants'

// In routes
router.get('/example', async ({ response }) => {
  return response.status(HTTP_STATUS.OK).json({
    message: 'Success',
  })
})
```

## Example Routes

- `GET /` - Basic hello world with constants info
- `GET /example` - Example route using shared constants
- `GET /error-example` - Example error response using constants

## Database

The app uses SQLite by default. To change database:

1. Update `config/database.ts`
2. Install the appropriate database driver
3. Update `.env` file with database connection details

## Authentication

The app is configured with Access Token authentication. See `config/auth.ts` for configuration.

## Project Structure

```
api/
├── app/
│   ├── controllers/     # Route controllers
│   ├── middleware/      # HTTP middleware
│   ├── models/          # Database models
│   └── exceptions/      # Exception handlers
├── config/              # Configuration files
├── database/
│   └── migrations/     # Database migrations
├── start/
│   ├── routes.ts       # Route definitions
│   └── kernel.ts       # Middleware stack
└── tests/              # Tests
```

## Learn More

- [AdonisJS Documentation](https://docs.adonisjs.com)
- [AdonisJS v6 Guide](https://docs.adonisjs.com/guides/getting-started)



