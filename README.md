# Habitto

Mobile-first property management for buildings in Mexico. This repository is the application skeleton: an Expo app, a Next.js app for building administrators, shared TypeScript packages, and a Supabase project layout.

Product screens, database tables, authentication, and third-party integrations are not implemented yet.

## Prerequisites

- Node.js 22.13 or newer. Even-numbered releases only: Expo SDK 58 supports the 22, 24, and 26 lines, and does not support Node 23 or 25. This project was set up with Node 26.3.1.
- pnpm 12.19.0. The version is pinned in the root `package.json`. Corepack 0.34.5 or newer is required. Corepack 0.26 cannot start pnpm 12.
- Git

Install a current Corepack into your Node prefix if `pnpm install` fails with `Cannot find module .../bin/pnpm.cjs`:

```bash
npm install -g corepack@0.36.0
```

These tools are not required to start the apps. They are required later for device builds and the local database:

| Tool | Needed for | This machine |
| --- | --- | --- |
| Xcode (the full app, not only Command Line Tools) | iOS Simulator | Not installed |
| Android Studio, a JDK, and the Android SDK | Android emulator | Not installed |
| Watchman | Faster Metro file watching | Not installed. Metro runs without it |
| Docker | Local Supabase | Not required for the apps |
| Supabase CLI | Local Supabase commands | Not installed globally. Use `pnpm dlx supabase` |

## Project structure

```text
apps/mobile          Native app. Expo SDK 58, Expo Router, TypeScript
apps/web             Administrator web app. Next.js App Router, React Native Web
packages/ui          Shared React Native Reusables components (@habitto/ui)
packages/shared      Shared types and Zod validation (@habitto/shared)
packages/api         Supabase client and TanStack Query (@habitto/api)
supabase             Local Supabase config and an empty migrations directory
```

Buildings are the tenant boundary. A person may belong to more than one building and have a different role in each. Administrators use mobile and web. Council members and residents are mobile-only in the first release. Both apps share types, validation, the API package, and `@habitto/ui`. Each app keeps its own interface.

`@habitto/ui` is React Native Reusables with NativeWind 4 and Tailwind CSS 3. Next.js compiles it with webpack: `react-native` is aliased to `react-native-web`, and `react-native-safe-area-context` is replaced by `apps/web/lib/safe-area-web.tsx`. Turbopack does not apply those aliases inside the NativeWind runtime, so `pnpm dev:web` uses webpack. Import `@habitto/ui` only from client components. Server Components cannot load React Native Web.

React is 19.3.0 in both apps, which is the version Expo SDK 58 requires and Next.js 16 accepts. TypeScript stays on the version each framework pins: TypeScript 6 for Expo and the shared packages, TypeScript 5.9 for Next.js.

## Setup

From the repository root:

```bash
pnpm install
```

The apps start without Supabase credentials. When you have a project, copy the examples and fill them in:

```bash
cp apps/web/.env.example apps/web/.env.local
cp apps/mobile/.env.example apps/mobile/.env.local
```

`SUPABASE_SERVICE_ROLE_KEY` is server-only. Do not prefix it with `NEXT_PUBLIC_` and do not put it in the mobile app. KYC, banking, payment, and email credentials will also stay on the server. Those integrations are not installed.

## Run

In two terminals, from the repository root:

```bash
pnpm dev:web
pnpm dev:mobile
```

- Web: [http://localhost:3000](http://localhost:3000)
- Mobile: Metro at [http://localhost:8081](http://localhost:8081). Open the project from Expo Go, or from a simulator once Xcode or Android Studio is installed.

Other checks:

```bash
pnpm typecheck
pnpm lint
```

## Supabase

`supabase/config.toml` is the local CLI configuration. `supabase/migrations` is empty, and `supabase/seed.sql` has no data. No tables or policies are defined.

With Docker installed, the local stack is:

```bash
pnpm dlx supabase start
```

## Shared packages

`@habitto/shared` exports the building roles `administrator`, `council_member`, and `resident`, validated with Zod.

`@habitto/api` exports:

- `createSupabaseClient` from `@habitto/api/supabase`, which accepts the public URL and anon key only
- `QueryProvider` and `createQueryClient` from `@habitto/api/query`

Client components should import `@habitto/api/query`. That entry does not load the Supabase client.

The placeholder bundle identifiers are `com.habitto.app` on iOS and Android. Change them before shipping.
