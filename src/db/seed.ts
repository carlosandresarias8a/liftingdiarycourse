import { db } from './index';
import { exercisesTable } from './schema';

const commonExercises = [
  { name: 'Bench Press' },
  { name: 'Squat' },
  { name: 'Deadlift' },
  { name: 'Overhead Press' },
  { name: 'Barbell Row' },
  { name: 'Pull-ups' },
  { name: 'Dips' },
  { name: 'Lunges' },
  { name: 'Leg Press' },
  { name: 'Lat Pulldown' },
  { name: 'Incline Bench Press' },
  { name: 'Romanian Deadlift' },
  { name: 'Front Squat' },
  { name: 'Dumbbell Press' },
  { name: 'Bicep Curls' },
  { name: 'Tricep Extensions' },
  { name: 'Leg Curls' },
  { name: 'Leg Extensions' },
  { name: 'Calf Raises' },
  { name: 'Face Pulls' },
];

async function seed() {
  console.log('Seeding common exercises...');

  await db
    .insert(exercisesTable)
    .values(commonExercises)
    .onConflictDoNothing();

  console.log(`✓ Seeded ${commonExercises.length} common exercises`);
  process.exit(0);
}

seed().catch((error) => {
  console.error('Error seeding database:', error);
  process.exit(1);
});
