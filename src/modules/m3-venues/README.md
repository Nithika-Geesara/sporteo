# Module 3 — Venues (`src/modules/m3-venues`)

**Owner:** KPVM Pathirana (245073E)  
**Mount Point:** `/venues/*` (wired in `src/App.tsx` via `M3VenuesRoutes`)

All Venue Owner UI, state, types, mock data, and styles are intentionally isolated inside `src/modules/m3-venues/` so all 5 team members (M1–M5) can develop and merge in parallel with **zero merge conflicts**.

---

## 1. Conflict-Free Folder Structure

```text
src/modules/m3-venues/
├── routes.tsx                          # Nested React Router routes mounted under /venues/*
├── README.md                           # Module documentation & business logic reference
├── styles/
│   └── venues.css                      # Scoped styles (.m3-venues-root / .sporteo-*)
├── types/
│   └── venue-dashboard.ts              # All TypeScript interfaces, nav items & calendar constants
├── data/
│   └── mock-venue-dashboard.ts         # Initial KPIs, approvals, venues, calendar slots, profile
├── context/
│   ├── venue-operations-context.ts     # Context definition + useVenueOperations() hook
│   └── VenueOperationsProvider.tsx     # Shared state store for all /venues/* pages
├── components/
│   ├── icons.tsx                       # Inline SVG icons
│   ├── VenueDashboardShell.tsx         # Persistent sidebar + mobile drawer + <Outlet /> + toast
│   ├── VenueSidebar.tsx                # NavLink sidebar (/venues, /venues/profiles, /venues/calendar, ...)
│   ├── KpiCardsRow.tsx                 # 4-card KPI strip
│   ├── VenueApprovalSection.tsx        # 4-card approval queue + "View All" modal
│   └── VenuesSection.tsx               # 3-column venue cards + "Add" venue modal
└── pages/
    ├── VenueDashboardPage.tsx          # /venues
    ├── VenueProfilePage.tsx            # /venues/profiles
    ├── BookingCalendarPage.tsx         # /venues/calendar
    ├── MaintenancePage.tsx             # /venues/maintenance
    └── VenueSectionPlaceholderPage.tsx # /venues/revenue, /venues/verification
```

### Rules for Future Development (Zero Merge Conflicts)
- Keep all new Venue screens (`Maintenance`, `Revenue & Payouts`, `Profile & Verification`), components, hooks, API services, and styles strictly inside `src/modules/m3-venues/`.
- Register new sub-routes only in `src/modules/m3-venues/routes.tsx` (never edit `src/App.tsx`, `src/components/AppLayout.tsx`, `src/index.css`, or other `src/modules/m*` folders).
- Keep module CSS scoped inside `.m3-venues-root` in `src/modules/m3-venues/styles/venues.css` so it never overrides Tailwind or other teammates' pages.

---

## 2. Routes (`src/modules/m3-venues/routes.tsx`)

| Route | Component | Description |
| --- | --- | --- |
| `/venues` | `VenueDashboardPage` | Venue Owner Dashboard (KPIs, Approval Section, Venues) |
| `/venues/profiles` | `VenueProfilePage` | Venue Profile (`City Sports Arena` gallery, map, facilities, reviews, `Book Now`) |
| `/venues/calendar` | `BookingCalendarPage` | Weekly Slot & Conflict Manager (synced live with approvals) |
| `/venues/maintenance` | `MaintenancePage` | Maintenance Estimation form, Ongoing Maintenance cards, and Completed works |
| `/venues/revenue` | `VenueSectionPlaceholderPage` | Placeholder ready for Revenue & Payouts screen |
| `/venues/verification` | `VenueSectionPlaceholderPage` | Placeholder ready for Profile & Verification screen |

---

## 3. Design Tokens

`src/modules/m3-venues/styles/venues.css` consumes the shared Figma `@theme` tokens from `src/index.css` with exact hex fallbacks:
- `--color-accent` / `#10B981`: primary actions, SPORTEO accent, active nav, `BOOKED` calendar slots
- `--color-dark-primary` / `#090D16`: deep canvas & inputs
- `--color-dark-secondary` / `#263246`: borders, `Share` button, elevated surfaces (`#101724`, `#111826`, `#192334`)
- `--color-light-primary` / `#F8FAFC`: headings, values, prices
- `--color-light-secondary` / `#E9EFF6`: secondary copy & muted opacity tiers

---

## 4. Core Business Logic (`VenueOperationsProvider`)

1. **Dashboard KPIs & Filtering (`VenueDashboardPage`)**
   - `Active Facilities` tracks `venues.length` live.
   - `Today's Bookings` increments when a booking is approved or manually reserved and decrements when a booked slot is released.
   - Top search filters both approval requests and venue cards in real time.
   - Clicking any venue card navigates to `/venues/profiles`.
2. **Approval → Calendar Sync & Conflict Guard (`approveBooking`)**
   - Every slot is keyed by `${month}:${week}:${day}:${slotId}` (e.g. `JAN:1:TUE:08:00-09:00`).
   - Approving a booking (from `/venues` or `/venues/calendar`) first checks `calendarBookings[slotKey]`.
   - If the slot is already booked, approval is blocked with a conflict toast; otherwise the request becomes `approved`, the slot turns `#10B981` (`BOOKED`), `{N} Booking PENDING` decrements, and `Today's Bookings` increments.
3. **Venue Profile `Book Now` → Approval Queue (`createBookingRequest`)**
   - Selecting facility add-ons (`+`/`✓`) and submitting **Book Now** on `/venues/profiles` adds a new `pending` `ApprovalRequest` into shared state, appearing immediately on `/venues` and `/venues/calendar`.
4. **Manual Slot Management (`reserveSlotManually` / `releaseSlot`)**
   - Clicking a `BOOKED` slot on `/venues/calendar` opens reservation details with **Release Slot**.
   - Clicking an `AVAILABLE` slot lists any matching pending requests (one-click **Approve**) or lets the owner manually reserve/block the slot.
5. **Maintenance Estimation & Work Tracking (`createMaintenanceEstimation` / `completeMaintenanceWork`)**
   - Submitting the **Maintenance Estimation** form on `/venues/maintenance` (`Arena name`, `Starting Date`, `Working Hours`, `Maintenance reason`, `Estimated Cost`, `estimated days`, `Additional Details`, `Employee details`) creates a new `ongoing` `MaintenanceRecord`, adds it to **On going Maintenance**, and live-increments the Dashboard's `On going Maintenance` KPI.
   - Clicking **View more details** opens full estimation metadata and lets the owner **Mark as Completed**, moving the record into **Completed works** and decrementing the Dashboard KPI.

---

## 5. Planned AWS + PostgreSQL Integration

Replace the in-memory `useState` mutations in `src/modules/m3-venues/context/VenueOperationsProvider.tsx` with a `src/modules/m3-venues/services/venuesApi.ts` client calling your AWS backend:
- `GET /api/venues/dashboard`
- `POST /api/venues`
- `POST /api/bookings`
- `POST /api/bookings/:id/approve` (PostgreSQL transaction enforcing unique `(venue_id, slot_key)`)
- `POST /api/bookings/:id/reject`
- `POST /api/calendar/slots` / `DELETE /api/calendar/slots/:slotKey`
