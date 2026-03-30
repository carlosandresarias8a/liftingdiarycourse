import { db } from "@/db"
import { workoutsTable } from "@/db/schema"
import { eq, and, gte, lt } from "drizzle-orm"
import { startOfDay, endOfDay } from "date-fns"

/**
 * Get all workouts for a specific user on a specific date
 * @param userId - The Clerk user ID
 * @param date - The date to filter workouts
 * @returns Array of workouts with their exercises and sets
 */
export async function getWorkoutsForUserByDate(userId: string, date: Date) {
  const startOfDayDate = startOfDay(date)
  const endOfDayDate = endOfDay(date)

  const workouts = await db.query.workoutsTable.findMany({
    where: and(
      eq(workoutsTable.userId, userId),
      gte(workoutsTable.startedAt, startOfDayDate),
      lt(workoutsTable.startedAt, endOfDayDate)
    ),
    with: {
      workoutExercises: {
        orderBy: (workoutExercises, { asc }) => [asc(workoutExercises.order)],
        with: {
          exercise: true,
          sets: {
            orderBy: (sets, { asc }) => [asc(sets.setNumber)],
          },
        },
      },
    },
    orderBy: (workouts, { desc }) => [desc(workouts.startedAt)],
  })

  return workouts
}

/**
 * Get a single workout by ID for a specific user
 * @param workoutId - The workout ID
 * @param userId - The Clerk user ID (for security)
 * @returns Workout with exercises and sets, or undefined if not found
 */
export async function getWorkoutById(workoutId: number, userId: string) {
  const workout = await db.query.workoutsTable.findFirst({
    where: and(
      eq(workoutsTable.id, workoutId),
      eq(workoutsTable.userId, userId)
    ),
    with: {
      workoutExercises: {
        orderBy: (workoutExercises, { asc }) => [asc(workoutExercises.order)],
        with: {
          exercise: true,
          sets: {
            orderBy: (sets, { asc }) => [asc(sets.setNumber)],
          },
        },
      },
    },
  })

  return workout
}
