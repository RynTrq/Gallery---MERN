# MERN Image Gallery

A learning project combining a React frontend, an Express API, MongoDB post storage, and ImageKit image hosting.

## Architecture

| Directory | Responsibility |
| --- | --- |
| `Backend/` | Express API, multipart uploads, MongoDB, ImageKit |
| `Frontend/cloud-service/` | React/Vite create-post and feed interfaces |
| Repository root | Shared dependency declarations used by the original frontend setup |

The frontend currently calls `http://localhost:3003/create-post` directly.

## Run locally

Use Node.js 20.19 or newer, MongoDB, and an ImageKit account.

```bash
git clone https://github.com/RynTrq/Gallery---MERN.git
cd Gallery---MERN
npm ci
cd Backend
npm ci
cp .env.example .env
```

Set `MONGO_URI` and `IMAGEKIT_PRIVATE_KEY` in `Backend/.env`, then run `npm start`.

In another terminal:

```bash
cd Gallery---MERN/Frontend/cloud-service
npm ci
npm run dev
```

Open the Vite address. Both root and frontend dependencies are installed because the original project declares axios and react-router-dom at repository root.

## API

- `POST /create-post` accepts multipart fields `image` and `caption`.
- `GET /create-post` returns stored posts.

## Development limits

This project has no authentication, authorization, upload quota, or comprehensive image validation. Add those controls before deploying a public upload endpoint. ImageKit and MongoDB operations require your own configured credentials.

Generated dependencies and local configuration are excluded from version control; reproduce installations with the lockfiles.

[Portfolio](https://ryntrq.vercel.app) · [GitHub](https://github.com/RynTrq)
