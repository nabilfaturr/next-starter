Next Starter

A modern starter template using **Next.js 16**, **React 19**, and **Turborepo**. Designed for development speed with a clean and type-safe monorepo structure.

## 🛠️ Tech Stack

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **Runtime & Package Manager:** [Bun](https://bun.sh/)
- **Monorepo Tooling:** [Turborepo](https://turbo.build/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) & [Radix UI](https://www.radix-ui.com/)
- **Database & ORM:** [Drizzle ORM](https://orm.drizzle.team/) & [LibSQL/Turso](https://turso.tech/)
- **Authentication:** [Better Auth](https://better-auth.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Components:** [Shadcn UI](https://ui.shadcn.com/) (Customized)

## 📁 Project Structure

This project uses a monorepo structure to separate applications and supporting packages:

- `apps/web`: Main Next.js application.
- `packages/db`: Database configuration and Drizzle schemas.
- `packages/config-typescript`: Shared TypeScript configuration.

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/nabilfaturr/next-starter.git
cd next-starter-v2
```

### 2. Install Dependencies

Make sure you have [Bun](https://bun.sh/) installed.

```bash
bun install
```

### 3. Environment Configuration

Create a `.env` file in the root or in `apps/web` (adjust based on library needs).

```bash
cp apps/web/.env.example apps/web/.env # If available
```

### 4. Run Development Mode

```bash
bun dev
```

The application will run at `http://localhost:3000`.

## 📜 Main Scripts

- `bun dev`: Run all applications in development mode.
- `bun build`: Build all applications for production.
- `bun lint`: Run linter across the entire workspace.
- `bun type-check`: Run TypeScript type checking.

## ✨ Key Features

- ✅ **Feature-based Architecture**: Organized code based on features in `apps/web/src/features`.
- ✅ **Type-safe Database**: Consistent Drizzle ORM integration.
- ✅ **Modern Auth**: Ready-to-use authentication using Better Auth.
- ✅ **Dark Mode Support**: Powered by `next-themes`.
- ✅ **Optimized Build**: Thanks to Turborepo and Bun.
