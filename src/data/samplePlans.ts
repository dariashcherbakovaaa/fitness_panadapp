import { TrainingPlan } from '../types';

export const SAMPLE_PLANS: TrainingPlan[] = [
  {
    id: 'plan-push-hypertrophy',
    name: 'Push Day (Chest, Shoulders & Tri)',
    description: 'Hypertrophy-focused pressing workout targeting upper chest, lateral delts, and triceps.',
    category: 'Hypertrophy',
    muscleFocus: ['Chest', 'Shoulders', 'Triceps'],
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    exercises: [
      {
        exerciseId: 'ex-bench-press',
        exerciseName: 'Barbell Bench Press',
        muscleGroup: 'Chest',
        equipment: 'Barbell',
        targetSets: 4,
        targetRepsRange: '8-10',
        defaultWeight: 75,
        targetRestSeconds: 120
      },
      {
        exerciseId: 'ex-incline-db-press',
        exerciseName: 'Incline Dumbbell Press',
        muscleGroup: 'Chest',
        equipment: 'Dumbbell',
        targetSets: 3,
        targetRepsRange: '10-12',
        defaultWeight: 26,
        targetRestSeconds: 90
      },
      {
        exerciseId: 'ex-db-shoulder-press',
        exerciseName: 'Seated Dumbbell Shoulder Press',
        muscleGroup: 'Shoulders',
        equipment: 'Dumbbell',
        targetSets: 3,
        targetRepsRange: '8-12',
        defaultWeight: 22,
        targetRestSeconds: 90
      },
      {
        exerciseId: 'ex-lateral-raises',
        exerciseName: 'Dumbbell Lateral Raise',
        muscleGroup: 'Shoulders',
        equipment: 'Dumbbell',
        targetSets: 4,
        targetRepsRange: '12-15',
        defaultWeight: 10,
        targetRestSeconds: 60
      },
      {
        exerciseId: 'ex-tricep-pushdown',
        exerciseName: 'Cable Tricep Pushdown',
        muscleGroup: 'Triceps',
        equipment: 'Cable',
        targetSets: 3,
        targetRepsRange: '12-15',
        defaultWeight: 25,
        targetRestSeconds: 60
      }
    ]
  },
  {
    id: 'plan-pull-hypertrophy',
    name: 'Pull Day (Back, Rear Delts & Bi)',
    description: 'Comprehensive upper pulling session for back thickness, lat width, and arm peak.',
    category: 'Hypertrophy',
    muscleFocus: ['Back', 'Biceps', 'Shoulders'],
    createdAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
    exercises: [
      {
        exerciseId: 'ex-lat-pulldown',
        exerciseName: 'Lat Pulldown',
        muscleGroup: 'Back',
        equipment: 'Cable',
        targetSets: 4,
        targetRepsRange: '10-12',
        defaultWeight: 60,
        targetRestSeconds: 90
      },
      {
        exerciseId: 'ex-barbell-row',
        exerciseName: 'Bent-Over Barbell Row',
        muscleGroup: 'Back',
        equipment: 'Barbell',
        targetSets: 4,
        targetRepsRange: '8-10',
        defaultWeight: 65,
        targetRestSeconds: 120
      },
      {
        exerciseId: 'ex-face-pulls',
        exerciseName: 'Cable Face Pulls',
        muscleGroup: 'Shoulders',
        equipment: 'Cable',
        targetSets: 3,
        targetRepsRange: '15',
        defaultWeight: 20,
        targetRestSeconds: 60
      },
      {
        exerciseId: 'ex-barbell-curl',
        exerciseName: 'Barbell Bicep Curl',
        muscleGroup: 'Biceps',
        equipment: 'Barbell',
        targetSets: 3,
        targetRepsRange: '10-12',
        defaultWeight: 30,
        targetRestSeconds: 60
      },
      {
        exerciseId: 'ex-db-hammer-curl',
        exerciseName: 'Dumbbell Hammer Curl',
        muscleGroup: 'Biceps',
        equipment: 'Dumbbell',
        targetSets: 3,
        targetRepsRange: '12',
        defaultWeight: 14,
        targetRestSeconds: 60
      }
    ]
  },
  {
    id: 'plan-legs-core',
    name: 'Legs & Core Heavy Routine',
    description: 'Leg day focusing on squats, Romanian deadlifts, and targeted abdominal work.',
    category: 'Strength',
    muscleFocus: ['Quads', 'Hamstrings', 'Calves', 'Abs'],
    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    exercises: [
      {
        exerciseId: 'ex-barbell-squat',
        exerciseName: 'Barbell Back Squat',
        muscleGroup: 'Quads',
        equipment: 'Barbell',
        targetSets: 4,
        targetRepsRange: '6-8',
        defaultWeight: 100,
        targetRestSeconds: 150
      },
      {
        exerciseId: 'ex-romanian-deadlift',
        exerciseName: 'Romanian Deadlift (RDL)',
        muscleGroup: 'Hamstrings',
        equipment: 'Barbell',
        targetSets: 4,
        targetRepsRange: '8-10',
        defaultWeight: 85,
        targetRestSeconds: 120
      },
      {
        exerciseId: 'ex-leg-press',
        exerciseName: 'Leg Press Machine',
        muscleGroup: 'Quads',
        equipment: 'Machine',
        targetSets: 3,
        targetRepsRange: '12-15',
        defaultWeight: 160,
        targetRestSeconds: 90
      },
      {
        exerciseId: 'ex-standing-calf-raise',
        exerciseName: 'Standing Calf Raise',
        muscleGroup: 'Calves',
        equipment: 'Machine',
        targetSets: 4,
        targetRepsRange: '15-20',
        defaultWeight: 50,
        targetRestSeconds: 60
      },
      {
        exerciseId: 'ex-hanging-leg-raise',
        exerciseName: 'Hanging Leg Raise',
        muscleGroup: 'Abs',
        equipment: 'Bodyweight',
        targetSets: 3,
        targetRepsRange: '12-15',
        defaultWeight: 0,
        targetRestSeconds: 60
      }
    ]
  }
];
