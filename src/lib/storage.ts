import { supabase } from './supabase';
import { TrainingPlan, WorkoutLog, Exercise, UserSettings, ActiveWorkoutState, PersonalRecord } from '../types';
import { SAMPLE_PLANS } from '../data/samplePlans';
import { SAMPLE_HISTORY } from '../data/sampleHistory';
import { INITIAL_EXERCISES } from '../data/exerciseLibrary';

const STORAGE_KEYS = {
  PLANS: 'fitness_tracker_plans_v1',
  HISTORY: 'fitness_tracker_history_v1',
  CUSTOM_EXERCISES: 'fitness_tracker_custom_exercises_v1',
  SETTINGS: 'fitness_tracker_settings_v1',
  ACTIVE_WORKOUT: 'fitness_tracker_active_workout_v1'
};

export const DEFAULT_SETTINGS: UserSettings = {
  weightUnit: 'kg',
  restTimerSound: true,
  autoStartRestTimer: true,
  defaultRestSeconds: 90
};

// --- SETTINGS ---
export function loadSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch (e) {
    console.error('Failed to load settings:', e);
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: UserSettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
}

// --- PLANS ---
export function loadPlans(): TrainingPlan[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PLANS);
    if (!raw) {
      savePlans(SAMPLE_PLANS);
      return SAMPLE_PLANS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SAMPLE_PLANS;
  } catch (e) {
    console.error('Failed to load plans:', e);
    return SAMPLE_PLANS;
  }
}

export function savePlans(plans: TrainingPlan[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PLANS, JSON.stringify(plans));
  } catch (e) {
    console.error('Failed to save plans:', e);
  }
}

// --- EXERCISES ---
export function loadExercises(): Exercise[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_EXERCISES);
    const customExs: Exercise[] = raw ? JSON.parse(raw) : [];
    return [...INITIAL_EXERCISES, ...customExs];
  } catch (e) {
    console.error('Failed to load exercises:', e);
    return INITIAL_EXERCISES;
  }
}

export function saveCustomExercise(exercise: Exercise): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_EXERCISES);
    const customExs: Exercise[] = raw ? JSON.parse(raw) : [];
    customExs.push({ ...exercise, isCustom: true });
    localStorage.setItem(STORAGE_KEYS.CUSTOM_EXERCISES, JSON.stringify(customExs));
  } catch (e) {
    console.error('Failed to save custom exercise:', e);
  }
}

// --- WORKOUT HISTORY LOGS ---
export function loadWorkoutHistory(): WorkoutLog[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (!raw) {
      saveWorkoutHistory(SAMPLE_HISTORY);
      return SAMPLE_HISTORY;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SAMPLE_HISTORY;
  } catch (e) {
    console.error('Failed to load history:', e);
    return SAMPLE_HISTORY;
  }
}

export function saveWorkoutHistory(history: WorkoutLog[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (e) {
    console.error('Failed to save history:', e);
  }
}

export async function saveWorkoutHistoryRemote(history: WorkoutLog[]): Promise<void> {
  try {
    const upserts = history.map((log) => ({ id: log.id, payload: log }));
    const { error } = await supabase.from('workout_history').upsert(upserts, { onConflict: ['id'] });
    if (error) throw error;
  } catch (e) {
    console.error('Failed to save workout history to Supabase:', e);
  }
}

export async function addWorkoutLogRemote(log: WorkoutLog): Promise<void> {
  try {
    const { error } = await supabase.from('workout_history').upsert({ id: log.id, payload: log }, { onConflict: ['id'] });
    if (error) throw error;
  } catch (e) {
    console.error('Failed to add workout log to Supabase:', e);
  }
}

export async function deleteWorkoutLogRemote(id: string): Promise<void> {
  try {
    const { error } = await supabase.from('workout_history').delete().eq('id', id);
    if (error) throw error;
  } catch (e) {
    console.error('Failed to delete workout log from Supabase:', e);
  }
}

export async function fetchWorkoutHistoryRemote(): Promise<WorkoutLog[]> {
  try {
    const { data, error } = await supabase
      .from('workout_history')
      .select('payload')
      .order('created_at', { ascending: false });

    if (error) throw error;
    if (!Array.isArray(data)) return [];

    return data
      .map((row: any) => row.payload)
      .filter((payload): payload is WorkoutLog => payload && typeof payload === 'object');
  } catch (e) {
    console.error('Failed to fetch workout history from Supabase:', e);
    return [];
  }
}

export function addWorkoutLog(log: WorkoutLog): WorkoutLog[] {
  const history = loadWorkoutHistory();
  const updated = [log, ...history];
  saveWorkoutHistory(updated);
  return updated;
}

export function deleteWorkoutLog(id: string): WorkoutLog[] {
  const history = loadWorkoutHistory();
  const updated = history.filter(h => h.id !== id);
  saveWorkoutHistory(updated);
  return updated;
}

// --- ACTIVE WORKOUT ---
export function loadActiveWorkout(): ActiveWorkoutState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ACTIVE_WORKOUT);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load active workout:', e);
    return null;
  }
}

