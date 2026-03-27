import { integer, pgTable, varchar, timestamp, boolean, decimal, index, unique } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  age: integer().notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
});

// Exercises table - master list of all exercises
export const exercisesTable = pgTable("exercises", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
});

// Workouts table - workout sessions
export const workoutsTable = pgTable("workouts", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  name: varchar({ length: 255 }),
  startedAt: timestamp("started_at").notNull(),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
}, (table) => ({
  userIdIdx: index("workouts_user_id_idx").on(table.userId),
  startedAtIdx: index("workouts_started_at_idx").on(table.startedAt),
  userStartedIdx: index("workouts_user_started_idx").on(table.userId, table.startedAt),
}));

// Workout exercises table - junction table for workouts and exercises
export const workoutExercisesTable = pgTable("workout_exercises", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  workoutId: integer("workout_id").notNull().references(() => workoutsTable.id, { onDelete: "cascade" }),
  exerciseId: integer("exercise_id").notNull().references(() => exercisesTable.id, { onDelete: "restrict" }),
  order: integer().notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (table) => ({
  workoutIdIdx: index("workout_exercises_workout_id_idx").on(table.workoutId),
  exerciseIdIdx: index("workout_exercises_exercise_id_idx").on(table.exerciseId),
  uniqueOrder: unique("workout_exercises_workout_order_unique").on(table.workoutId, table.order),
}));

// Sets table - individual sets for each exercise in a workout
export const setsTable = pgTable("sets", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  workoutExerciseId: integer("workout_exercise_id").notNull().references(() => workoutExercisesTable.id, { onDelete: "cascade" }),
  setNumber: integer("set_number").notNull(),
  reps: integer().notNull(),
  weight: decimal({ precision: 10, scale: 2 }),
  completed: boolean().notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (table) => ({
  workoutExerciseIdIdx: index("sets_workout_exercise_id_idx").on(table.workoutExerciseId),
  workoutExerciseSetIdx: index("sets_workout_exercise_set_idx").on(table.workoutExerciseId, table.setNumber),
}));

// Relations for relational queries
export const workoutsRelations = relations(workoutsTable, ({ many }) => ({
  workoutExercises: many(workoutExercisesTable),
}));

export const workoutExercisesRelations = relations(workoutExercisesTable, ({ one, many }) => ({
  workout: one(workoutsTable, {
    fields: [workoutExercisesTable.workoutId],
    references: [workoutsTable.id],
  }),
  exercise: one(exercisesTable, {
    fields: [workoutExercisesTable.exerciseId],
    references: [exercisesTable.id],
  }),
  sets: many(setsTable),
}));

export const exercisesRelations = relations(exercisesTable, ({ many }) => ({
  workoutExercises: many(workoutExercisesTable),
}));

export const setsRelations = relations(setsTable, ({ one }) => ({
  workoutExercise: one(workoutExercisesTable, {
    fields: [setsTable.workoutExerciseId],
    references: [workoutExercisesTable.id],
  }),
}));
