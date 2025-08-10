# Todos App - Nuxt & Drizzle ORM

Ini adalah aplikasi to-do list *full-stack* yang dibangun dengan Nuxt. Website ini memiliki fitur autentikasi pengguna, sesi berbasis JWT, dan backend yang andal didukung oleh Drizzle ORM dan PostgreSQL.

## 🛠️ Teknologi yang Digunakan

- **Framework**: Nuxt
- **Database ORM**: Drizzle ORM
- **Database**: PostgreSQL
- **Validasi**: Zod
- **Autentikasi**: jsonwebtoken
- **Styling**: Tailwind CSS
- **Bahasa**: TypeScript

## Setup

### Prasyarat

- Node.js (v20.x atau lebih tinggi direkomendasikan)
- pnpm (atau manajer paket pilihan Anda: npm, yarn, bun)
- Database PostgreSQL yang sedang berjalan.

### 1. Clone repositori

```bash
git clone https://github.com/adityakurnias/Every-Dev-Canon-Event.git
cd Every-Dev-Canon-Event
```

### 2. Instal dependensi

```bash
# pnpm
pnpm install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
