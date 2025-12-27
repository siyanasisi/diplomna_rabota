# Server

Local development notes

- Copy `.env.example` to `.env` and set `DATABASE_URL` and `JWT_SECRET`.

- To run in development (TypeScript):

```powershell
cd server
npm install
npm run dev
```

- To build and run the compiled JS:

```powershell
cd server
npm run build
npm start
```

- To initialize Prisma client and push schema (requires Postgres running):

```powershell
npx prisma generate
npx prisma db push
```

Dev-only admin endpoint

- `GET /admin/users` requires header `x-admin-key` set to the value of `JWT_SECRET` in `.env`.
