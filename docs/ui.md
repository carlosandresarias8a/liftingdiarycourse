# UI Coding Standards

## Component Library

### shadcn/ui - MANDATORY

**CRITICAL**: This project uses [shadcn/ui](https://ui.shadcn.com/) exclusively for all UI components.

- ✅ **ONLY use shadcn/ui components** for all UI elements
- ❌ **ABSOLUTELY NO custom components** should be created
- ❌ **DO NOT create custom UI components** even for simple elements like buttons, cards, inputs, etc.
- ❌ **DO NOT modify or extend shadcn components** into custom variants

### Adding shadcn/ui Components

When you need a UI component:

1. Check if it exists in the [shadcn/ui components catalog](https://ui.shadcn.com/docs/components)
2. Install it using the CLI:
   ```bash
   npx shadcn@latest add <component-name>
   ```
3. Import and use it directly from `@/components/ui/`

### Examples

```tsx
// ✅ CORRECT - Using shadcn/ui components
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export function MyFeature() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Title</CardTitle>
      </CardHeader>
      <CardContent>
        <Input placeholder="Enter text" />
        <Button>Submit</Button>
      </CardContent>
    </Card>
  )
}
```

```tsx
// ❌ WRONG - Creating custom components
import { FC } from 'react'

// DO NOT DO THIS
export const CustomButton: FC = () => {
  return <button className="...">Click me</button>
}

// DO NOT DO THIS
export const CustomCard: FC = () => {
  return <div className="rounded-lg border">...</div>
}
```

## Date Formatting

### date-fns - MANDATORY

**CRITICAL**: All date formatting must be done using [date-fns](https://date-fns.org/).

### Date Format Standard

All dates displayed in the UI must follow this exact format:

- **1st Sep 2025**
- **2nd Aug 2025**
- **3rd Jan 2026**
- **4th Jun 2024**

### Implementation

```tsx
import { format } from 'date-fns'

// ✅ CORRECT - Using date-fns with proper format
const formattedDate = format(new Date(), 'do MMM yyyy')
// Output: "27th Mar 2026"

// ✅ CORRECT - Formatting a date prop
function WorkoutCard({ date }: { date: Date }) {
  return <p>{format(date, 'do MMM yyyy')}</p>
}
```

```tsx
// ❌ WRONG - Using native JavaScript date methods
const formattedDate = new Date().toLocaleDateString()

// ❌ WRONG - Using custom date formatting logic
const formattedDate = `${day}${suffix} ${month} ${year}`

// ❌ WRONG - Using incorrect format string
const formattedDate = format(new Date(), 'MM/DD/YYYY')
const formattedDate = format(new Date(), 'DD-MM-YYYY')
```

### date-fns Format Tokens

The format string `'do MMM yyyy'` breaks down as:
- `do` - Day of month with ordinal (1st, 2nd, 3rd, 4th, etc.)
- `MMM` - Short month name (Jan, Feb, Mar, etc.)
- `yyyy` - Full year (2025, 2026, etc.)

## Summary

1. **Components**: Only shadcn/ui - no exceptions
2. **Dates**: Only date-fns with format `'do MMM yyyy'` - no exceptions

These standards ensure consistency and maintainability across the entire application.
