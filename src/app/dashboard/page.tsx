"use client"

import { useState } from "react"
import { format } from "date-fns"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Mock workout data for UI demonstration
const mockWorkouts = [
  {
    id: 1,
    name: "Morning Strength Training",
    exercises: [
      { name: "Bench Press", sets: 3, reps: 10, weight: 185 },
      { name: "Squats", sets: 4, reps: 8, weight: 225 },
      { name: "Deadlifts", sets: 3, reps: 6, weight: 315 }
    ],
    duration: 60,
    notes: "Felt strong today, increased weight on bench press"
  },
  {
    id: 2,
    name: "Evening Cardio",
    exercises: [
      { name: "Running", sets: 1, reps: 1, weight: 0 }
    ],
    duration: 30,
    notes: "5k run at moderate pace"
  }
]

export default function DashboardPage() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())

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
        <Card>
          <CardHeader>
            <CardTitle>Select Date</CardTitle>
            <CardDescription>Choose a date to view workouts</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        {/* Workouts List Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">
              Workouts for {format(selectedDate, "do MMM yyyy")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {mockWorkouts.length} {mockWorkouts.length === 1 ? "workout" : "workouts"}
            </p>
          </div>

          {mockWorkouts.length === 0 ? (
            <Card>
              <CardContent className="flex items-center justify-center p-12">
                <p className="text-muted-foreground">No workouts logged for this date</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {mockWorkouts.map((workout) => (
                <Card key={workout.id}>
                  <CardHeader>
                    <CardTitle>{workout.name}</CardTitle>
                    <CardDescription>
                      Duration: {workout.duration} minutes
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Exercises</h4>
                      <div className="space-y-2">
                        {workout.exercises.map((exercise, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between border-l-2 border-primary pl-4 py-2"
                          >
                            <span className="font-medium">{exercise.name}</span>
                            <span className="text-sm text-muted-foreground">
                              {exercise.sets} × {exercise.reps}
                              {exercise.weight > 0 && ` @ ${exercise.weight} lbs`}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {workout.notes && (
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Notes</h4>
                        <p className="text-sm text-muted-foreground">{workout.notes}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
