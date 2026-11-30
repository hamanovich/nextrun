# NextRun

A production-ready Next.js template with pre-configured authentication, payments, and modern UI components. Skip the setup headaches and focus on building your next big idea.

## ✨ Features

### 🚀 **Next.js 16 + TypeScript**

- **App Router**: Latest Next.js routing with Server Components
- **TypeScript**: Full type safety out of the box
- **Turbopack**: Lightning-fast development builds

### 🔐 **Authentication Ready**

- **Better Auth Integration**: Secure authentication with Google OAuth
- **Session Management**: Persistent user sessions and protected routes
- **User Management**: Complete user account system

### 💳 **Payment Processing**

- **Stripe Integration**: Complete payment processing setup
- **Credit Purchases**: Add usage credits through Stripe Checkout
- **Webhook Support**: Secure payment event handling

### 🤖 **Telegram Bot**

- **Grammy Framework**: Lightweight and type-safe bot framework
- **Session & Conversations**: Stateful multi-step bot flows
- **Rate Limiting**: Built-in API throttling

### 🎨 **Modern UI Components**

- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first styling
- **Dark Mode**: Built-in theme switching
- **Responsive Design**: Mobile-first approach

## Design and customization

The default design is based on [Hamanovich Brand](https://hamanovich.com/brand), using the neutral Mono palette, light and dark themes, spacious public pages and compact account screens. Adapt the identity and content to your product.

- Theme tokens, typography, density and link styles: `src/app/globals.css`.
- Application buttons: `src/components/brand/button.tsx`, composed from shadcn/ui. Generated primitives live in `src/components/ui/`.
- Fonts: `src/lib/fonts.ts`; IBM Plex Sans for interface/body, Literata for expressive public headings and Geist Mono for code. Keep the bundled font license files when redistributing fonts.
- Social cards: `src/lib/og/og-image.tsx`.
- Phone icons: `bun run brand:maskable` makes the existing phone PNGs opaque and regenerates the maskable icon without changing the logo.

Header controls stay compact on every page. Reuse the shared navigation, FAQ, link and code-block compositions when adding pages; retain visible keyboard focus, scrollable long content and 44×44 px touch targets.

Before publishing a derived product, update the logo, favicon, phone icons, manifest, metadata, social cards, public copy and integration settings. Review the Privacy and Terms pages for your own service.

## 🚀 Getting Started

### Prerequisites

- Node.js 24+ and Bun 1.4.5 (the Bun version used by CI and Docker)
- PostgreSQL database (e.g., Neon, Supabase)
- Stripe account (for payments)
- Google OAuth credentials (for authentication)
- Telegram Bot Token (for the bot)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/hamanovich/nextrun.git
   cd nextrun
   ```

2. **Install dependencies**

   ```bash
   bun install
   # or
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

   Fill in your environment variables (all are validated at startup by `src/lib/env.ts`):

   ```env
   # Database (Neon / any PostgreSQL connection string)
   DATABASE_URL="postgresql://user:password@host/db?sslmode=require"

   # Public absolute site URL
   NEXT_PUBLIC_DOMAIN="http://localhost:3000"

   # Authentication (Better Auth + Google OAuth)
   BETTER_AUTH_SECRET="min-32-char-secret (openssl rand -base64 32)"
   BETTER_AUTH_URL="http://localhost:3000"
   GOOGLE_CLIENT_ID="your_google_client_id"
   GOOGLE_CLIENT_SECRET="your_google_client_secret"

   # Stripe (payments)
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."

   # Telegram Bot
   TELEGRAM_BOT_TOKEN="your_telegram_bot_token"

   # Health-check endpoint auth (min 32 chars)
   HEALTH_CHECK_SECRET="min-32-char-random-secret"

   # Umami analytics (optional — leave empty to disable)
   NEXT_PUBLIC_UMAMI_URL="https://analytics.example.com"
   NEXT_PUBLIC_UMAMI_WEBSITE_ID="00000000-0000-0000-0000-000000000000"
   ```

   > **Analytics (Umami).** Both `NEXT_PUBLIC_UMAMI_*` vars are optional — the
   > tracking script is injected only when both are set. The site's
   > Content-Security-Policy is built from `NEXT_PUBLIC_UMAMI_URL`, and with
   > `output: "standalone"` the CSP is baked at build time — so in Docker you
   > must pass `NEXT_PUBLIC_UMAMI_URL` as a `--build-arg` (it is already wired
   > as an `ARG` in the `Dockerfile`), in addition to providing it at runtime.

4. **Set up the database**

   ```bash
   bun run db:push
   ```

5. **Start the development server**

   ```bash
   bun run dev
   # or
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Available Scripts

- `bun run dev` - Start the development server (Turbopack)
- `bun run build` - Build for production (Turbopack)
- `bun run start` - Start the production server
- `bun run icons:check` - Check the manifest and its icons on a running local production server
- `bun run lint` - Run ESLint
- `bun run ts:check` - Type-check with `tsc`
- `bun run format` - Format with Prettier
- `bun run test` - Run the test suite (Vitest)
- `bun run test:coverage` - Run tests with coverage
- `bun run check` - Run `ts:check` + `lint` + `format` + `test`
- `bun run db:push` - Push the Drizzle schema to the database
- `bun run stripe:listen` - Forward Stripe webhooks to localhost
- `bun run bot:dev` - Start the Telegram bot in watch mode

The icon check defaults to `http://127.0.0.1:3000`. Pass the local server URL to `bun run icons:check` if it uses a different port.

## 🏗️ Tech Stack

### Frontend

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible component primitives
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Backend

- **Next.js API Routes** - auth, credits, health, Stripe webhooks
- **Better Auth** - Authentication with Google OAuth
- **Drizzle ORM** - Type-safe database access
- **Neon PostgreSQL** - Serverless Postgres
- **Server Actions** - Type-safe server-side logic
- **Zod** - Runtime validation for inputs and environment variables

### Telegram Bot

- **Grammy** - Telegram bot framework
- **@grammyjs/conversations** - Stateful conversation flows
- **@grammyjs/files** - File handling
- **@grammyjs/transformer-throttler** - API rate limiting

### Payments & Infrastructure

- **Stripe** - Payment processing
- **Docker** - Multi-stage build, standalone output (Node runner)
- **GitHub Actions** - CI builds the image and pushes it to GHCR
- **Coolify / Vercel** - Self-hosted (prod) or Vercel (dev sandbox)

## 📁 Project Structure

```
src/
├── actions/          # Server Actions (Drizzle queries, Stripe)
│   ├── stripe.ts     # Payments
│   └── user.ts       # Session/user + credits
├── app/              # Next.js App Router
│   ├── about/
│   ├── api/          # auth, credits, health, webhooks/stripe
│   ├── auth/         # signin + error pages
│   ├── payment/      # Payment success flow
│   ├── pricing/
│   ├── privacy/
│   ├── profile/      # Protected user dashboard
│   └── terms/
├── bot/              # Telegram bot (grammY)
├── components/       # React components (ui/ is shadcn-generated)
├── db/               # Drizzle schema + DB clients
├── hooks/            # Client hooks (TanStack Query)
├── lib/              # env, auth, utils, helpers
├── test/             # Vitest setup + mocks
├── types/            # Shared types
└── proxy.ts          # Next.js middleware (protects /profile)
```

## 🎯 Usage

### Getting Started with the Template

1. **Clone and Install**

   ```bash
   git clone https://github.com/hamanovich/nextrun.git
   cd nextrun
   bun install
   ```

2. **Configure Environment**
   - Set up your database connection
   - Configure Google OAuth credentials
   - Add your Stripe keys

3. **Customize Your App**
   - Modify the branding and content
   - Add your own pages and components
   - Customize the UI components

### Authentication

- Users can sign in with Google OAuth
- Protected routes are automatically handled
- User sessions are managed securely

### Payment Processing

- Stripe integration is ready to use
- Handle one-time and subscription payments
- Webhook support for payment events

### Telegram Bot

- Create a bot via [@BotFather](https://t.me/BotFather) and copy the token
- Set `TELEGRAM_BOT_TOKEN` in your environment
- Run `bun run bot:dev` to start the bot locally

### Deployment

- **Self-hosted (recommended):** a multi-stage `Dockerfile` (bun builds, Node runs the standalone server) builds the image in CI, pushes it to GHCR, and Coolify pulls + runs it. Server clients initialize lazily, so the build carries **no** server secrets — only `NEXT_PUBLIC_*` are build args; every secret is injected at runtime. The grammY bot runs as a separate process from `Dockerfile.bot`.
- **Vercel:** works as-is (it ignores `output: "standalone"`); handy as a `develop` dev sandbox.
- **Full runbook:** see [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for the end-to-end Coolify migration, the env contract (build-arg vs runtime), and the cutover checklist.

## 📚 Documentation

Per-integration guides live in [`docs/`](docs):

- [`NEON_DRIZZLE_INTEGRATION.md`](docs/NEON_DRIZZLE_INTEGRATION.md) — database layer: Drizzle ORM on Neon Postgres, the two clients (HTTP app / WebSocket bot), schema, and `db:push`.
- [`BETTER_AUTH_INTEGRATION.md`](docs/BETTER_AUTH_INTEGRATION.md) — auth: Better Auth + Google OAuth, server/client session reads, and route protection.
- [`STRIPE_INTEGRATION.md`](docs/STRIPE_INTEGRATION.md) — payments: Stripe checkout, webhooks, and the credit system.
- [`GRAMMY_BOT_INTEGRATION.md`](docs/GRAMMY_BOT_INTEGRATION.md) — the optional grammY Telegram bot (standalone long-polling process).
- [`DEPLOYMENT.md`](docs/DEPLOYMENT.md) — self-hosted Coolify runbook (CI → GHCR → pull + run).

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Siarhei Hamanovich**

- Email: nextrun@hamanovich.com
- LinkedIn: [hamanovich](https://www.linkedin.com/in/hamanovich/)
- Website: [nextrun.hamanovich.com](https://nextrun.hamanovich.com)

## 🐛 Bug Reports

If you find a bug, please open an issue on [GitHub](https://github.com/hamanovich/nextrun/issues) or email us at nextrun@hamanovich.com.

For **security** vulnerabilities, do **not** open a public issue - follow [`SECURITY.md`](SECURITY.md).

## 🤝 Contributing

Contributions are welcome! Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) for local setup, the coding conventions, the commit format (Conventional Commits), and the PR checklist, then submit a Pull Request.

## 📞 Support

- Email: nextrun@hamanovich.com
- GitHub Issues: [Create an issue](https://github.com/hamanovich/nextrun/issues)

---

Made with ❤️ for developers worldwide
