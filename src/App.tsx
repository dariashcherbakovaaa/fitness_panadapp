import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ActiveWorkout } from './components/ActiveWorkout';
import { TrainingPlans } from './components/TrainingPlans';
import { Analytics } from './components/Analytics';
import { WorkoutHistory } from './components/WorkoutHistory';
import { ExerciseLibrary } from './components/ExerciseLibrary';
import { RestTimerBar } from './components/RestTimerBar';

import {
  loadPlans,
  savePlans,
  loadWorkoutHistory,
  saveWorkoutHistory,
  addWorkoutLog,
  deleteWorkoutLog,
  loadExercises,
  saveCustomExercise,
  loadSettings,
  saveSettings,
  loadActiveWorkout,
  saveActiveWorkout,
  getPreviousPerformance,
  fetchWorkoutHistoryRemote,
  saveWorkoutHistoryRemote,
  addWorkoutLogRemote,
  deleteWorkoutLogRemote
} from './lib/storage';

import {
  TrainingPlan,
  WorkoutLog,
  Exercise,
  UserSettings,
  ActiveWorkoutState,
  WorkoutExercise
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Core Data States
  const [settings, setSettings] = useState<UserSettings>(loadSettings);
  const [plans, setPlans] = useState<TrainingPlan[]>(loadPlans);
  const [history, setHistory] = useState<WorkoutLog[]>(loadWorkoutHistory);
  const [exercisesLibrary, setExercisesLibrary] = useState<Exercise[]>(loadExercises);
  const [activeWorkout, setActiveWorkout] = useState<ActiveWorkoutState | null>(loadActiveWorkout);
  const [supabaseLoaded, setSupabaseLoaded] = useState(false);

  // Floating Rest Timer State
  const [restTimer, setRestTimer] = useState<{
    endTime: number;
    totalSeconds: number;
    exerciseName?: string;
  } | null>(null);

  // Selected exercise for analytics view
  const [analyticsExerciseId, setAnalyticsExerciseId] = useState<string>('ex-bench-press');

  // Toggle Weight Unit (KG <-> LBS)
  const handleToggleUnit = () => {
    const nextUnit = settings.weightUnit === 'kg' ? 'lbs' : 'kg';
    const updated = { ...settings, weightUnit: nextUnit as 'kg' | 'lbs' };
    setSettings(updated);
    saveSettings(updated);
  };

  // Start Workout from Training Plan
  const handleStartWorkoutFromPlan = (plan: TrainingPlan) => {
    if (activeWorkout) {
      if (!window.confirm("You have an active workout in progress. Replace it with this session?")) {
        setActiveTab('workout');
        return;
      }
    }

    const workoutExercises: WorkoutExercise[] = plan.exercises.map((pEx) => {
      const prevPerf = getPreviousPerformance(pEx.exerciseId, history);
      const startWeight = pEx.defaultWeight || (prevPerf && prevPerf.topSet ? prevPerf.topSet.weight : 20);

      const sets = Array.from({ length: pEx.targetSets }, (_, idx) => ({
        id: `set-${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 6)}`,
        setNumber: idx + 1,
        setType: 'normal' as const,
        weight: startWeight,
        reps: parseInt(pEx.targetRepsRange) || 10,
        completed: false
      }));

      return {
        id: `we-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        exerciseId: pEx.exerciseId,
        exerciseName: pEx.exerciseName,
        muscleGroup: pEx.muscleGroup,
        equipment: pEx.equipment,
        sets
      };
    });

    const newState: ActiveWorkoutState = {
      workoutId: 'w-' + Date.now(),
      name: plan.name,
      planId: plan.id,
      startTime: new Date().toISOString(),
      exercises: workoutExercises
    };

    setActiveWorkout(newState);
    saveActiveWorkout(newState);
    setActiveTab('workout');
  };

  useEffect(() => {
    const syncHistoryFromRemote = async () => {
      const remoteHistory = await fetchWorkoutHistoryRemote();
      if (remoteHistory.length > 0) {
        saveWorkoutHistory(remoteHistory);
        setHistory(remoteHistory);
      }
      setSupabaseLoaded(true);
    };

    syncHistoryFromRemote();
  }, []);

  // Start Quick Empty Session
  const handleStartQuickWorkout = () => {
    if (activeWorkout) {
      setActiveTab('workout');
      return;
    }

    // Pre-populate with first 2 popular exercises
    const defaultEx1 = exercisesLibrary.find(e => e.id === 'ex-bench-press') || exercisesLibrary[0];
    const defaultEx2 = exercisesLibrary.find(e => e.id === 'ex-lat-pulldown') || exercisesLibrary[1];

    const workoutExercises: WorkoutExercise[] = [defaultEx1, defaultEx2].filter(Boolean).map(ex => ({
      id: `we-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      exerciseId: ex.id,
      exerciseName: ex.name,
      muscleGroup: ex.muscleGroup,
      equipment: ex.equipment,
      sets: [
        { id: `s1-${Date.now()}`, setNumber: 1, setType: 'warmup', weight: 40, reps: 10, completed: false },
        { id: `s2-${Date.now()}`, setNumber: 2, setType: 'normal', weight: 60, reps: 10, completed: false },
        { id: `s3-${Date.now()}`, setNumber: 3, setType: 'normal', weight: 60, reps: 8, completed: false }
      ]
    }));

    const newState: ActiveWorkoutState = {
      workoutId: 'w-' + Date.now(),
      name: 'Quick Training Session',
      startTime: new Date().toISOString(),
      exercises: workoutExercises
    };

    setActiveWorkout(newState);
    saveActiveWorkout(newState);
    setActiveTab('workout');
  };

  // Update active workout
  const handleUpdateActiveWorkout = (updated: ActiveWorkoutState) => {
    setActiveWorkout(updated);
    saveActiveWorkout(updated);
  };

  // Finish Workout Session
  const handleFinishWorkout = async (completedLog: WorkoutLog) => {
    const updatedHistory = addWorkoutLog(completedLog);
    setHistory(updatedHistory);

    await addWorkoutLogRemote(completedLog);

    setActiveWorkout(null);
    saveActiveWorkout(null);
    setRestTimer(null);

    setActiveTab('history');
  };

  // Cancel / Discard Active Workout
  const handleCancelWorkout = () => {
    if (window.confirm("Are you sure you want to discard this active workout? Unsaved progress will be lost.")) {
      setActiveWorkout(null);
      saveActiveWorkout(null);
      setRestTimer(null);
      setActiveTab('dashboard');
    }
  };

  // Rest Timer Control
  const handleStartRestTimer = (seconds: number, exerciseName?: string) => {
    const endTime = Date.now() + seconds * 1000;
    setRestTimer({
      endTime,
      totalSeconds: seconds,
      exerciseName
    });
  };

  const handleAdjustRestTimer = (deltaMs: number) => {
    if (!restTimer) return;
    setRestTimer({
      ...restTimer,
      endTime: restTimer.endTime + deltaMs
    });
  };

  // Plan actions
  const handleSavePlan = (plan: TrainingPlan) => {
    const existingIndex = plans.findIndex(p => p.id === plan.id);
    let updated: TrainingPlan[];
    if (existingIndex >= 0) {
      updated = [...plans];
      updated[existingIndex] = plan;
    } else {
      updated = [plan, ...plans];
    }
    setPlans(updated);
    savePlans(updated);
  };

  const handleDeletePlan = (planId: string) => {
    if (window.confirm("Delete this training plan?")) {
      const updated = plans.filter(p => p.id !== planId);
      setPlans(updated);
      savePlans(updated);
    }
  };

  // Exercise Library Custom
  const handleAddCustomExercise = (exercise: Exercise) => {
    saveCustomExercise(exercise);
    setExercisesLibrary(loadExercises());
  };

  // History Actions
  const handleDeleteHistoryLog = async (id: string) => {
    if (window.confirm("Delete this completed workout log?")) {
      const updated = deleteWorkoutLog(id);
      setHistory(updated);
      await deleteWorkoutLogRemote(id);
    }
  };

  const handleRepeatWorkout = (log: WorkoutLog) => {
    const repeatPlan: TrainingPlan = {
      id: 'plan-repeat-' + Date.now(),
      name: log.name,
      description: 'Repeated from past session',
      category: 'Custom',
      muscleFocus: ['Full Body'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      exercises: log.exercises.map(ex => ({
        exerciseId: ex.exerciseId,
        exerciseName: ex.exerciseName,
        muscleGroup: ex.muscleGroup,
        equipment: ex.equipment,
        targetSets: ex.sets.length,
        targetRepsRange: `${ex.sets[0]?.reps || 10}`,
        defaultWeight: ex.sets[0]?.weight || 20,
        targetRestSeconds: 90
      }))
    };

    handleStartWorkoutFromPlan(repeatPlan);
  };

  const handleImportData = async (dataJson: string) => {
    try {
      const parsed = JSON.parse(dataJson);
      if (Array.isArray(parsed)) {
        saveWorkoutHistory(parsed);
        setHistory(parsed);
        await saveWorkoutHistoryRemote(parsed);
        alert("Workout history backup successfully restored!");
      }
    } catch (e) {
      alert("Invalid JSON file structure.");
    }
  };

  const handleOpenExerciseAnalytics = (exerciseId: string) => {
    setAnalyticsExerciseId(exerciseId);
    setActiveTab('analytics');
  };

  // Calculate live active workout time string for header
  const getActiveWorkoutTimeFormatted = () => {
    if (!activeWorkout) return '';
    const startMs = new Date(activeWorkout.startTime).getTime();
    const elapsed = Math.max(0, Math.floor((Date.now() - startMs) / 1000));
    const m = Math.floor(elapsed / 60);
    const s = elapsed % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#2C2825] font-sans antialiased selection:bg-[#4E6354] selection:text-white">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        settings={settings}
        onToggleUnit={handleToggleUnit}
        hasActiveWorkout={!!activeWorkout}
        activeWorkoutTimeFormatted={getActiveWorkoutTimeFormatted()}
        onOpenActiveWorkout={() => setActiveTab('workout')}
        onStartQuickWorkout={handleStartQuickWorkout}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-7 pb-20">
        {activeTab === 'dashboard' && (
          <Dashboard
            plans={plans}
            history={history}
            settings={settings}
            onStartPlan={handleStartWorkoutFromPlan}
            onStartQuickWorkout={handleStartQuickWorkout}
            onNavigateTab={setActiveTab}
            onOpenExerciseAnalytics={handleOpenExerciseAnalytics}
          />
        )}

        {activeTab === 'workout' && (
          activeWorkout ? (
            <ActiveWorkout
              activeWorkout={activeWorkout}
              exercisesLibrary={exercisesLibrary}
              history={history}
              settings={settings}
              onUpdateActiveWorkout={handleUpdateActiveWorkout}
              onFinishWorkout={handleFinishWorkout}
              onCancelWorkout={handleCancelWorkout}
              onStartRestTimer={handleStartRestTimer}
              onSavePlan={handleSavePlan}
            />
          ) : (
            <div className="max-w-md mx-auto text-center py-16 space-y-6 bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl p-8 shadow-xs">
              <div className="w-16 h-16 rounded-2xl bg-[#F0F4F1] text-[#4E6354] flex items-center justify-center mx-auto border border-[#E0E7E2]">
                <span className="text-2xl">🏋️‍♂️</span>
              </div>
              <div className="space-y-1.5">
                <h2 className="text-xl font-bold text-[#2C2825]">No Active Workout Session</h2>
                <p className="text-[#787068] text-xs">Start a workout session from a training plan or launch a quick session</p>
              </div>
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleStartQuickWorkout}
                  className="w-full py-3 rounded-2xl bg-[#4E6354] hover:bg-[#3F5144] text-white font-extrabold text-xs shadow-xs transition-all cursor-pointer"
                >
                  Start Quick Session
                </button>
                <button
                  onClick={() => setActiveTab('plans')}
                  className="w-full py-3 rounded-2xl bg-[#F0ECE6] hover:bg-[#E6E1DA] text-[#2C2825] font-bold text-xs transition-colors cursor-pointer"
                >
                  Browse Training Plans
                </button>
              </div>
            </div>
          )
        )}

        {activeTab === 'plans' && (
          <TrainingPlans
            plans={plans}
            exercisesLibrary={exercisesLibrary}
            settings={settings}
            onStartPlan={handleStartWorkoutFromPlan}
            onSavePlan={handleSavePlan}
            onDeletePlan={handleDeletePlan}
          />
        )}

        {activeTab === 'analytics' && (
          <Analytics
            history={history}
            exercisesLibrary={exercisesLibrary}
            settings={settings}
            selectedExerciseId={analyticsExerciseId}
            onSelectExercise={(id) => setAnalyticsExerciseId(id)}
          />
        )}

        {activeTab === 'history' && (
          <WorkoutHistory
            history={history}
            settings={settings}
            onDeleteLog={handleDeleteHistoryLog}
            onRepeatWorkout={handleRepeatWorkout}
            onImportData={handleImportData}
          />
        )}

        {activeTab === 'exercises' && (
          <ExerciseLibrary
            exercises={exercisesLibrary}
            onAddCustomExercise={handleAddCustomExercise}
            onOpenAnalyticsForExercise={handleOpenExerciseAnalytics}
          />
        )}
      </main>

      {/* Floating Rest Timer Component across tabs when active */}
      {restTimer && (
        <RestTimerBar
          endTime={restTimer.endTime}
          totalSeconds={restTimer.totalSeconds}
          exerciseName={restTimer.exerciseName}
          onFinish={() => setRestTimer(null)}
          onCancel={() => setRestTimer(null)}
          onAdjustSeconds={handleAdjustRestTimer}
          playSound={settings.restTimerSound}
        />
      )}
    </div>
  );
}
