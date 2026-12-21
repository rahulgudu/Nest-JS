# NestJS starter

Minimal NestJS application with an empty root module and application bootstrap.
There are no controllers, services, feature modules, or database connections.

## Setup

```sh
npm ci
```

Set `SUPABASE_URL` in `.env` to your Supabase project URL, such as
`https://your-project-ref.supabase.co`. Use the project's user access token as
the bearer token for `GET /employees`.

## Run

```sh
npm run start:dev
```

The application listens on port `8080` by default. Set `PORT` to override it.
All routes return 404 until controllers are added.

## Checks

```sh
npm run build
npm run lint
npm test
npm run test:e2e
```

Vitest is configured to succeed when no tests exist. Add tests alongside new features.
