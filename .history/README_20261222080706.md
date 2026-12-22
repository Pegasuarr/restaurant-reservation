# Olive & Ember — Restaurant Table Reservation System

A modern, responsive **Restaurant Table Reservation System** built with **Vue.js 3 (Composition API `<script setup>`)**, **Vue Router**, **Tailwind CSS**, and **Browser LocalStorage**. Designed as a Web Development I university mini project, it enables guests to browse table availability and book tables online while allowing restaurant staff to manage reservations and monitor daily operations.

---

## 1. Technologies Used

- **Vue.js 3** (Composition API with `<script setup>`)
- **JavaScript (ES6+)**
- **Vue Router 4** (Client-side multi-page navigation)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Vite** (Development server & production bundler)
- **Lucide Vue Next** (UI icons)
- **Browser LocalStorage** (Persistent client-side storage, no backend required)

---

## 2. Project Structure

```text
restaurant-reservation/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.vue
    ├── main.js
    ├── assets/
    │   └── main.css
    ├── components/
    │   ├── Footer.vue
    │   ├── Navbar.vue
    │   ├── StatCard.vue
    │   └── StatusBadge.vue
    ├── router/
    │   └── index.js
    ├── stores/
    │   └── reservationStore.js
    └── views/
        ├── HomeView.vue
        ├── ReservationView.vue
        ├── TableAvailabilityView.vue
        ├── ManageReservationsView.vue
        ├── DashboardView.vue
        ├── ContactView.vue
        └── FeedbackView.vue
```

---

## 3. Installation & Running Instructions

### Prerequisites
- **Node.js** (v18 or higher recommended) and **npm**

### Steps to Run Locally
1. Open a terminal in the project root folder (`restaurant-reservation`).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal (typically `http://localhost:5173`).

### Production Build
To verify or generate a production build:
```bash
npm run build
```
To preview the production build locally:
```bash
npm run preview
```

---

## 4. Pages & Features

1. **Home Page (`/`)** — Elegant restaurant landing page with introduction, dining services, live table/rating highlights, and booking calls-to-action.
2. **Table Availability (`/tables`)** — Interactive floor-plan grid of 10 restaurant tables (`T1`–`T10`, capacities 2–10) with date, time slot, and capacity filters, plus direct table selection.
3. **Table Reservation (`/reserve`)** — Complete booking form with validation, past-date prevention, table capacity checks, and duplicate reservation prevention (same table + date + time).
4. **Reservation Management (`/manage`)** — Staff table displaying Reservation ID, Customer Name, Email, Phone, Date, Time, Guests, Table Number, Status, and Actions (search, status filter, inline status update, edit, cancel, delete, and reset demo data).
5. **Staff Dashboard (`/dashboard`)** — Overview cards for Total Reservations, Today's Reservations, Available Tables, Reserved Tables, guest satisfaction score, and Recent Reservations.
6. **Contact Page (`/contact`)** — Validated inquiry form (`Name`, `Email`, `Subject`, `Message`) plus restaurant contact details and submitted inquiry list.
7. **Guest Feedback (`/feedback`)** — Interactive 1–5 star rating and review form with live average rating calculation and submitted review cards.

---

## 5. Vue.js Concepts Demonstrated

| # | Concept | Where Implemented |
|---|---------|-------------------|
| 1 | `v-model` | All form inputs (`ReservationView.vue`, `ContactView.vue`, `FeedbackView.vue`, `ManageReservationsView.vue`, `TableAvailabilityView.vue`) |
| 2 | `ref()` | Reactive form objects, alert messages, filters, and store arrays (`reservationStore.js`, all views) |
| 3 | `@submit.prevent` | Form submissions in `ReservationView.vue`, `ContactView.vue`, `FeedbackView.vue` |
| 4 | `@input` & `@change` | `@input="clearMessages"` to clear errors while typing; `@change` on date/time/guests/status selectors |
| 5 | `required` | HTML5 `required` attribute on mandatory form fields |
| 6 | Email Validation | Regex validation (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) in `ReservationView.vue` and `ContactView.vue` |
| 7 | Number Validation | Phone format regex and guest count range (`1–10`) + table capacity validation in `ReservationView.vue` |
| 8 | `v-if` / `v-else` | Conditional error/success banners, empty states, and table status buttons |
| 9 | `computed()` | `totalReservations`, `todayReservations`, `availableTablesTodayCount`, `reservedTablesTodayCount`, `averageRating`, `filteredReservations`, `tableOptions`, `isEmailValid` |
| 10 | Helper Functions | `validateForm()`, `handleSubmit()`, `resetForm()`, `clearMessages()`, `selectTable()`, `handleEdit()`, `handleDelete()` |
| 11 | `v-for` | Rendering reservation rows, table cards, time slots, star rating buttons, feedback cards, and navigation links |
| 12 | CRUD Operations | Create (`addReservation`), Read (`reservations`), Update (`updateReservation`, `updateReservationStatus`), Delete (`deleteReservation`) |
| 13 | LocalStorage | Persistent storage in `src/stores/reservationStore.js` (`olive_ember_reservations_v1`, `olive_ember_feedback_v1`, `olive_ember_messages_v1`) |

---

## 6. Expected Demonstration Flow

1. **Home & Dashboard**: Open `/` to see the restaurant landing page, then visit `/dashboard` to view seeded sample reservations and live table statistics.
2. **Validation Testing**: Go to `/reserve` and submit with empty fields, invalid email, or an invalid phone number to observe `v-if` error messages.
3. **Create & Duplicate Prevention**: Book a table (e.g., `T2` for today at `18:30`), verify the confirmation banner, then try booking `T2` for the exact same date & time to verify duplicate prevention.
4. **Edit & Status Update**: Open `/manage`, search for a guest, change their status from `Confirmed` to `Seated`, or click **Edit** to modify their booking.
5. **Delete & Persistence**: Delete a test reservation, refresh the browser (`F5`), and confirm all changes persist via `localStorage`.
6. **Contact & Feedback**: Submit a contact inquiry on `/contact` and a 5-star review on `/feedback` to see them appear immediately and persist after reload.
