# SPORTEO — Venue Owner Frontend (React + Vite)

Frontend web application for **SPORTEO Sports Operations** (Venue Owner module), built with **React 19**, **TypeScript**, and **Vite 8**. Designed to connect to a separate **AWS cloud backend** (API Gateway / Lambda / AWS Amplify + PostgreSQL).

---

## 1. Tech Stack & Design System

- **Frontend Framework:** React 19 + TypeScript 5.9 + Vite 8
- **Styling:** Native CSS with centralized `:root` design tokens (`src/styles/dashboard.css`)
- **Linting:** Oxlint (`npm run lint`)
- **Cloud / Backend Target (Separate):** AWS + PostgreSQL (with `amplify/` workspace scaffolding preserved)

### Color Palette (`src/styles/dashboard.css`)
| Token | Hex | Usage |
| --- | --- | --- |
| `--color-primary` | `#10B981` | SPORTEO brand/accent bar, active nav text, `Approve`, `Add`, `Book Now`, `+` facility toggles, `BOOKED` calendar slots, KPI positive deltas |
| `--color-bg-deep` | `#090D16` | Page canvas background, search/form input backgrounds |
| `--color-surface-slate` | `#263246` | Card/input/modal borders, `Share` button, active controls, derived elevated card surfaces (`#101724`, `#111826`, `#192334`) |
| `--color-text-light` | `#F8FAFC` | Headings, KPI figures, venue/facility titles, prices, button labels |
| `--color-text-soft` | `#E9EFF6` | Body text, contact info, operating hours, muted opacity tiers (`68%` / `48%`) |

---

## 2. Project Structure

```text
sporteo/
├── index.html                                  # Vite HTML entry (mounts #root)
├── vite.config.ts                              # Vite + @vitejs/plugin-react config
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── package.json                                # dev, build, lint, preview scripts
├── public/                                     # Static assets (favicon.svg, icons.svg)
├── amplify/                                    # AWS Amplify backend placeholder config
└── src/
    ├── main.tsx                                # React root mounting + global CSS import
    ├── App.tsx                                 # Central shared state, routing, & business logic
    ├── styles/
    │   └── dashboard.css                       # Full theme tokens & responsive layout CSS
    ├── types/
    │   └── venue-dashboard.ts                  # TypeScript interfaces & calendar constants
    ├── data/
    │   └── mock-venue-dashboard.ts             # Initial KPIs, approvals, venues, calendar slots, profile
    └── components/
        └── dashboard/
            ├── icons.tsx                       # Zero-dependency inline SVG icons
            ├── VenueDashboardShell.tsx         # Persistent sidebar, mobile drawer, top status badge
            ├── VenueSidebar.tsx                # Navigation menu (Dashboard, Venue Profiles, Booking Calendar, ...)
            ├── VenueDashboardView.tsx          # Dashboard screen (search, KPIs, approvals, venues)
            ├── KpiCardsRow.tsx                 # 4-card KPI metric strip
            ├── VenueApprovalSection.tsx        # 4-card approval queue + "View All" modal
            ├── VenuesSection.tsx               # 3-column venue cards + "Add" venue modal
            ├── VenueProfileView.tsx            # Single venue profile (Gallery, Map, Facilities, Reviews, Book Now)
            └── BookingCalendarView.tsx         # Weekly Slot & Conflict Manager + slot modals
```

---

## 3. Navigation & Routing Logic (`src/App.tsx`)

The app runs as a lightweight single-page application using the browser History API (`window.history.pushState` + `popstate` listener) with zero external router dependencies:

| Sidebar Item | URL Path | Rendered View |
| --- | --- | --- |
| `Dashboard` | `/dashboard/venue` | `VenueDashboardView` |
| `Venue Profiles` | `/dashboard/venue/profiles` | `VenueProfileView` |
| `Booking Calendar` | `/venue/calendar` | `BookingCalendarView` |
| `Maintenance`, `Revenue & Payouts`, `Profile & Verification` | `/dashboard/venue` | Section placeholder panel inside `VenueDashboardView` |

