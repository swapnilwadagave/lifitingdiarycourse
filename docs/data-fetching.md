# Data Fetching

## CRITICAL RULES

### 1. Server Components ONLY

**ALL data fetching MUST be done exclusively via Server Components.**

- **NEVER** fetch data in Client Components (`"use client"`)
- **NEVER** fetch data via Route Handlers (`src/app/api/`)
- **NEVER** use `useEffect` + `fetch` patterns
- **NEVER** use SWR, React Query, or any client-side data fetching library

Server Components fetch data at render time on the server, keeping secrets off the client and eliminating unnecessary network round-trips.

```tsx
// CORRECT — Server Component fetching data
// src/app/dashboard/page.tsx
import { getWorkoutsForUser } from "@/data/workouts";
import { auth } from "@clerk/nextjs/server";

export default async function DashboardPage() {
  const { userId } = await auth();
  const workouts = await getWorkoutsForUser(userId!);
  return <WorkoutList workouts={workouts} />;
}
```

```tsx
// WRONG — never do this
"use client";
export default function DashboardPage() {
  const [workouts, setWorkouts] = useState([]);
  useEffect(() => {
    fetch("/api/workouts").then(...); // ❌ Do not do this
  }, []);
}
```

### 2. Database Queries via `/data` Helper Functions

**ALL database queries MUST go through helper functions in the `/data` directory.**

- Each file in `/data` groups related queries (e.g., `data/workouts.ts`, `data/exercises.ts`)
- Queries MUST use Drizzle ORM — **never write raw SQL**
- Helper functions accept a `userId` parameter and filter all queries by it

```ts
// CORRECT — src/data/workouts.ts
import { db } from "@/db";
import { workouts } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getWorkoutsForUser(userId: string) {
  return db.select().from(workouts).where(eq(workouts.userId, userId));
}
```

```ts
// WRONG — raw SQL, never do this
const result = await db.execute(sql`SELECT * FROM workouts WHERE user_id = ${userId}`); // ❌
```

### 3. Users Can ONLY Access Their Own Data

**This is a security requirement, not a suggestion.**

Every single database query MUST be scoped to the authenticated user's `userId`. A logged-in user must never be able to read, modify, or delete another user's data.

Rules:
- Always retrieve `userId` from the Clerk `auth()` helper — never trust a `userId` from URL params, query strings, or request bodies without verifying it matches the authenticated user
- Every helper function in `/data` MUST accept and apply `userId` as a filter
- Never fetch all rows from a table without a `userId` filter in user-facing queries

```ts
// CORRECT — always scope to the authenticated user
export async function getWorkoutById(workoutId: string, userId: string) {
  const [workout] = await db
    .select()
    .from(workouts)
    .where(and(eq(workouts.id, workoutId), eq(workouts.userId, userId))); // ✅ both conditions required
  return workout ?? null;
}
```

```ts
// WRONG — fetching by ID alone allows any authenticated user to access any record
export async function getWorkoutById(workoutId: string) {
  return db.select().from(workouts).where(eq(workouts.id, workoutId)); // ❌ no userId check
}
```

## Summary Checklist

| Rule | Requirement |
|------|-------------|
| Where to fetch data | Server Components only |
| How to query the DB | Drizzle ORM via `/data` helpers |
| Raw SQL | Never |
| Route Handlers for data | Never |
| Client-side fetching | Never |
| Data scoping | Always filter by authenticated `userId` |
| Trust URL/body userId | Never — always use `auth()` from Clerk |