export function saveActiveWorkout(state: ActiveWorkoutState | null): void {
  try {
    if (!state) {
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_WORKOUT);
    } else {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_WORKOUT, JSON.stringify(state));
    }
  } catch (e) {
    console.error('Failed to save active workout:', e);
  }
}

// --- UNIT CONVERSION HELPERS ---
// Base storage is always in KG
export const KG_TO_LBS_RATIO = 2.20462;

export function formatWeight(weightKg: number, unit: 'kg' | 'lbs'): { value: number; formatted: string } {
  if (unit === 'lbs') {
    const lbsVal = Math.round(weightKg * KG_TO_LBS_RATIO * 10) / 10;
    return { value: lbsVal, formatted: `${lbsVal} lbs` };
  }
  const kgVal = Math.round(weightKg * 10) / 10;
  return { value: kgVal, formatted: `${kgVal} kg` };
}

export function displayWeightValue(weightKg: number, unit: 'kg' | 'lbs'): number {
  if (unit === 'lbs') {
    return Math.round(weightKg * KG_TO_LBS_RATIO * 10) / 10;
  }
  return Math.round(weightKg * 10) / 10;
}

export function parseInputWeightToKg(inputVal: number, unit: 'kg' | 'lbs'): number {
  if (unit === 'lbs') {
    return Math.round((inputVal / KG_TO_LBS_RATIO) * 10) / 10;
  }
  return inputVal;
}

// --- ESTIMATED 1RM (EPLEY FORMULA) ---
export function calculateEstimated1RM(weightKg: number, reps: number): number {
  if (reps <= 0 || weightKg <= 0) return 0;
  if (reps === 1) return weightKg;
  return Math.round(weightKg * (1 + reps / 30) * 10) / 10;
}

// --- PERSONAL RECORDS CALCULATION ---
export function calculatePersonalRecords(history: WorkoutLog[]): Record<string, PersonalRecord> {
  const prs: Record<string, PersonalRecord> = {};

  history.forEach(log => {
    log.exercises.forEach(ex => {
      ex.sets.forEach(s => {
        if (!s.completed || s.weight <= 0 || s.reps <= 0) return;

        const est1RM = calculateEstimated1RM(s.weight, s.reps);
        const setVolume = s.weight * s.reps;

        if (!prs[ex.exerciseId]) {
          prs[ex.exerciseId] = {
            exerciseId: ex.exerciseId,
            exerciseName: ex.exerciseName,
            maxWeightKg: s.weight,
            maxVolumeKg: setVolume,
            maxReps: s.reps,
            maxEstimated1RMKg: est1RM,
            dateAchieved: log.startTime
          };
        } else {
          const current = prs[ex.exerciseId];
          let updated = false;

          if (s.weight > current.maxWeightKg) {
            current.maxWeightKg = s.weight;
            updated = true;
          }
          if (setVolume > current.maxVolumeKg) {
            current.maxVolumeKg = setVolume;
            updated = true;
          }
          if (s.reps > current.maxReps && s.weight >= current.maxWeightKg * 0.7) {
            current.maxReps = s.reps;
            updated = true;
          }
          if (est1RM > current.maxEstimated1RMKg) {
            current.maxEstimated1RMKg = est1RM;
            updated = true;
          }

          if (updated) {
            current.dateAchieved = log.startTime;
          }
        }
      });
    });
  });

  return prs;
}

// Find previous session performance for exercise
export function getPreviousPerformance(exerciseId: string, history: WorkoutLog[]) {
  for (const log of history) {
    const match = log.exercises.find(e => e.exerciseId === exerciseId);
    if (match && match.sets.some(s => s.completed)) {
      const completedSets = match.sets.filter(s => s.completed);
      const topSet = [...completedSets].sort((a, b) => (b.weight * b.reps) - (a.weight * a.reps))[0];
      return {
        date: log.startTime,
        topSet,
        allSets: completedSets
      };
    }
  }
  return null;
}
