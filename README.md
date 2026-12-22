# SPORTEO

**SPORTEO** is a sports operations platform built with **Next.js (App Router)**, **React 19**, **TypeScript**, and **AWS Amplify Gen 2**. It provides a **Venue Owner Dashboard** for managing active sports facilities, reviewing booking approval requests, and tracking operational KPIs and revenue.

---

## Features

- **Venue Owner Dashboard (`/dashboard/venue`)** — Root (`/`) automatically redirects to the Venue Owner Dashboard.
- **KPI Overview Cards** — Live counters for Active Facilities, Today's Bookings (updates when requests are approved), Ongoing Maintenance, and Net Revenue (LKR).
- **Venue Approval Workflow** — Inspect pending booking requests, approve or reject bookings inline with toast feedback, and review both pending and processed requests in the **View All** modal.
- **Active Venues Management** — Browse sports facilities with location, sport category, and ratings, and add new venues via the **Add New Venue** modal.
- **Global Search** — Filter booking approval requests (by requester, venue, or date) and venues (by name, location, or sport) in real time.
- **Responsive Navigation Shell** — Dark-themed desktop sidebar and collapsible mobile drawer covering:
  - Dashboard
  - Venue Profiles *(scaffolded)*
  - Booking calendar *(scaffolded)*
  - Maintenance *(scaffolded)*
  - Revenue & Payouts *(scaffolded)*
  - Profile & Verification *(scaffolded)*

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| UI Library | [React 19](https://react.dev/) |
| Language | [TypeScript 5.9](https://www.typescriptlang.org/) |
| Styling | Custom dark-theme CSS (`app/globals.css`) |
| Backend / Cloud | [AWS Amplify Gen 2](https://docs.amplify.aws/) (`aws-amplify`, `@aws-amplify/backend`, AWS CDK) |
| Linting | [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) (`.oxlintrc.json`) |

---

## Project Structure

```text
sporteo/
├── amplify/                      # AWS Amplify Gen 2 backend definitions
│   ├── auth/resource.ts          # Email-based Cognito authentication config
│   ├── data/resource.ts          # Amplify Data schema (starter Todo model)
│   └── backend.ts                # Backend resource composition
├── app/                          # Next.js App Router pages & styles
│   ├── dashboard/venue/
│   │   ├── layout.tsx            # Venue dashboard layout & shell wrapper
│   │   └── page.tsx              # Venue dashboard entry page
│   ├── globals.css               # Global dark-mode styles & component classes
│   ├── layout.tsx                # Root HTML layout & metadata
│   └── page.tsx                  # Redirects to /dashboard/venue
├── components/dashboard/         # Venue Dashboard UI components
│   ├── KpiCardsRow.tsx           # KPI metric cards
│   ├── VenueApprovalSection.tsx  # Pending approvals grid & "View All" modal
│   ├── VenueDashboardClient.tsx  # Main client state, search, actions & toasts
│   ├── VenueDashboardShell.tsx   # Layout shell, nav context & mobile menu
│   ├── VenueSidebar.tsx          # Desktop sidebar & mobile navigation drawer
│   ├── VenuesSection.tsx         # Venue cards grid & "Add New Venue" modal
│   └── icons.tsx                 # Inline SVG icon components
├── data/
│   └── mock-venue-dashboard.ts   # Initial mock KPIs, approvals, and venues
├── types/
│   └── venue-dashboard.ts        # Shared TypeScript interfaces
├── public/                       # Static assets
├── .oxlintrc.json                # Oxlint configuration
├── package.json                  # Dependencies & npm scripts
└── tsconfig.json                 # TypeScript configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+ (recommended LTS)
- **npm** (included with Node.js)
- **AWS Account & credentials** *(optional — only needed when deploying or running the Amplify Gen 2 cloud sandbox)*

### Installation

```bash
git clone <repository-url>
cd sporteo
npm install
```

### Development Server

Start the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. It will automatically redirect to [http://localhost:3000/dashboard/venue](http://localhost:3000/dashboard/venue).

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Runs the Next.js development server |
| `npm run build` | Builds the application for production |
| `npm run start` | Starts the production Next.js server |
| `npm run lint` | Runs Oxlint across `app`, `components`, `data`, and `types` |

---

## Backend (AWS Amplify Gen 2)

The `amplify/` directory is preconfigured with AWS Amplify Gen 2:

- **Auth (`amplify/auth/resource.ts`)**: Configured with email sign-in.
- **Data (`amplify/data/resource.ts`)**: Currently contains the default starter `Todo` schema using `identityPool` authorization.

> **Note:** The Venue Owner Dashboard currently uses local in-memory seed data from `data/mock-venue-dashboard.ts`. Integrating live persistence will involve defining Venue and Booking models in `amplify/data/resource.ts` and connecting the frontend via `aws-amplify/data`.

To start a personal cloud sandbox environment (requires configured AWS credentials):

```bash
npx ampx sandbox
```

---

## Linting

This project uses **Oxlint** configured in `.oxlintrc.json` with the `react`, `typescript`, and `oxc` plugins:

```bash
npm run lint
```