- Clicking any venue card in the Dashboard's **Venues** section navigates directly to **Venue Profiles** (`/dashboard/venue/profiles`).
- Browser Back/Forward buttons stay synchronized via `popstate`.

---

## 4. Core Business Logic & State Flows

All operational state (`approvals`, `venues`, `calendarBookings`, `todaysBookings`, `selectedApprovalId`, and toast notifications) is lifted into `src/App.tsx` so changes on any screen immediately reflect across the entire application.

### A. Venue Owner Dashboard (`VenueDashboardView.tsx`)
1. **Dynamic KPIs (`KpiCardsRow.tsx`)**
   - `Active Facilities`: Calculated live from `venues.length` (zero-padded, e.g., `03` → `04` when a new venue is added).
   - `Today's Bookings`: Starts at `28`; increments (`+1`) whenever a pending booking is approved or a slot is manually reserved, and decrements (`-1`, clamped at `0`) if a booked slot is released on the calendar.
   - `On going Maintenance` (`02`) and `Net Revenue (90%)` (`LKR 342K`): Seeded from `INITIAL_VENUE_DASHBOARD_DATA`.
2. **Unified Live Search**
   - Filters pending/all approval requests by `requesterName`, `venueName`, or `dateLabel`.
   - Filters venue cards by `name`, `location`, or `sport`.
3. **Venue Approval Queue (`VenueApprovalSection.tsx`)**
   - Displays the first **4 pending requests** (`status === 'pending'`).
   - Supports card selection highlight (`selectedApprovalId`, defaults to `apr-4`). When the selected card is approved or rejected, selection automatically advances to the next pending request (`selectNextPending`).
   - Clicking **View All →** opens a modal listing both pending and processed (`approved` / `rejected`) requests.
4. **Adding Venues (`VenuesSection.tsx`)**
   - Clicking **Add** opens a modal (`Venue Name`, `Location`, `Sport Category`, optional `Cover Image URL`).
   - Submitting appends the new `VenueItem` to state, falls back to an inline SVG court graphic if no/broken image URL is provided, and increments `Active Facilities`.

---

### B. Booking Approval → Calendar Sync & Conflict Manager (`App.tsx` + `BookingCalendarView.tsx`)

1. **Deterministic Calendar Slot Addressing**
   - Every calendar cell is uniquely addressed by:
     ```ts
     slotKey = `${month}:${week}:${day}:${slotId}`
     // Example: "JAN:1:TUE:08:00-09:00"
     ```
   - Supported dimensions (`src/types/venue-dashboard.ts`):
     - **Months:** `JAN` – `DEC` (default `JAN`)
     - **Weeks:** `week 1` – `week 5` (default `week 1`)
     - **Days:** `MON`, `TUE`, `WED`, `THU`, `FRI`, `SAT`, `SUN`
     - **Time Slots:** `8.00 -9.00`, `9.30-10.30`, `11.00-12.00`, `12.30 -13.30`, `14.00 -15.00`, `15.30 -16.30`
   - Bookings are stored in a lookup map `Record<string, CalendarSlotBooking>` (`calendarBookings`) for $O(1)$ slot status and conflict lookups.

2. **Approving a Booking (`handleApproveBooking`)**
   - Triggered from **either**:
     - Dashboard → **Venue Approval Section** (`Approve` button or `View All` modal), **or**
     - Booking Calendar → **`N Booking PENDING`** pill modal, **or**
     - Booking Calendar → clicking an **AVAILABLE** slot that has matching pending requests.
   - **Conflict Guard:** Before approving, `handleApproveBooking` checks `calendarBookings[slotKey]`.
     - If already booked, approval is **blocked**, the request stays pending, and a conflict toast is shown (`Conflict: ... is already booked`).
     - In the Pending Approvals modal on the Booking Calendar, conflicting requests are also tagged with a red `Conflict` badge.
   - **On Success:**
     1. Marks `ApprovalRequest.status = 'approved'`.
     2. Writes a `CalendarSlotBooking` (`source: 'approved-request'`) into `calendarBookings[slotKey]`, immediately flipping that slot tile from dark (`AVAILABLE`) to `#10B981` (`BOOKED`).
     3. Decrements the `{N} Booking PENDING` badge counter on the Booking Calendar.
     4. Increments `Today's Bookings` on the Dashboard (`+1`).
     5. Shows a confirmation toast with the exact Month/Week/Day/Time booked.

