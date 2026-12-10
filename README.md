<div align="center">

# Doozy

**A friendly, fast task manager with daily, weekly and monthly views.**

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-RTK_Query-764ABC?logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

</div>

---

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running the App](#running-the-app)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
  - [Routing](#routing)
  - [Authentication Flow](#authentication-flow)
  - [State Management](#state-management)
- [Backend API Contract](#backend-api-contract)


---

## About

Doozy is a task management web app built with the Next.js App Router. Tasks are organised by category (Work, Hobby, Personal), carry a priority and a status, and can be viewed as a simple list or on a daily, weekly or monthly timeline.

This repository contains the **frontend only**. It talks to a separate REST API and relies on cookie-based authentication, so a compatible backend must be running (see [Backend API Contract](#backend-api-contract)).

## Features

- **Authentication**: register, log in and log out, with automatic access-token refresh and protected dashboard routes.
- **Task CRUD**: create, view, edit, complete and delete tasks.
- **Categories**: Work, Hobby and Personal, each with its own page; the dashboard home links to all of them.
- **Priorities and statuses**: `high` / `medium` / `low` priorities, `pending` / `completed` statuses, and automatic "missed" detection for overdue tasks.
- **Multiple views**: list, daily, weekly and monthly layouts.
- **Filtering and sorting**: filter by status, priority, date range, today and missed; sort by latest or oldest.
- **Search**: in-page search plus a global search modal with debounced queries.
- **Task preview panel**: a side panel for inspecting and editing a task without leaving the list.
- **Responsive UI**: collapsible sidebar on desktop and a drawer on mobile.
- **Loading and error states**: skeleton loaders per view, retry on failure, and toast notifications for API errors.

## Tech Stack

| Area            | Technology                                                                 |
| --------------- | -------------------------------------------------------------------------- |
| Framework       | [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components) |
| UI library      | [React 19](https://react.dev)                                              |
| Language        | [TypeScript](https://www.typescriptlang.org) (strict mode)                 |
| State and data  | [Redux Toolkit](https://redux-toolkit.js.org) + RTK Query                  |
| Styling         | [Tailwind CSS 4](https://tailwindcss.com)                                  |
| Icons           | [lucide-react](https://lucide.dev)                                         |
| Dates           | [date-fns](https://date-fns.org)                                           |
| Notifications   | [Sonner](https://sonner.emilkowal.ski)                                     |
| Fonts           | Fredoka and Syncopate via `next/font/google`                               |
| Linting         | ESLint 9 with `eslint-config-next`                                         |

## Getting Started

### Prerequisites

- **Node.js** 20.9 or newer
- **npm** (a `package-lock.json` is committed, so npm is the expected package manager)
- A running instance of the Doozy backend API

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/ajoad-0139/DOOZY.git
cd DOOZY

# 2. Install dependencies
npm install
```

### Environment Variables

Copy the example file and adjust it for your setup:

```bash
cp env.local.example .env.local
```

| Variable                         | Required | Description                                  | Example                        |
| -------------------------------- | :------: | -------------------------------------------- | ------------------------------ |
| `NEXT_PUBLIC_DOOZY_API_BASE_URL` |   Yes    | Base URL of the backend API (no trailing `/`) | `http://localhost:8000/api/v1` |

> **Note:** `.env*` files are git-ignored. Never commit real credentials. Because the variable is prefixed with `NEXT_PUBLIC_`, it is embedded in the client bundle, so only put non-secret values in it.

### Running the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root route redirects to `/dashboard`, and unauthenticated visitors are sent to `/auth/login`.

For a production build:

```bash
npm run build
npm run start
```

## Available Scripts

| Script          | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start the development server             |
| `npm run build` | Create an optimised production build     |
| `npm run start` | Serve the production build               |
| `npm run lint`  | Run ESLint                               |

## Project Structure

```
DOOZY/
├── app/                      # App Router routes and layouts
│   ├── auth/                 #   /auth/login, /auth/register
│   ├── dashboard/            #   Protected area
│   │   └── tasks/[slug]/     #   Tasks filtered by category
│   ├── layout.tsx            #   Root layout (fonts, Redux provider, toaster)
│   ├── providers.tsx         #   Client-side Redux provider
│   └── globals.css
├── components/
│   ├── auth/                 # Login and register forms
│   ├── cards/                # Task cards and the task preview panel
│   ├── containers/           # Data-fetching containers
│   ├── forms/                # Task creation form
│   ├── modals/               # Create, delete and search modals
│   ├── navbars/              # Sidebar, topbar
│   ├── others/               # Filters, app bootstrap
│   ├── skeletons/            # Loading placeholders
│   ├── ui/                   # Small shared UI pieces (breadcrumb)
│   └── views/                # Generic, daily, weekly and monthly views
├── hooks/                    # Reusable hooks (debounce, media query)
├── lib/                      # Constants and helper functions
├── public/                   # Static assets
├── redux/
│   ├── features/
│   │   ├── api/              # RTK Query endpoints (auth, tasks, base API)
│   │   ├── auth.ts           # Current-user slice
│   │   ├── tasks.ts          # Viewed task, delete target, filters
│   │   └── utils.ts          # UI state (sidebar, modals, selected view)
│   └── lib/                  # Store, typed hooks, error-toast middleware
├── types/                    # Shared TypeScript types
├── middleware.ts             # Route protection and token refresh
├── next.config.ts
└── env.local.example
```

## Architecture

### Routing

| Route                      | Description                                           |
| -------------------------- | ----------------------------------------------------- |
| `/`                        | Redirects to `/dashboard`                             |
| `/auth`                    | Redirects to `/auth/login`                            |
| `/auth/login`              | Log in                                                |
| `/auth/register`           | Create an account                                     |
| `/dashboard`               | Landing page with category shortcuts                  |
| `/dashboard/tasks`         | All tasks                                             |
| `/dashboard/tasks/[slug]`  | Tasks for a category: `work`, `personal` or `hobby`   |

### Authentication Flow

Authentication uses **HTTP-only cookies** (`access_token` and `refresh_token`) issued by the backend.

1. **Route protection** — `middleware.ts` runs on `/dashboard/:path*`. It validates the session by calling `GET /auth/me`; on a `401` it attempts `POST /auth/refresh`, forwards any new cookies to the browser, and otherwise redirects to `/auth/login`.
2. **Return to where you were** — before redirecting, the middleware stores the requested path in a short-lived `redirect_after_login` cookie.
3. **Client-side refresh** — `redux/features/api/base_api.ts` wraps RTK Query's `fetchBaseQuery` with re-auth logic: on a `401` from a non-auth endpoint it triggers a single shared refresh request, then retries the original call.
4. **Session bootstrap** — on load, the `Bootstrap` component fetches `/auth/me` and stores the user in Redux.
5. **Logout** — calls `POST /auth/logout`, clears local and session storage and Cache API entries, then performs a full redirect to the login page.

### State Management

| Slice / API | Responsibility                                                       |
| ----------- | -------------------------------------------------------------------- |
| `auth`      | The signed-in user                                                   |
| `tasks`     | Currently previewed task, task pending deletion, list filters        |
| `utils`     | Sidebar expansion, modal visibility, selected view (daily/weekly/…)  |
| `baseApi`   | RTK Query cache for server data; `Task` tag drives cache invalidation |

A small error middleware (`redux/lib/error_handler_middleware.ts`) surfaces any rejected request as a toast, using `getErrorMessage` to produce a friendly message.

## Backend API Contract

The frontend expects the following endpoints under `NEXT_PUBLIC_DOOZY_API_BASE_URL`. Successful task responses are wrapped as `{ "data": ..., "message": "..." }`.

**Auth**

| Method | Endpoint         | Body                              | Notes                          |
| ------ | ---------------- | --------------------------------- | ------------------------------ |
| POST   | `/auth/register` | `{ username, email, password }`   | Returns the user               |
| POST   | `/auth/login`    | `{ username, password }`          | Sets auth cookies              |
| POST   | `/auth/refresh`  | —                                 | Rotates the access token cookie |
| POST   | `/auth/logout`   | —                                 | Clears cookies                 |
| GET    | `/auth/me`       | —                                 | Returns `{ id, username }`     |

**Tasks**

| Method | Endpoint      | Description                                                                                   |
| ------ | ------------- | --------------------------------------------------------------------------------------------- |
| GET    | `/tasks`      | List tasks. Query params: `status`, `priority`, `category`, `search`, `sort_by`, `start_date`, `end_date`, `today`, `missed` |
| GET    | `/tasks/:id`  | Fetch one task                                                                                |
| POST   | `/tasks`      | Create a task                                                                                 |
| PATCH  | `/tasks/:id`  | Partially update a task                                                                       |
| DELETE | `/tasks/:id`  | Delete a task                                                                                 |

**Task shape**

```ts
type Task = {
  id: string | number;
  title: string;
  description: string;
  category: "personal" | "hobby" | "work" | undefined;
  priority: "high" | "medium" | "low";
  status: "pending" | "completed" | undefined;
  startDate: string; // ISO 8601
  endDate: string;   // ISO 8601
};
```

> Because the browser sends cookies cross-origin to the API, the backend must enable CORS with credentials for the frontend's origin (for example `http://localhost:3000` in development).
