# Eateasy

___

## Tech Stack

### Frontend

- Vite
- Tanstack Router
- Tanstack Store
- Tanstack Query
- TypeScript
- TailwindCSS
- Shadcn UI
- Better-auth (client)

### Backend

- Hono (for Bun runtime)
- TypeScript
- Zod
- Drizzle
- Better-auth (server)

### Database

- PostgreSQL

### Payment

- Razorpay

___

## Features 

### Customer (Food Court Visitors)

1. Seat-based ordering via tablet (no app/login)
2. Auto-detection of available kitchens based on seating area
3. Single cart with items from multiple kitchens
4. Live order status tracking per item
5. Clear kitchen-wise preparation updates
6. Cashless payments (UPI/Cards/Wallets via Razorpay)
7. Simple, fast checkout designed for in-mall usage

### Kitchens / Restaurants

1. Dedicated kitchen dashboard
2. Receive and manage orders in real time
3. Accept or reject incoming orders
4. Kitchen-wise order queues
5. Update order status (preparing, ready, delivered)
6. Manage menu items, prices, and availability
7. Daily sales and order summaries
8. Transparent settlement reports

### Admin (Mall Administration)

1. Centralized mall management panel
2. Create and manage multiple food courts
3. Assign kitchens to specific food courts
4. Assign seating areas to food courts
5. Enable or disable kitchens or seats instantly
6. View food court-wise order and revenue summaries

### Platform (Super Admin)

1. Multi-mall management
2. Centralized payment collection
3. Platform commission management
4. Settlement history and payout tracking
5. Audit logs for orders and payments
