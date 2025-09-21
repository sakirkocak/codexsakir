# AI Edu Platform

This is a Next.js App Router project with Firebase Authentication (Google) and Firestore for tracking user points and a leaderboard.

## Setup

1. Copy `.env.example` to `.env.local` and fill the Firebase values.
2. Install dependencies:

```bash
npm install
```

3. Run the dev server:

```bash
npm run dev
```

## Firebase

- Client SDK initialized in `lib/firebase/client.ts`
- Admin SDK initialized in `lib/firebase/admin.ts`

## Auth

- Login page at `/login` with Google sign-in
- Dashboard at `/dashboard` (redirects to login if signed out)

## Points API

- `GET /api/points?userId=UID` -> `{ score, rank }`
- `GET /api/points?limit=10` -> `{ leaderboard: [{ id, score }] }`
- `POST /api/points` body `{ userId, delta? , absolute? }` -> `{ score }`

