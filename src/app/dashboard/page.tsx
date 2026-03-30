import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { format, parse, differenceInMinutes } from "date-fns"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getWorkoutsForUserByDate } from "@/data/workouts"
import { DatePicker } from "./date-picker"

// Force dynamic rendering to refresh data when date query parameter changes
export const dynamic = 'force-dynamic'

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>
}) {
  const { userId } = await auth()

  if (!userId) {
    redirect("/sign-in")
  }

  // Get date from URL or default to today
  const params = await searchParams
  const dateParam = params.date
  const selectedDate = dateParam
    ? parse(dateParam, "yyyy-MM-dd", new Date())
    : new Date()

  // Fetch workouts for the selected date
  const workouts = await getWorkoutsForUserByDate(userId, selectedDate)

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Workout Dashboard</h1>
        <p className="text-muted-foreground">
          Track and view your workouts for {format(selectedDate, "do MMM yyyy")}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[300px_1fr]">
        {/* Calendar Section */}
        <DatePicker />

        {/* Workouts List Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">
              Workouts for {format(selectedDate, "do MMM yyyy")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {workouts.length} {workouts.length === 1 ? "workout" : "workouts"}
            </p>
          </div>

          {workouts.length === 0 ? (
            <Card>
              <CardContent className="flex items-center justify-center p-12">
                <p className="text-muted-foreground">No workouts logged for this date</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {workouts.map((workout) => {
                // Calculate duration if workout is completed
                const duration =
                  workout.completedAt && workout.startedAt
                    ? differenceInMinutes(workout.completedAt, workout.startedAt)
                    : null

                return (
                  <Card key={workout.id}>
                    <CardHeader>
                      <CardTitle>{workout.name || "Untitled Workout"}</CardTitle>
                      {duration && (
                        <CardDescription>Duration: {duration} minutes</CardDescription>
                      )}
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {workout.workoutExercises.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="font-semibold text-sm">Exercises</h4>
                          <div className="space-y-2">
                            {workout.workoutExercises.map((workoutExercise) => {
                              const totalSets = workoutExercise.sets.length

                              return (
                                <div key={workoutExercise.id}>
                                  <div className="flex items-center justify-between border-l-2 border-primary pl-4 py-2">
                                    <span className="font-medium">
                                      {workoutExercise.exercise.name}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                      {totalSets} {totalSets === 1 ? "set" : "sets"}
                                    </span>
                                  </div>
                                  {workoutExercise.sets.length > 0 && (
                                    <div className="ml-6 mt-1 space-y-1">
                                      {workoutExercise.sets.map((set) => (
                                        <div
                                          key={set.id}
                                          className="flex items-center gap-2 text-sm text-muted-foreground"
                                        >
                                          <span>Set {set.setNumber}:</span>
                                          <span>
                                            {set.reps} reps
                                            {set.weight && ` @ ${set.weight} lbs`}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
