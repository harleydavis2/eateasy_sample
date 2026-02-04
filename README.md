# Synergeek Eateasy

A modern Food Court Management System built with Next.js 15.

## Features

- **Platform Admin:** Manage multiple malls and oversee global revenue.
- **Mall Admin:** Manage food courts, seating areas, and kitchen availability.
- **Kitchen Dashboard:** Real-time order management (Accept/Reject/Ready/Deliver).
- **Customer Portal:** Seat-based ordering system with support for multiple kitchens in a single cart.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Vanilla CSS (Tailored Design System) + clsx
- **State Management:** Tanstack Query (Server) + React Context (Client Cart)
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React

## Getting Started

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000).

## Navigation Paths

- **Landing:** `/` (Role selection portal)
- **Platform Admin:** `/platform`
- **Mall Admin:** `/mall`
- **Kitchen Dashboard:** `/kitchen`
- **Customer View:** `/customer` (Simulates scanning a QR code)

## Mock Data

Currently, the application uses mock data for demonstration purposes. The API calls are simulated with delays to demonstrate loading states.
