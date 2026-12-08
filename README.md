# Conwest Replica Website & Dynamic Admin CMS

A production-ready React + Vite + Tailwind CSS website closely replicating the design system, animations, responsive layout, and 7-page architecture of **conwest.com**, powered by **Firebase Firestore**, **Firebase Authentication**, **Cloudinary**, and **GitHub Pages (GitHub Actions)**.

---

## Features

- **All 7 Pages Replicated**: Home, About, Projects (with Type/Status filters, floating search pill, and project detail modal), Careers (with perks, social feed, job openings, and application modal), Contact (Head Office, General Inquiries, Newsletter), Customer Care (Homeowner Service Request form with 5 Cloudinary attachment slots + Tenant Services), and Conwest Cares (3 colour-blocked initiatives + Impact Snapshot).
- **Signature Animations & UX**: Initial full-width hero wordmark transitioning to a sticky frosted-glass floating header, full-screen frosted overlay menu, hero shrink-on-scroll, scroll-scrubbed word-by-word text reveal, floating bottom sub-navigation pills, awards marquee, and expandable core values accordions.
- **Full Admin Dashboard (`#/admin`)**: Manage logo (Cloudinary upload or geometric SVG wordmark), header/overlay/social menus, all 7 pages' headlines/copy/banners/buttons, Projects CRUD, Job Openings & Awards CRUD, Head Office & Footer details, incoming form Submissions Inbox, Cloudinary Media Library, Firestore Seeder, and JSON Backup Export.
- **Security**: Strict role-based `firestore.rules` requiring both Firebase Authentication and `admins/{uid}` authorization for all CMS writes and submission reads, plus client-side and Cloudinary preset upload restrictions.

---

## 1. Local Development Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`. Without `.env` credentials, the app runs in **Local Demo Mode** (persisting edits to `localStorage`) so you can test the entire website and Admin CMS immediately.

---

## 2. Firebase Setup (Firestore + Authentication)

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. **Enable Authentication**:
   - Navigate to **Authentication -> Sign-in method** and enable **Email/Password**.
   - Under **Users**, click **Add user** to create your administrator account (e.g. `admin@yourdomain.com`) and copy its **User UID**.
3. **Create Firestore Database**:
   - Navigate to **Firestore Database -> Create database** (Production mode).
   - Create a collection named `admins`, add a document whose **Document ID** is your admin's **User UID**, with field `role: "admin"`.
4. **Deploy Security Rules**:
   - Copy the contents of `firestore.rules` into **Firestore Database -> Rules** and click **Publish** (or run `firebase deploy --only firestore`).
5. **Copy Web App Config**:
   - Go to **Project Settings -> Your apps -> Add Web App** and copy the keys into `.env` (for local) and GitHub Repository Secrets (for CI/CD).
6. **Seed Initial Content**:
   - Sign in at `#/admin`, open **Database & Backup**, and click **Seed / Reset Default Content** to populate Firestore with all 7 pages, projects, jobs, and awards.

---

## 3. Cloudinary Setup (Image & PDF Hosting)

1. Log in to [Cloudinary Console](https://console.cloudinary.com/).
2. Copy your **Cloud Name** from the Dashboard.
3. Go to **Settings -> Upload -> Upload Presets -> Add upload preset**:
   - **Signing Mode**: `Unsigned`
   - **Folder**: `conwest-cms`
   - **Allowed formats**: `jpg, png, webp, svg, pdf`
   - **Max file size**: `5 MB`
   - **Overwrite**: `false` (prevents unauthorized overwriting of existing assets)
4. Save the preset name and add `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET` to `.env` and GitHub Secrets.

---

## 4. Automatic GitHub Pages Deployment (GitHub Actions)

1. Push this repository to GitHub (default branch `main`).
2. In GitHub, go to **Settings -> Pages** and set **Build and deployment -> Source** to **GitHub Actions**.
3. Go to **Settings -> Secrets and variables -> Actions** and add the 8 secrets from `.env.example`:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_CLOUDINARY_CLOUD_NAME`
   - `VITE_CLOUDINARY_UPLOAD_PRESET`
4. Every push to `main` automatically runs `.github/workflows/deploy.yml`, builds the production bundle, and deploys to GitHub Pages.
