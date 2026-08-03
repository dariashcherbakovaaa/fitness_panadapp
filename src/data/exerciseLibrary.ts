import { Exercise } from '../types';

export const INITIAL_EXERCISES: Exercise[] = [
  // CHEST
  {
    id: 'ex-bench-press',
    name: 'Barbell Bench Press',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    equipment: 'Barbell',
    description: 'Fundamental upper body pressing movement targeting total chest development.'
  },
  {
    id: 'ex-incline-db-press',
    name: 'Incline Dumbbell Press',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Shoulders', 'Triceps'],
    equipment: 'Dumbbell',
    description: 'Targets upper pectoral fibers for balanced chest thickness.'
  },
  {
    id: 'ex-chest-fly-cable',
    name: 'Cable Chest Fly',
    muscleGroup: 'Chest',
    secondaryMuscles: [],
    equipment: 'Cable',
    description: 'Isolation exercise maintaining constant tension on the chest muscles.'
  },
  {
    id: 'ex-chest-dips',
    name: 'Chest Dips',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    equipment: 'Bodyweight',
    description: 'Bodyweight movement leaning forward to target lower chest and triceps.'
  },
  {
    id: 'ex-pushups',
    name: 'Push-Ups',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Triceps', 'Abs'],
    equipment: 'Bodyweight',
    description: 'Classic horizontal pressing bodyweight exercise.'
  },

  // BACK
  {
    id: 'ex-lat-pulldown',
    name: 'Lat Pulldown',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps'],
    equipment: 'Cable',
    description: 'Vertical pulling movement to build upper back and lat width.'
  },
  {
    id: 'ex-barbell-row',
    name: 'Bent-Over Barbell Row',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders'],
    equipment: 'Barbell',
    description: 'Horizontal compound pull targeting back thickness and lat depth.'
  },
  {
    id: 'ex-pullups',
    name: 'Pull-Ups / Chin-Ups',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps'],
    equipment: 'Bodyweight',
    description: 'Essential bodyweight back builder for lat width and grip strength.'
  },
  {
    id: 'ex-seated-cable-row',
    name: 'Seated Cable Row',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps'],
    equipment: 'Cable',
    description: 'Controlled horizontal pull focusing on middle back and rhomboids.'
  },
  {
    id: 'ex-db-single-arm-row',
    name: 'Single-Arm Dumbbell Row',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps'],
    equipment: 'Dumbbell',
    description: 'Unilateral back exercise improving muscle balance and lat activation.'
  },

  // LEGS (Quads & Hamstrings & Calves)
  {
    id: 'ex-barbell-squat',
    name: 'Barbell Back Squat',
    muscleGroup: 'Quads',
    secondaryMuscles: ['Hamstrings', 'Abs'],
    equipment: 'Barbell',
    description: 'King of lower body compound exercises for quad strength and mass.'
  },
  {
    id: 'ex-leg-press',
    name: 'Leg Press Machine',
    muscleGroup: 'Quads',
    secondaryMuscles: ['Hamstrings'],
    equipment: 'Machine',
    description: 'Heavy quad builder with back support and variable foot placement.'
  },
  {
    id: 'ex-romanian-deadlift',
    name: 'Romanian Deadlift (RDL)',
    muscleGroup: 'Hamstrings',
    secondaryMuscles: ['Back'],
    equipment: 'Barbell',
    description: 'Hinge exercise emphasizing posterior chain, hamstrings, and glutes.'
  },
  {
    id: 'ex-leg-extension',
    name: 'Leg Extension Machine',
    muscleGroup: 'Quads',
    secondaryMuscles: [],
    equipment: 'Machine',
    description: 'Isolated quadriceps movement for quad definition and knee stability.'
  },
  {
    id: 'ex-lying-leg-curl',
    name: 'Lying Hamstring Curl',
    muscleGroup: 'Hamstrings',
    secondaryMuscles: [],
    equipment: 'Machine',
    description: 'Isolated hamstring flexion exercise.'
  },
  {
    id: 'ex-standing-calf-raise',
    name: 'Standing Calf Raise',
    muscleGroup: 'Calves',
    secondaryMuscles: [],
    equipment: 'Machine',
    description: 'Targets gastrocnemius calf muscle development.'
  },
  {
    id: 'ex-walking-lunges',
    name: 'Dumbbell Walking Lunges',
    muscleGroup: 'Quads',
    secondaryMuscles: ['Hamstrings'],
    equipment: 'Dumbbell',
    description: 'Dynamic unilateral leg strength and balance builder.'
  },

  // SHOULDERS
  {
    id: 'ex-overhead-press',
    name: 'Barbell Overhead Press (OHP)',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Triceps'],
    equipment: 'Barbell',
    description: 'Primary compound vertical push for shoulder mass and core stability.'
  },
  {
    id: 'ex-db-shoulder-press',
    name: 'Seated Dumbbell Shoulder Press',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Triceps'],
    equipment: 'Dumbbell',
    description: 'Heavy shoulder builder offering full range of motion.'
  },
  {
    id: 'ex-lateral-raises',
    name: 'Dumbbell Lateral Raise',
    muscleGroup: 'Shoulders',
    secondaryMuscles: [],
    equipment: 'Dumbbell',
    description: 'Key isolation movement for building wide lateral deltoids.'
  },
  {
    id: 'ex-face-pulls',
    name: 'Cable Face Pulls',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Back'],
    equipment: 'Cable',
    description: 'Crucial exercise for rear delts, upper back, and shoulder longevity.'
  },

  // BICEPS
  {
    id: 'ex-barbell-curl',
    name: 'Barbell Bicep Curl',
    muscleGroup: 'Biceps',
    secondaryMuscles: [],
    equipment: 'Barbell',
    description: 'Classic bicep builder for maximum overload.'
  },
  {
    id: 'ex-db-hammer-curl',
    name: 'Dumbbell Hammer Curl',
    muscleGroup: 'Biceps',
    secondaryMuscles: [],
    equipment: 'Dumbbell',
    description: 'Neutral grip curl targeting brachialis and forearm thickness.'
  },
  {
    id: 'ex-incline-db-curl',
    name: 'Incline Dumbbell Curl',
    muscleGroup: 'Biceps',
    secondaryMuscles: [],
    equipment: 'Dumbbell',
    description: 'Puts bicep in stretched position for intense hypertrophy peak.'
  },

  // TRICEPS
  {
    id: 'ex-tricep-pushdown',
    name: 'Cable Tricep Pushdown',
    muscleGroup: 'Triceps',
    secondaryMuscles: [],
    equipment: 'Cable',
    description: 'Popular isolation movement for triceps lateral and medial head.'
  },
  {
    id: 'ex-skullcrushers',
    name: 'EZ-Bar Skullcrushers',
    muscleGroup: 'Triceps',
    secondaryMuscles: [],
    equipment: 'Barbell',
    description: 'Lying triceps extension for long head triceps peak.'
  },
  {
    id: 'ex-overhead-tricep-ext',
    name: 'Overhead Rope Tricep Extension',
    muscleGroup: 'Triceps',
    secondaryMuscles: [],
    equipment: 'Cable',
    description: 'Stretches long head of triceps for optimal muscle hypertrophy.'
  },

  // ABS & CORE
  {
    id: 'ex-hanging-leg-raise',
    name: 'Hanging Leg Raise',
    muscleGroup: 'Abs',
    secondaryMuscles: [],
    equipment: 'Bodyweight',
    description: 'Challenging lower abdominal and hip flexor movement.'
  },
  {
    id: 'ex-cable-crunch',
    name: 'Kneeling Cable Crunch',
    muscleGroup: 'Abs',
    secondaryMuscles: [],
    equipment: 'Cable',
    description: 'Weighted abdominal exercise allowing progressive overload.'
  },
  {
    id: 'ex-plank',
    name: 'Plank Hold',
    muscleGroup: 'Abs',
    secondaryMuscles: [],
    equipment: 'Bodyweight',
    description: 'Isometric core stability builder.'
  }
];
