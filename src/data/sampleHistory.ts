import { WorkoutLog } from '../types';

const now = new Date();
const daysAgo = (days: number) => {
  const d = new Date(now);
  d.setDate(d.getDate() - days);
  return d;
};

export const SAMPLE_HISTORY: WorkoutLog[] = [
  {
    id: 'log-1',
    name: 'Push Day (Chest, Shoulders & Tri)',
    planId: 'plan-push-hypertrophy',
    startTime: daysAgo(21).toISOString(),
    endTime: new Date(daysAgo(21).getTime() + 52 * 60 * 1000).toISOString(),
    durationSeconds: 3120,
    rating: 4,
    userNotes: 'Felt good, solid warm-up on bench press.',
    totalSetsCompleted: 17,
    totalVolumeKg: 4280,
    prsAchieved: ['Barbell Bench Press: Max Weight 75 kg'],
    exercises: [
      {
        id: 'we-1',
        exerciseId: 'ex-bench-press',
        exerciseName: 'Barbell Bench Press',
        muscleGroup: 'Chest',
        equipment: 'Barbell',
        sets: [
          { id: 's1', setNumber: 1, setType: 'warmup', weight: 50, reps: 10, completed: true },
          { id: 's2', setNumber: 2, setType: 'normal', weight: 70, reps: 10, completed: true },
          { id: 's3', setNumber: 3, setType: 'normal', weight: 72.5, reps: 8, completed: true },
          { id: 's4', setNumber: 4, setType: 'normal', weight: 75, reps: 8, completed: true }
        ]
      },
      {
        id: 'we-2',
        exerciseId: 'ex-incline-db-press',
        exerciseName: 'Incline Dumbbell Press',
        muscleGroup: 'Chest',
        equipment: 'Dumbbell',
        sets: [
          { id: 's5', setNumber: 1, setType: 'normal', weight: 24, reps: 10, completed: true },
          { id: 's6', setNumber: 2, setType: 'normal', weight: 24, reps: 10, completed: true },
          { id: 's7', setNumber: 3, setType: 'normal', weight: 26, reps: 8, completed: true }
        ]
      },
      {
        id: 'we-3',
        exerciseId: 'ex-db-shoulder-press',
        exerciseName: 'Seated Dumbbell Shoulder Press',
        muscleGroup: 'Shoulders',
        equipment: 'Dumbbell',
        sets: [
          { id: 's8', setNumber: 1, setType: 'normal', weight: 20, reps: 10, completed: true },
          { id: 's9', setNumber: 2, setType: 'normal', weight: 22, reps: 8, completed: true },
          { id: 's10', setNumber: 3, setType: 'normal', weight: 22, reps: 8, completed: true }
        ]
      },
      {
        id: 'we-4',
        exerciseId: 'ex-lateral-raises',
        exerciseName: 'Dumbbell Lateral Raise',
        muscleGroup: 'Shoulders',
        equipment: 'Dumbbell',
        sets: [
          { id: 's11', setNumber: 1, setType: 'normal', weight: 10, reps: 15, completed: true },
          { id: 's12', setNumber: 2, setType: 'normal', weight: 10, reps: 14, completed: true },
          { id: 's13', setNumber: 3, setType: 'normal', weight: 10, reps: 12, completed: true }
        ]
      }
    ]
  },
  {
    id: 'log-2',
    name: 'Pull Day (Back, Rear Delts & Bi)',
    planId: 'plan-pull-hypertrophy',
    startTime: daysAgo(19).toISOString(),
    endTime: new Date(daysAgo(19).getTime() + 48 * 60 * 1000).toISOString(),
    durationSeconds: 2880,
    rating: 5,
    userNotes: 'Great lat pulldown pump. Squeezed every rep.',
    totalSetsCompleted: 17,
    totalVolumeKg: 4950,
    prsAchieved: ['Lat Pulldown: Max Weight 60 kg'],
    exercises: [
      {
        id: 'we-5',
        exerciseId: 'ex-lat-pulldown',
        exerciseName: 'Lat Pulldown',
        muscleGroup: 'Back',
        equipment: 'Cable',
        sets: [
          { id: 's14', setNumber: 1, setType: 'warmup', weight: 40, reps: 12, completed: true },
          { id: 's15', setNumber: 2, setType: 'normal', weight: 55, reps: 12, completed: true },
          { id: 's16', setNumber: 3, setType: 'normal', weight: 60, reps: 10, completed: true },
          { id: 's17', setNumber: 4, setType: 'normal', weight: 60, reps: 10, completed: true }
        ]
      },
      {
        id: 'we-6',
        exerciseId: 'ex-barbell-row',
        exerciseName: 'Bent-Over Barbell Row',
        muscleGroup: 'Back',
        equipment: 'Barbell',
        sets: [
          { id: 's18', setNumber: 1, setType: 'normal', weight: 60, reps: 10, completed: true },
          { id: 's19', setNumber: 2, setType: 'normal', weight: 65, reps: 10, completed: true },
          { id: 's20', setNumber: 3, setType: 'normal', weight: 65, reps: 8, completed: true }
        ]
      },
      {
        id: 'we-7',
        exerciseId: 'ex-barbell-curl',
        exerciseName: 'Barbell Bicep Curl',
        muscleGroup: 'Biceps',
        equipment: 'Barbell',
        sets: [
          { id: 's21', setNumber: 1, setType: 'normal', weight: 25, reps: 12, completed: true },
          { id: 's22', setNumber: 2, setType: 'normal', weight: 30, reps: 10, completed: true },
          { id: 's23', setNumber: 3, setType: 'normal', weight: 30, reps: 8, completed: true }
        ]
      }
    ]
  },
  {
    id: 'log-3',
    name: 'Legs & Core Heavy Routine',
    planId: 'plan-legs-core',
    startTime: daysAgo(16).toISOString(),
    endTime: new Date(daysAgo(16).getTime() + 60 * 60 * 1000).toISOString(),
    durationSeconds: 3600,
    rating: 4,
    userNotes: 'Heavy squat session. Hit 100kg for 6 reps clean.',
    totalSetsCompleted: 15,
    totalVolumeKg: 7800,
    prsAchieved: ['Barbell Back Squat: Max Weight 100 kg'],
    exercises: [
      {
        id: 'we-8',
        exerciseId: 'ex-barbell-squat',
        exerciseName: 'Barbell Back Squat',
        muscleGroup: 'Quads',
        equipment: 'Barbell',
        sets: [
          { id: 's24', setNumber: 1, setType: 'warmup', weight: 60, reps: 10, completed: true },
          { id: 's25', setNumber: 2, setType: 'normal', weight: 85, reps: 8, completed: true },
          { id: 's26', setNumber: 3, setType: 'normal', weight: 95, reps: 6, completed: true },
          { id: 's27', setNumber: 4, setType: 'normal', weight: 100, reps: 6, completed: true }
        ]
      },
      {
        id: 'we-9',
        exerciseId: 'ex-romanian-deadlift',
        exerciseName: 'Romanian Deadlift (RDL)',
        muscleGroup: 'Hamstrings',
        equipment: 'Barbell',
        sets: [
          { id: 's28', setNumber: 1, setType: 'normal', weight: 80, reps: 10, completed: true },
          { id: 's29', setNumber: 2, setType: 'normal', weight: 85, reps: 10, completed: true },
          { id: 's30', setNumber: 3, setType: 'normal', weight: 85, reps: 8, completed: true }
        ]
      },
      {
        id: 'we-10',
        exerciseId: 'ex-leg-press',
        exerciseName: 'Leg Press Machine',
        muscleGroup: 'Quads',
        equipment: 'Machine',
        sets: [
          { id: 's31', setNumber: 1, setType: 'normal', weight: 150, reps: 12, completed: true },
          { id: 's32', setNumber: 2, setType: 'normal', weight: 160, reps: 12, completed: true },
          { id: 's33', setNumber: 3, setType: 'normal', weight: 170, reps: 10, completed: true }
        ]
      }
    ]
  },
  {
    id: 'log-4',
    name: 'Push Day (Progressive Overload)',
    planId: 'plan-push-hypertrophy',
    startTime: daysAgo(12).toISOString(),
    endTime: new Date(daysAgo(12).getTime() + 55 * 60 * 1000).toISOString(),
    durationSeconds: 3300,
    rating: 5,
    userNotes: 'Pushed bench press to 80kg for 6 reps! New PR!',
    totalSetsCompleted: 18,
    totalVolumeKg: 5120,
    prsAchieved: ['Barbell Bench Press: Max Weight 80 kg'],
    exercises: [
      {
        id: 'we-11',
        exerciseId: 'ex-bench-press',
        exerciseName: 'Barbell Bench Press',
        muscleGroup: 'Chest',
        equipment: 'Barbell',
        sets: [
          { id: 's34', setNumber: 1, setType: 'warmup', weight: 50, reps: 10, completed: true },
          { id: 's35', setNumber: 2, setType: 'normal', weight: 72.5, reps: 10, completed: true },
          { id: 's36', setNumber: 3, setType: 'normal', weight: 77.5, reps: 8, completed: true },
          { id: 's37', setNumber: 4, setType: 'normal', weight: 80, reps: 6, completed: true }
        ]
      },
      {
        id: 'we-12',
        exerciseId: 'ex-incline-db-press',
        exerciseName: 'Incline Dumbbell Press',
        muscleGroup: 'Chest',
        equipment: 'Dumbbell',
        sets: [
          { id: 's38', setNumber: 1, setType: 'normal', weight: 26, reps: 10, completed: true },
          { id: 's39', setNumber: 2, setType: 'normal', weight: 26, reps: 10, completed: true },
          { id: 's40', setNumber: 3, setType: 'normal', weight: 28, reps: 8, completed: true }
        ]
      }
    ]
  },
  {
    id: 'log-5',
    name: 'Pull Day Heavy',
    planId: 'plan-pull-hypertrophy',
    startTime: daysAgo(8).toISOString(),
    endTime: new Date(daysAgo(8).getTime() + 50 * 60 * 1000).toISOString(),
    durationSeconds: 3000,
    rating: 5,
    userNotes: 'Increased lat pulldown weight to 65kg smoothly.',
    totalSetsCompleted: 17,
    totalVolumeKg: 5410,
    prsAchieved: ['Lat Pulldown: Max Weight 65 kg'],
    exercises: [
      {
        id: 'we-13',
        exerciseId: 'ex-lat-pulldown',
        exerciseName: 'Lat Pulldown',
        muscleGroup: 'Back',
        equipment: 'Cable',
        sets: [
          { id: 's41', setNumber: 1, setType: 'warmup', weight: 45, reps: 10, completed: true },
          { id: 's42', setNumber: 2, setType: 'normal', weight: 60, reps: 10, completed: true },
          { id: 's43', setNumber: 3, setType: 'normal', weight: 65, reps: 8, completed: true },
          { id: 's44', setNumber: 4, setType: 'normal', weight: 65, reps: 8, completed: true }
        ]
      },
      {
        id: 'we-14',
        exerciseId: 'ex-barbell-row',
        exerciseName: 'Bent-Over Barbell Row',
        muscleGroup: 'Back',
        equipment: 'Barbell',
        sets: [
          { id: 's45', setNumber: 1, setType: 'normal', weight: 65, reps: 10, completed: true },
          { id: 's46', setNumber: 2, setType: 'normal', weight: 70, reps: 8, completed: true },
          { id: 's47', setNumber: 3, setType: 'normal', weight: 70, reps: 8, completed: true }
        ]
      }
    ]
  },
  {
    id: 'log-6',
    name: 'Legs & Lower Body Peak',
    planId: 'plan-legs-core',
    startTime: daysAgo(3).toISOString(),
    endTime: new Date(daysAgo(3).getTime() + 58 * 60 * 1000).toISOString(),
    durationSeconds: 3480,
    rating: 5,
    userNotes: 'Hit 105kg squat for 5 reps! Strong leg day.',
    totalSetsCompleted: 16,
    totalVolumeKg: 8350,
    prsAchieved: ['Barbell Back Squat: Max Weight 105 kg'],
    exercises: [
      {
        id: 'we-15',
        exerciseId: 'ex-barbell-squat',
        exerciseName: 'Barbell Back Squat',
        muscleGroup: 'Quads',
        equipment: 'Barbell',
        sets: [
          { id: 's48', setNumber: 1, setType: 'warmup', weight: 60, reps: 10, completed: true },
          { id: 's49', setNumber: 2, setType: 'normal', weight: 90, reps: 8, completed: true },
          { id: 's50', setNumber: 3, setType: 'normal', weight: 100, reps: 6, completed: true },
          { id: 's51', setNumber: 4, setType: 'normal', weight: 105, reps: 5, completed: true }
        ]
      },
      {
        id: 'we-16',
        exerciseId: 'ex-romanian-deadlift',
        exerciseName: 'Romanian Deadlift (RDL)',
        muscleGroup: 'Hamstrings',
        equipment: 'Barbell',
        sets: [
          { id: 's52', setNumber: 1, setType: 'normal', weight: 85, reps: 10, completed: true },
          { id: 's53', setNumber: 2, setType: 'normal', weight: 90, reps: 8, completed: true },
          { id: 's54', setNumber: 3, setType: 'normal', weight: 90, reps: 8, completed: true }
        ]
      }
    ]
  }
];
