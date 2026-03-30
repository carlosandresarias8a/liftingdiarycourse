"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { format, parse } from "date-fns"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function DatePicker() {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Get date from URL or default to today
  const dateParam = searchParams.get("date")
  const selectedDate = dateParam
    ? parse(dateParam, "yyyy-MM-dd", new Date())
    : new Date()

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return

    // Extract date components directly to avoid timezone issues
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const formattedDate = `${year}-${month}-${day}`

    router.push(`/dashboard?date=${formattedDate}`)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Select Date</CardTitle>
        <CardDescription>Choose a date to view workouts</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={handleDateSelect}
          className="rounded-md border"
        />
      </CardContent>
    </Card>
  )
}
