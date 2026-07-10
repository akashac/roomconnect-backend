# RoomConnect Backend

NestJS, Prisma, PostgreSQL, JWT, and Socket.IO backend for RoomConnect Germany.

## Local development

```bash
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run start:dev
```

The API runs at http://localhost:3000/api and Swagger is available at http://localhost:3000/docs.

## Checks

```bash
npm run lint
npm run build
```

