# Menioc Car Dealership 🚗

A car dealership web app built with **React (Vite)**, **Tailwind CSS** and **Firebase**. Visitors can browse cars and view full specifications. Users can register and log in, and admins manage the stock from a dashboard.

There is no separate server: the app talks to Firebase directly.

| Part | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, React Router |
| Login | Firebase Authentication (email and password) |
| Database | Cloud Firestore |
| Hosting | Firebase Hosting |

---

## Features

- **Browse cars:** a grid of cars with photos, price, mileage and location, 8 per page.
- **Car details:** a photo gallery, specifications and dealer information for each car.
- **Accounts:** register and log in with email and password.
- **Admin dashboard:** add, edit and delete cars. Only admins can open it.
- **Security rules:** anyone can view cars, but only admins can change them. Each user's personal details can be read only by that user and by admins.

---

## Project structure

```
car-Dealership/
├── firebase.json            # Hosting + Firestore config
├── firestore.rules          # Database security rules
├── firestore.indexes.json
└── fronend/                 # React app
    ├── .env.example         # Firebase settings template
    └── src/
        ├── firebase.js      # Firebase setup
        ├── services/
        │   ├── auth.js      # Register, login, logout, useAuth hook
        │   └── products.js  # Read / add / edit / delete cars
        ├── components/      # NavBar, ViewProduct, About, Footer
        └── pages/           # AllProducts, AdminDashBoard, adminPage/*
```

---

## Running it locally

**You need:** [Node.js](https://nodejs.org/) 18 or newer and a Firebase project.

### 1. Set up Firebase (one time)

1. In the [Firebase console](https://console.firebase.google.com), create a project.
2. **Build → Authentication → Get started**, then enable **Email/Password**.
3. **Build → Firestore Database → Create database**, in production mode.
4. **Project settings → General → Your apps**, then add a **Web app** and copy its config values.

### 2. Add your settings

```bash
cd fronend
cp .env.example .env.local
```

Paste the config values into `fronend/.env.local`.

### 3. Install and run

```bash
cd fronend
npm install
npm run dev
```

Open http://localhost:5173.

---

## Making yourself an admin

New accounts are always **buyers**, so people can't make themselves admins. To make an admin:

1. Register on the site.
2. In the Firebase console, open **Firestore → users**, then the document with your email.
3. Change the `role` field from `buyer` to `admin`.
4. Log out and log in again. You'll go straight to the admin dashboard.

---

## Deploying

From the project root (the folder with `firebase.json`):

```bash
npm install -g firebase-tools
firebase login
firebase use --add            # pick your Firebase project
firebase deploy               # builds the app, uploads it, applies the rules
```

---

## Data model

**`products/{id}`**

| Field | Type |
|---|---|
| `name`, `product_id`, `location`, `typeor_model`, `drive_type`, `transmission`, `fuel_type` | string |
| `price`, `mileage`, `consumption`, `engine_capacity`, `dealer_rating` | number |
| `background_image` | image URL |
| `additional_images` | list of image URLs |
| `financing` | `{ price_including_vat, monthly_payment }` |
| `dealer` | `{ name, contact_number, location }` |
| `createdAt`, `updatedAt` | timestamp |

**`users/{uid}`**: `username`, `email`, `idNumber`, `mobileNumber`, `role` (`buyer` or `admin`), `createdAt`.
