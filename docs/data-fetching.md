# Data Fetching Standards

## Server Components - MANDATORY

**CRITICAL**: ALL data fetching in this application MUST be done via Server Components.

### Rules

- ✅ **ONLY use Server Components** for data fetching
- ❌ **ABSOLUTELY NO route handlers** for data fetching
- ❌ **ABSOLUTELY NO client components** for data fetching
- ❌ **NO API routes** for data fetching
- ❌ **NO useEffect hooks** for data fetching
- ❌ **NO client-side fetch calls**

### Why Server Components?

Server Components provide:
- Better performance (no client-side waterfalls)
- Automatic security (credentials never exposed to client)
- Simplified data flow
- Built-in Next.js optimization

### Example: Correct Data Fetching

```tsx
// ✅ CORRECT - Server Component fetching data
import { getWorkoutsForUser } from "@/data/workouts"
import { auth } from "@clerk/nextjs/server"

export default async function WorkoutsPage() {
  const { userId } = await auth()

  if (!userId) {
    redirect("/sign-in")
  }

  const workouts = await getWorkoutsForUser(userId)

  return (
    <div>
      {workouts.map(workout => (
        <WorkoutCard key={workout.id} workout={workout} />
      ))}
    </div>
  )
}
```

### Example: INCORRECT Data Fetching

```tsx
// ❌ WRONG - Client component with useEffect
"use client"
import { useState, useEffect } from "react"

export default function WorkoutsPage() {
  const [workouts, setWorkouts] = useState([])

  useEffect(() => {
    fetch("/api/workouts")
      .then(res => res.json())
      .then(setWorkouts)
  }, [])

  return <div>{/* ... */}</div>
}
```

```tsx
// ❌ WRONG - API route handler for data fetching
// app/api/workouts/route.ts
export async function GET() {
  const workouts = await db.query.workouts.findMany()
  return Response.json(workouts)
}
```

## Database Queries - `/data` Directory

**CRITICAL**: ALL database queries MUST be done through helper functions in the `/data` directory.

### Rules

- ✅ **ONLY use helper functions** from `/data` directory
- ✅ **ONLY use Drizzle ORM** for database queries
- ❌ **ABSOLUTELY NO raw SQL queries**
- ❌ **NO direct database access** outside `/data` directory
- ❌ **NO inline queries** in components or pages

### File Organization

```
/data
├── workouts.ts       # Workout-related queries
├── exercises.ts      # Exercise-related queries
├── users.ts          # User-related queries
└── ...
```

### Example: Helper Function with Drizzle ORM

```typescript
// ✅ CORRECT - /data/workouts.ts
import { db } from "@/db"
import { workouts } from "@/db/schema"
import { eq, and } from "drizzle-orm"

export async function getWorkoutsForUser(userId: string) {
  return await db.query.workouts.findMany({
    where: eq(workouts.userId, userId),
    orderBy: (workouts, { desc }) => [desc(workouts.date)]
  })
}

export async function getWorkoutById(workoutId: number, userId: string) {
  const workout = await db.query.workouts.findFirst({
    where: and(
      eq(workouts.id, workoutId),
      eq(workouts.userId, userId)
    )
  })

  return workout
}
```

### Example: INCORRECT Database Access

```typescript
// ❌ WRONG - Raw SQL query
import { db } from "@/db"

export async function getWorkouts(userId: string) {
  const result = await db.execute(
    `SELECT * FROM workouts WHERE user_id = ${userId}`
  )
  return result
}
```

```tsx
// ❌ WRONG - Direct database access in component
import { db } from "@/db"
import { workouts } from "@/db/schema"

export default async function WorkoutsPage() {
  // DO NOT DO THIS - use helper function instead
  const data = await db.query.workouts.findMany()

  return <div>{/* ... */}</div>
}
```

## Security - User Data Isolation

**CRITICAL**: Users MUST ONLY be able to access their own data. NEVER allow access to other users' data.

### Rules

- ✅ **ALWAYS filter by userId** in database queries
- ✅ **ALWAYS verify userId** from Clerk auth
- ✅ **ALWAYS use `and()` condition** when filtering by ID and userId
- ❌ **NEVER trust client-provided userId**
- ❌ **NEVER skip userId validation**
- ❌ **NEVER return data without userId filter**

### Example: Secure Data Access

```typescript
// ✅ CORRECT - Always filter by userId
import { auth } from "@clerk/nextjs/server"
import { getWorkoutsForUser } from "@/data/workouts"

export default async function WorkoutsPage() {
  const { userId } = await auth()

  if (!userId) {
    redirect("/sign-in")
  }

  // This function ONLY returns data for this userId
  const workouts = await getWorkoutsForUser(userId)

  return <div>{/* ... */}</div>
}
```

```typescript
// ✅ CORRECT - Verify ownership when accessing by ID
import { auth } from "@clerk/nextjs/server"
import { getWorkoutById } from "@/data/workouts"
import { notFound } from "next/navigation"

export default async function WorkoutDetailPage({
  params
}: {
  params: { id: string }
}) {
  const { userId } = await auth()

  if (!userId) {
    redirect("/sign-in")
  }

  // This verifies the workout belongs to the userId
  const workout = await getWorkoutById(parseInt(params.id), userId)

  if (!workout) {
    notFound()
  }

  return <div>{/* ... */}</div>
}
```

### Example: INSECURE Data Access

```typescript
// ❌ WRONG - No userId filter (exposes all users' data!)
export async function getAllWorkouts() {
  return await db.query.workouts.findMany()
}
```

```typescript
// ❌ WRONG - Trusting client-provided userId
export async function getWorkoutsForUser(userId: string) {
  // What if the client sends someone else's userId?
  return await db.query.workouts.findMany({
    where: eq(workouts.userId, userId)
  })
}
```

```typescript
// ❌ WRONG - Not verifying ownership when accessing by ID
export async function getWorkoutById(workoutId: number) {
  // This could return ANY user's workout!
  return await db.query.workouts.findFirst({
    where: eq(workouts.id, workoutId)
  })
}
```

## Data Flow Pattern

The correct data flow for this application:

```
1. User requests page
2. Server Component authenticates via Clerk
3. Server Component gets userId from auth()
4. Server Component calls helper function in /data with userId
5. Helper function queries database via Drizzle ORM with userId filter
6. Server Component renders with data
```

## Summary

1. **Data Fetching**: Only Server Components - no exceptions
2. **Database Queries**: Only `/data` helper functions with Drizzle ORM - no raw SQL
3. **Security**: Always filter by userId - users can only access their own data

These standards are non-negotiable and ensure security, performance, and maintainability.
