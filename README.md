# NestJS MongoDB starter

Clean NestJS starter for the `jwt-mongodb` branch. Includes only the root
`AppModule`, `AppController`, `AppService`, bootstrap, and starter tests.

## Setup

```sh
npm ci
npm run start:dev
```

The app listens on port `8080` by default (`PORT` overrides it).
`GET /` returns `Hello World!`.

## MongoDB packages

- `@nestjs/mongoose`: `^12.0.2`
- `mongoose`: `^9.13.1` (includes the MongoDB Node.js driver)

Versions match the `relationship-in-monogodb` branch. Packages are installed;
a database connection and schemas can be added when implementing features.

## Checks

```sh
npm run build
npm run lint
npm test
npm run test:e2e
```
