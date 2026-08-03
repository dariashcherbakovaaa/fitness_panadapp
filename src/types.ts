export type MuscleGroup = 
  | 'Chest' 
  | 'Back' 
  | 'Shoulders' 
  | 'Biceps' 
  | 'Triceps' 
  | 'Quads' 
  | 'Hamstrings' 
  | 'Calves' 
  | 'Abs' 
  | 'Full Body' 
  | 'Cardio' 
  | 'Other';

export type EquipmentType = 
  | 'Barbell' 
  | 'Dumbbell' 
  | 'Machine' 
  | 'Cable' 
  | 'Bodyweight' 
  | 'Smith Machine' 
  | 'Kettlebell' 
  | 'Band' 
  | 'Other';

export type SetType = 'warmup' | 'normal' | 'drop' | 'failure';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  secondaryMuscles?: MuscleGroup[];
  equipment: EquipmentType;
  description?: string;
  isCustom?: boolean;
}

export interface WorkoutSet {
  id: string;
  setNumber: number;
  setType: SetType;
  weight: number; // always stored in base unit (kg), converted dynamically in UI if unit is lbs
  reps: number;
  completed: boolean;
  targetReps?: string;
  targetWeight?: number;
  previousWeight?: number;
  previousReps?: number;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  exerciseName: string;
  muscleGroup: MuscleGroup;
  equipment: EquipmentType;
  sets: WorkoutSet[];
  notes?: string;
}

export interface TrainingPlanExercise {
  exerciseId: string;
  exerciseName: string;
  muscleGroup: MuscleGroup;
  equipment: EquipmentType;
  targetSets: number;
  targetRepsRange: string; // e.g. "8-12", "5", "12-15"
  defaultWeight?: number;
  targetRestSeconds?: number;
}

export interface TrainingPlan {
  id: string;
  name: string;
  description: string;
  category: 'Hypertrophy' | 'Strength' | 'Endurance' | 'Full Body' | 'Split' | 'Custom';
  muscleFocus: MuscleGroup[];
  exercises: TrainingPlanExercise[];
  createdAt: string;
  updatedAt: string;
}

export interface WorkoutLog {
  id: string;
  name: string;
  planId?: string;
  startTime: string; // ISO string
  endTime: string;   // ISO string
  durationSeconds: number;
  exercises: WorkoutExercise[];
  totalVolumeKg: number;
  totalSetsCompleted: number;
  userNotes?: string;
  rating?: number; // 1-5 rating
  prsAchieved?: string[]; // e.g., ["Barbell Bench Press: Max Weight 85kg", ...]
}

export interface PersonalRecord {
  exerciseId: string;
  exerciseName: string;
  maxWeightKg: number;
  maxVolumeKg: number;
  maxReps: number;
  maxEstimated1RMKg: number;
  dateAchieved: string;
}

export interface UserSettings {
  weightUnit: 'kg' | 'lbs';
  restTimerSound: boolean;
  autoStartRestTimer: boolean;
  defaultRestSeconds: number;
  userName?: string;
}

export interface ActiveWorkoutState {
  workoutId: string;
  name: string;
  planId?: string;
  startTime: string;
  exercises: WorkoutExercise[];
  userNotes?: string;
  activeRestTimer?: {
    endTime: number; // timestamp
    totalSeconds: number;
    exerciseName?: string;
  };
}
