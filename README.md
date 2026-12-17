# Vortex Admin Panel

A full-stack, production-grade SaaS Admin Dashboard built with **Next.js**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **MongoDB Atlas**. Features strict dual-layer **Role-Based Access Control (RBAC)**, **Auth.js v5** session security, and real-time inventory analytics.

---

## ✨ Key Features

- **Authentication & Security (`Auth.js v5`)**
  - Secure credentials-based login with encrypted passwords.
  - Protected routes via middleware/proxy and Server Actions.
  - Immediate blocking for deactivated (`Inactive`) accounts.

- **Dual-Layer RBAC (Role-Based & Ownership-Based)**
  - **Admins:** Full CRUD access to all Users and Products. Can create/edit/delete any product, manage user roles, and toggle account status.
  - **Staff Members:** Can create new products and edit only the products they personally created. Cannot delete products or access User Management.

- **Real-Time Dashboard Analytics (`/dashboard`)**
  - Live aggregate stat cards powered by MongoDB (`Total Users`, `Total Stock`, `Inventory Value`).
  - **Latest Inventory Activity** table displaying recently added products with dynamic stock status badges (`In Stock`, `Low Stock`, `Out of Stock`).
  - Interactive **Category Analytics Chart** (`Recharts`) with metric filters (`All`, `Stock Units`, `Products`) and multi-view chart switchers (`Composed`, `Bar`, `Area`).

- **Products CRUD & Safe Pagination**
  - Create, Read, Search, and Update products with creator attribution and ownership enforcement.
  - Server-side regex-escaped search and safe pagination.
  - Duplicate title validation and strict Mongoose schema validators.

- **Built-in Help & Documentation Center (`/dashboard/help`)**
  - Searchable FAQ accordion explaining stock alert rules and RBAC logic.
  - Interactive RBAC permission matrix comparing `Admin` vs. `Staff`.
  - One-click copy demo credentials for effortless testing.

- **Modern SaaS UI/UX**
  - Fully responsive layout with seamless **Dark / Light** theme toggle.
  - Smooth transitions and layout animations powered by **Framer Motion**.
  - Streaming Server Components wrapped in `<Suspense>` with matching skeleton fallbacks.

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router, Turbopack, Server Actions)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** MongoDB Atlas & Mongoose
- **Authentication:** Auth.js v5
- **Animations:** Framer Motion
- **Charts:** Recharts
- **Icons:** React Icons (`md`)

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/FadiAbdoh/vortex-admin.git
cd vortex-admin
```