3. **Rejecting a Booking (`handleRejectBooking`)**
   - Marks `ApprovalRequest.status = 'rejected'`.
   - Removes the request from the pending approval queue and decrements `{N} Booking PENDING` without modifying `calendarBookings`.

4. **Manual Slot Management (Clicking Calendar Tiles)**
   - **Clicking a `BOOKED` tile (green):** Opens the Slot Details modal showing `bookedBy`, `venueName`, booking source (`Approved from Dashboard`, `Reserved manually`, or `Existing reservation`), and a **Release Slot** action (`handleReleaseSlot`) that removes the reservation and frees the tile back to `AVAILABLE`.
   - **Clicking an `AVAILABLE` tile (dark):** Shows any pending approval requests targeting that exact slot (with one-click **Approve**) plus a **Reserve Manually** form (`handleReserveSlotManually`) for walk-ins or maintenance blocks.

---

### C. Venue Profile & Booking Submission (`VenueProfileView.tsx`)

1. **Gallery & Lightbox:** 3-column responsive photo grid with offline SVG fallbacks (`onError`) and full-size modal preview on click.
2. **Location Map:** Embedded vector street map (`StreetMapVisual`) with venue location pin (works offline with zero third-party API key or iframe blocks).
3. **Facilities & Add-on Selection:**
   - Dedicated `Search for facilities ...` input (plus top-bar global search) filters facility cards in real time.
   - Clicking a facility's `+` button toggles it in `selectedFacilityIds` (`+` ↔ `✓`) and includes it automatically in the **Book Now** modal summary.
4. **Share & Book Now Flow (`handleCreateBookingRequest`):**
   - **Share** copies the current URL via `navigator.clipboard` and shows toast feedback.
   - **Book Now** lets a user choose `Customer / Team Name`, `Month`, `Week`, `Day`, and `Time Slot` (alongside any toggled facility add-ons).
   - Submitting creates a new **pending** `ApprovalRequest` (`status: 'pending'`), which immediately appears in:
     - Dashboard → **Venue Approval Section**, and
     - Booking Calendar → **`{N} Booking PENDING`** modal and matching slot cell.
   - Once the owner approves that request, the selected calendar slot flips to **`BOOKED`** automatically.

---

## 5. Local Development Commands

```bash
# Start Vite dev server
npm run dev

# Type-check (tsc -b) and build production bundle
npm run build

# Run Oxlint checks
npm run lint

# Preview production build locally
npm run preview
```

---

## 6. Planned AWS + PostgreSQL Backend Integration Points

When connecting to your separate AWS backend, replace the client-side state mutations in `src/App.tsx` with REST/GraphQL calls matching these contracts:

| Frontend Action (`src/App.tsx`) | Suggested Endpoint | PostgreSQL Table / Operation |
| --- | --- | --- |
| Initial dashboard load | `GET /api/owner/dashboard` | Aggregate `venues`, `bookings`, `maintenance_tickets`, `payouts` |
| Approve booking (`handleApproveBooking`) | `POST /api/bookings/:id/approve` | Transaction: check unique `(venue_id, slot_key)` conflict → update `bookings.status = 'approved'` → insert `calendar_slots` |
| Reject booking (`handleRejectBooking`) | `POST /api/bookings/:id/reject` | Update `bookings.status = 'rejected'` |
| Create venue (`handleAddVenue`) | `POST /api/venues` | Insert into `venues` (with S3 image URL) |
| Submit booking (`handleCreateBookingRequest`) | `POST /api/bookings` | Insert into `bookings` (`status = 'pending'`) |
| Manual slot block / release | `POST /api/calendar/slots` / `DELETE /api/calendar/slots/:slotKey` | Insert or delete in `calendar_slots` |
