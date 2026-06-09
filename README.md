# mini-market

Aplicacio full stack reduida d'e-commerce de cartes TCG de Pokemon.

## Funcionalitats

- API REST segura amb Express, MongoDB i Mongoose.
- Auth amb register, login, logout, JWT, hash de contrasenyes i rols `admin` / `client`.
- CRUD de productes amb RBAC: nomes `admin` pot crear, editar i eliminar.
- Swagger a `/api-docs`.
- Observabilitat: `pino`, `request-id`, `/api/health` i `/api/metrics` protegit.
- Frontend React amb home, login, registre, cataleg, detall, admin i 404.
- Rutes protegides, formularis validats, SEO basic i disseny responsive.
- Docker dev/prod, Dockerfiles multi-stage i GitHub Actions.

## Requisits

- Node.js 20+
- Docker i Docker Compose

## Configuracio

```bash
cp .env.example .env
```

Canvia `JWT_SECRET` abans de produccio. El fitxer `.env` esta ignorat per Git.

## Desenvolupament amb Docker

```bash
docker compose -f docker-compose.dev.yml up --build
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000
- Swagger: http://localhost:4000/api-docs

## Produccio amb Docker

```bash
docker compose -f docker-compose.prod.yml up --build -d
```

El frontend queda exposat a http://localhost:8080.

## Desenvolupament local

```bash
npm run install:all
npm run dev --prefix backend
npm run dev --prefix frontend
```

## Tests i qualitat

```bash
npm test
npm run lint
npm run format
```

## Endpoints principals

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`

### Productes

- `GET /api/products?page=1&limit=10`
- `GET /api/products/:id`
- `POST /api/products` admin
- `PUT /api/products/:id` admin
- `DELETE /api/products/:id` admin

### Observabilitat

- `GET /api/health`
- `GET /api/metrics` autenticat

## Rendiment i seguretat justificats

- `User.email` te index unic per accelerar login/register i evitar duplicats.
- `Product.name` i `Product.active` tenen index per cerques i filtratge del cataleg.
- Les respostes d'usuari no retornen `password`; el model el marca amb `select: false` i les respostes usen DTOs.
- Productes inclou paginacio basica amb `page` i `limit`.
- Dades d'entrada validades amb `express-validator`.
- Rutes admin protegides amb middleware JWT i RBAC.
- `/api/metrics` esta protegit amb JWT.
- CORS es configura amb `CORS_ORIGIN`.
- Secrets via `.env`; `.gitignore` evita pujar-los.

## Usuari admin

Per crear un admin en desenvolupament pots registrar un usuari i canviar el rol a MongoDB:

```js
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```
