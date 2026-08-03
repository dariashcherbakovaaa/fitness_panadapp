import React, { useState, useEffect } from 'react';
import { Check, Plus, Trash2, Clock, Dumbbell, X, Flame, Trophy, Sparkles, ArrowUp, ArrowDown, Edit2, BookmarkPlus, CheckCircle2 } from 'lucide-react';
import { ActiveWorkoutState, WorkoutExercise, WorkoutSet, Exercise, UserSettings, WorkoutLog, TrainingPlan, MuscleGroup, EquipmentType } from '../types';
import { displayWeightValue, parseInputWeightToKg, formatWeight, getPreviousPerformance, calculatePersonalRecords } from '../lib/storage';
import confetti from 'canvas-confetti';
import { PandaSymbol } from './PandaSymbol';

interface ActiveWorkoutProps {
  activeWorkout: ActiveWorkoutState;
  exercisesLibrary: Exercise[];
  history: WorkoutLog[];
  settings: UserSettings;
  onUpdateActiveWorkout: (updated: ActiveWorkoutState) => void;
  onFinishWorkout: (completedLog: WorkoutLog) => void;
  onCancelWorkout: () => void;
  onStartRestTimer: (seconds: number, exerciseName?: string) => void;
  onSavePlan?: (plan: TrainingPlan) => void;
}

export const ActiveWorkout: React.FC<ActiveWorkoutProps> = ({
  activeWorkout,
  exercisesLibrary,
  history,
  settings,
  onUpdateActiveWorkout,
  onFinishWorkout,
  onCancelWorkout,
  onStartRestTimer,
  onSavePlan
}) => {
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [showAddExerciseModal, setShowAddExerciseModal] = useState<boolean>(false);
  const [addModalTab, setAddModalTab] = useState<'custom' | 'library'>('custom');
  
  // Custom Exercise Builder Form
  const [customExName, setCustomExName] = useState<string>('');
  const [customMuscle, setCustomMuscle] = useState<string>('Chest');
  const [customEquipment, setCustomEquipment] = useState<string>('Barbell');

  // Library Filter
  const [searchExerciseQuery, setSearchExerciseQuery] = useState<string>('');
  const [selectedMuscleFilter, setSelectedMuscleFilter] = useState<string>('All');
  
  // Header Edit State
  const [isEditingWorkoutName, setIsEditingWorkoutName] = useState<boolean>(false);
  const [workoutNameInput, setWorkoutNameInput] = useState<string>(activeWorkout.name || 'Custom Training Session');

  // Exercise Name Editing
  const [editingExIndex, setEditingExIndex] = useState<number | null>(null);
  const [editingExNameInput, setEditingExNameInput] = useState<string>('');

  // Finish Modal
  const [showFinishModal, setShowFinishModal] = useState<boolean>(false);
  const [saveAsPlanOnFinish, setSaveAsPlanOnFinish] = useState<boolean>(false);
  const [userNotes, setUserNotes] = useState<string>(activeWorkout.userNotes || '');
  const [rating, setRating] = useState<number>(5);

  // Notification Toast State
  const [planSavedSuccess, setPlanSavedSuccess] = useState<boolean>(false);

  // Timer interval for total workout duration
  useEffect(() => {
    const startMs = new Date(activeWorkout.startTime).getTime();
    
    const updateElapsed = () => {
      const now = Date.now();
      setElapsedSeconds(Math.max(0, Math.floor((now - startMs) / 1000)));
    };

    updateElapsed();
    const interval = setInterval(updateElapsed, 1000);
    return () => clearInterval(interval);
  }, [activeWorkout.startTime]);

  // Format elapsed time (HH:MM:SS)
  const formatDuration = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) {
      return `${h}:${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    }
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Live calculation of metrics
  const totalVolumeKg = activeWorkout.exercises.reduce((acc, ex) => {
    return acc + ex.sets.reduce((sAcc, s) => {
      return s.completed ? sAcc + (s.weight * s.reps) : sAcc;
    }, 0);
  }, 0);

  const completedSetsCount = activeWorkout.exercises.reduce((acc, ex) => {
    return acc + ex.sets.filter(s => s.completed).length;
  }, 0);

  // Header Title Update
  const handleSaveWorkoutName = () => {
    const nameToSave = workoutNameInput.trim() || 'Custom Training Session';
    onUpdateActiveWorkout({
      ...activeWorkout,
      name: nameToSave
    });
    setIsEditingWorkoutName(false);
  };

  // Reordering Exercises
  const handleMoveExerciseUp = (index: number) => {
    if (index <= 0) return;
    const newExercises = [...activeWorkout.exercises];
    const temp = newExercises[index];
    newExercises[index] = newExercises[index - 1];
    newExercises[index - 1] = temp;
    onUpdateActiveWorkout({ ...activeWorkout, exercises: newExercises });
  };

  const handleMoveExerciseDown = (index: number) => {
    if (index >= activeWorkout.exercises.length - 1) return;
    const newExercises = [...activeWorkout.exercises];
    const temp = newExercises[index];
    newExercises[index] = newExercises[index + 1];
    newExercises[index + 1] = temp;
    onUpdateActiveWorkout({ ...activeWorkout, exercises: newExercises });
  };

  // Rename Exercise Inline
  const handleStartRenameExercise = (index: number, currentName: string) => {
    setEditingExIndex(index);
    setEditingExNameInput(currentName);
  };

  const handleSaveRenameExercise = (index: number) => {
    if (editingExIndex === null) return;
    const newExercises = [...activeWorkout.exercises];
    newExercises[index].exerciseName = editingExNameInput.trim() || newExercises[index].exerciseName;
    onUpdateActiveWorkout({ ...activeWorkout, exercises: newExercises });
    setEditingExIndex(null);
  };

  // Set updates
  const handleToggleSetComplete = (exerciseIndex: number, setIndex: number) => {
    const newExercises = [...activeWorkout.exercises];
    const targetSet = newExercises[exerciseIndex].sets[setIndex];
    const willComplete = !targetSet.completed;

    targetSet.completed = willComplete;

    onUpdateActiveWorkout({
      ...activeWorkout,
      exercises: newExercises
    });

    if (willComplete && settings.autoStartRestTimer) {
      const restSecs = settings.defaultRestSeconds || 90;
      onStartRestTimer(restSecs, newExercises[exerciseIndex].exerciseName);
    }
  };

  const handleUpdateSetField = (
    exerciseIndex: number,
    setIndex: number,
    field: keyof WorkoutSet,
    value: any
  ) => {
    const newExercises = [...activeWorkout.exercises];
    const targetSet = newExercises[exerciseIndex].sets[setIndex];

    if (field === 'weight') {
      const numericVal = parseFloat(value) || 0;
      targetSet.weight = parseInputWeightToKg(numericVal, settings.weightUnit);
    } else if (field === 'reps') {
      targetSet.reps = Math.max(0, parseInt(value) || 0);
    } else {
      (targetSet as any)[field] = value;
    }

    onUpdateActiveWorkout({
      ...activeWorkout,
      exercises: newExercises
    });
  };

  const handleAdjustWeightByDelta = (exerciseIndex: number, setIndex: number, deltaUnit: number) => {
    const newExercises = [...activeWorkout.exercises];
    const targetSet = newExercises[exerciseIndex].sets[setIndex];
    
    const currentDisplayVal = displayWeightValue(targetSet.weight, settings.weightUnit);
    const newDisplayVal = Math.max(0, currentDisplayVal + deltaUnit);
    targetSet.weight = parseInputWeightToKg(newDisplayVal, settings.weightUnit);

    onUpdateActiveWorkout({
      ...activeWorkout,
      exercises: newExercises
    });
  };

  const handleAdjustRepsByDelta = (exerciseIndex: number, setIndex: number, delta: number) => {
    const newExercises = [...activeWorkout.exercises];
    const targetSet = newExercises[exerciseIndex].sets[setIndex];
    targetSet.reps = Math.max(0, targetSet.reps + delta);

    onUpdateActiveWorkout({
      ...activeWorkout,
      exercises: newExercises
    });
  };

  const handleAddSetToExercise = (exerciseIndex: number) => {
    const newExercises = [...activeWorkout.exercises];
    const targetEx = newExercises[exerciseIndex];
    const lastSet = targetEx.sets[targetEx.sets.length - 1];

    const newSet: WorkoutSet = {
      id: 'set-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      setNumber: targetEx.sets.length + 1,
      setType: lastSet ? lastSet.setType : 'normal',
      weight: lastSet ? lastSet.weight : 20,
      reps: lastSet ? lastSet.reps : 10,
      completed: false
    };

    targetEx.sets.push(newSet);
    onUpdateActiveWorkout({
      ...activeWorkout,
      exercises: newExercises
    });
  };

  const handleRemoveSet = (exerciseIndex: number, setIndex: number) => {
    const newExercises = [...activeWorkout.exercises];
    const targetEx = newExercises[exerciseIndex];
    targetEx.sets.splice(setIndex, 1);

    targetEx.sets.forEach((s, idx) => {
      s.setNumber = idx + 1;
    });

    onUpdateActiveWorkout({
      ...activeWorkout,
      exercises: newExercises
    });
  };

  const handleRemoveExercise = (exerciseIndex: number) => {
    const newExercises = [...activeWorkout.exercises];
    newExercises.splice(exerciseIndex, 1);
    onUpdateActiveWorkout({
      ...activeWorkout,
      exercises: newExercises
    });
  };

  // Add Custom Exercise directly typed by user
  const handleAddCustomExerciseDirectly = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!customExName.trim()) return;

    const newExId = 'ex-custom-' + Date.now();
    const newWorkoutEx: WorkoutExercise = {
      id: 'we-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      exerciseId: newExId,
      exerciseName: customExName.trim(),
      muscleGroup: customMuscle as MuscleGroup,
      equipment: customEquipment as EquipmentType,
      sets: [
        { id: 's1-' + Date.now(), setNumber: 1, setType: 'warmup', weight: 20, reps: 10, completed: false },
        { id: 's2-' + Date.now(), setNumber: 2, setType: 'normal', weight: 40, reps: 10, completed: false },
        { id: 's3-' + Date.now(), setNumber: 3, setType: 'normal', weight: 40, reps: 10, completed: false }
      ]
    };

    onUpdateActiveWorkout({
      ...activeWorkout,
      exercises: [...activeWorkout.exercises, newWorkoutEx]
    });

    setCustomExName('');
    setShowAddExerciseModal(false);
  };

  // Add Exercise from Pre-saved Library
  const handleAddExerciseFromLibrary = (ex: Exercise) => {
    const prevPerf = getPreviousPerformance(ex.id, history);
    const defaultW = prevPerf && prevPerf.topSet ? prevPerf.topSet.weight : 20;
    const defaultR = prevPerf && prevPerf.topSet ? prevPerf.topSet.reps : 10;

    const newWorkoutEx: WorkoutExercise = {
      id: 'we-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      exerciseId: ex.id,
      exerciseName: ex.name,
      muscleGroup: ex.muscleGroup,
      equipment: ex.equipment,
      sets: [
        { id: 's1-' + Date.now(), setNumber: 1, setType: 'normal', weight: defaultW, reps: defaultR, completed: false },
        { id: 's2-' + Date.now(), setNumber: 2, setType: 'normal', weight: defaultW, reps: defaultR, completed: false },
        { id: 's3-' + Date.now(), setNumber: 3, setType: 'normal', weight: defaultW, reps: defaultR, completed: false }
      ]
    };

    onUpdateActiveWorkout({
      ...activeWorkout,
      exercises: [...activeWorkout.exercises, newWorkoutEx]
    });

    setShowAddExerciseModal(false);
  };

  // Save Workout as a Training Plan
  const handleSaveWorkoutAsPlan = () => {
    if (!onSavePlan) return;
    if (activeWorkout.exercises.length === 0) {
      alert("Please add at least one exercise to save as a training plan.");
      return;
    }

    const muscleFocusSet = new Set<string>();
    activeWorkout.exercises.forEach(ex => {
      if (ex.muscleGroup) muscleFocusSet.add(ex.muscleGroup);
    });

    const newPlan: TrainingPlan = {
      id: 'plan-' + Date.now(),
      name: activeWorkout.name || 'Custom Training Plan',
      description: `Saved from active gym session on ${new Date().toLocaleDateString()}`,
      category: 'Custom',
      muscleFocus: (Array.from(muscleFocusSet).length > 0 ? Array.from(muscleFocusSet) : ['Full Body']) as MuscleGroup[],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      exercises: activeWorkout.exercises.map(ex => ({
        exerciseId: ex.exerciseId,
        exerciseName: ex.exerciseName,
        muscleGroup: ex.muscleGroup || ('Full Body' as MuscleGroup),
        equipment: ex.equipment || ('Barbell' as EquipmentType),
        targetSets: ex.sets.length,
        targetRepsRange: `${ex.sets[0]?.reps || 10}`,
        defaultWeight: ex.sets[0]?.weight || 20,
        targetRestSeconds: settings.defaultRestSeconds || 90
      }))
    };

    onSavePlan(newPlan);
    setPlanSavedSuccess(true);
    setTimeout(() => setPlanSavedSuccess(false), 3000);
  };

  // Submit Finish Workout
  const handleConfirmFinish = () => {
    const endTimeIso = new Date().toISOString();

    const existingPRs = calculatePersonalRecords(history);
    const newPRList: string[] = [];

    activeWorkout.exercises.forEach(ex => {
      ex.sets.forEach(s => {
        if (!s.completed || s.weight <= 0) return;
        const currentPr = existingPRs[ex.exerciseId];
        if (!currentPr || s.weight > currentPr.maxWeightKg) {
          const wFormatted = formatWeight(s.weight, settings.weightUnit);
          const prMsg = `${ex.exerciseName}: New Max Weight (${wFormatted.formatted})`;
          if (!newPRList.includes(prMsg)) {
            newPRList.push(prMsg);
          }
        }
      });
    });

    // Optionally save as plan
    if (saveAsPlanOnFinish) {
      handleSaveWorkoutAsPlan();
    }

    const completedLog: WorkoutLog = {
      id: 'log-' + Date.now(),
      name: activeWorkout.name || 'Workout Session',
      planId: activeWorkout.planId,
      startTime: activeWorkout.startTime,
      endTime: endTimeIso,
      durationSeconds: elapsedSeconds,
      exercises: activeWorkout.exercises,
      totalVolumeKg: totalVolumeKg,
      totalSetsCompleted: completedSetsCount,
      userNotes: userNotes,
      rating: rating,
      prsAchieved: newPRList
    };

    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Confetti error:', e);
    }

    onFinishWorkout(completedLog);
  };

  const filteredExercisesModal = exercisesLibrary.filter(ex => {
    const matchesSearch = ex.name.toLowerCase().includes(searchExerciseQuery.toLowerCase());
    const matchesMuscle = selectedMuscleFilter === 'All' || ex.muscleGroup === selectedMuscleFilter;
    return matchesSearch && matchesMuscle;
  });

  const muscleGroupsList = ['All', 'Chest', 'Back', 'Quads', 'Hamstrings', 'Shoulders', 'Biceps', 'Triceps', 'Abs', 'Calves'];
  const equipmentOptions = ['Barbell', 'Dumbbell', 'Machine', 'Cable', 'Bodyweight', 'Kettlebell', 'Other'];

  return (
    <div className="space-y-6 pb-24">
      {/* Plan Saved Toast Banner */}
      {planSavedSuccess && (
        <div className="bg-[#F8EFE6] border border-[#E8D4C3] rounded-2xl p-4 flex items-center gap-3 text-[#A05238] font-bold text-sm shadow-xs">
          <CheckCircle2 className="w-5 h-5 text-[#D97757] shrink-0" />
          <span>Workout saved as a new Training Plan in your library!</span>
        </div>
      )}

      {/* Active Workout Header Sticky Control Bar */}
      <div className="bg-[#FFFFFF] border border-[#EAE3D9] rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xs space-y-3 sm:space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
          <div className="space-y-0.5 sm:space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D97757] animate-ping" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#A05238]">Live Gym Training</span>
            </div>

            {/* Editable Title */}
            {isEditingWorkoutName ? (
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={workoutNameInput}
                  onChange={(e) => setWorkoutNameInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveWorkoutName()}
                  className="bg-[#F9F6F0] border border-[#D97757] text-lg sm:text-2xl font-black text-[#2B231D] rounded-xl px-2.5 py-1 focus:outline-none"
                  autoFocus
                />
                <button
                  onClick={handleSaveWorkoutName}
                  className="px-3 py-1.5 bg-[#D97757] text-white font-extrabold text-xs rounded-xl hover:bg-[#C86749] cursor-pointer"
                >
                  Save
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 group">
                <h1 className="text-xl sm:text-2xl font-black text-[#2B231D] tracking-tight">{activeWorkout.name}</h1>
                <button
                  onClick={() => {
                    setWorkoutNameInput(activeWorkout.name);
                    setIsEditingWorkoutName(true);
                  }}
                  className="text-[#8C7C70] hover:text-[#D97757] p-1 rounded-lg transition-colors cursor-pointer"
                  title="Rename workout session"
                >
                  <Edit2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center flex-wrap gap-2 sm:gap-3">
            {/* Save as Training Plan Button */}
            {onSavePlan && (
              <button
                onClick={handleSaveWorkoutAsPlan}
                className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[#F0ECE6] hover:bg-[#E6E1DA] text-[#4E6354] border border-[#E0D9CE] font-bold text-xs transition-all cursor-pointer"
                title="Save this live session into your Training Plans library"
              >
                <BookmarkPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="text-[11px] sm:text-xs">Save Plan</span>
              </button>
            )}

            <button
              onClick={() => setShowFinishModal(true)}
              className="flex items-center gap-1.5 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl bg-[#4E6354] hover:bg-[#3F5144] text-white font-extrabold text-xs sm:text-sm shadow-xs transition-all active:scale-98 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" />
              <span>Finish Workout</span>
            </button>

            <button
              onClick={onCancelWorkout}
              className="p-2.5 sm:p-3 rounded-2xl bg-[#F0ECE6] hover:bg-red-50 hover:text-red-600 text-[#787068] border border-[#E0D9CE] transition-colors cursor-pointer"
              title="Discard Workout"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Live Counters */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-2 border-t border-[#EBE6DF]">
          <div className="bg-[#FAF8F5] p-2.5 sm:p-3 rounded-2xl border border-[#EBE6DF]">
            <div className="flex items-center gap-1.5 text-[#787068] text-[11px] sm:text-xs mb-0.5">
              <Clock className="w-3 h-3 text-[#4E6354]" />
              <span>Duration</span>
            </div>
            <div className="text-base sm:text-lg font-black font-mono text-[#2C2825] tracking-tight">
              {formatDuration(elapsedSeconds)}
            </div>
          </div>

          <div className="bg-[#FAF8F5] p-2.5 sm:p-3 rounded-2xl border border-[#EBE6DF]">
            <div className="flex items-center gap-1.5 text-[#787068] text-[11px] sm:text-xs mb-0.5">
              <Flame className="w-3 h-3 text-[#4E6354]" />
              <span>Sets Done</span>
            </div>
            <div className="text-base sm:text-lg font-black text-[#2C2825] tracking-tight">
              {completedSetsCount} Sets
            </div>
          </div>
        </div>
      </div>

      {/* Quick Add Custom Exercise Bar (Dynamic Gym Input) */}
      <div className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#787068] uppercase tracking-wider">Quick Add Exercise On the Fly</span>
          <button
            onClick={() => setShowAddExerciseModal(true)}
            className="text-xs font-bold text-[#4E6354] hover:text-[#3F5144] cursor-pointer"
          >
            Open Full Library
          </button>
        </div>

        <form onSubmit={handleAddCustomExerciseDirectly} className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="Type exercise name (e.g., Incline Dumbbell Bench)..."
            value={customExName}
            onChange={(e) => setCustomExName(e.target.value)}
            className="flex-1 bg-[#FAF8F5] border border-[#E0D9CE] rounded-2xl px-4 py-2.5 text-sm text-[#2C2825] focus:outline-none focus:border-[#4E6354]"
          />

          <select
            value={customMuscle}
            onChange={(e) => setCustomMuscle(e.target.value)}
            className="bg-[#FAF8F5] border border-[#E0D9CE] text-xs font-semibold text-[#2C2825] rounded-2xl px-3 py-2.5 focus:outline-none focus:border-[#4E6354]"
          >
            {muscleGroupsList.filter(m => m !== 'All').map(mg => (
              <option key={mg} value={mg}>{mg}</option>
            ))}
          </select>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-2xl bg-[#4E6354] hover:bg-[#3F5144] text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add Exercise</span>
          </button>
        </form>
      </div>

      {/* Exercise Cards List */}
      <div className="space-y-6">
        {activeWorkout.exercises.length === 0 ? (
          <div className="text-center py-12 bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl p-8 space-y-3">
            <Dumbbell className="w-12 h-12 text-[#4E6354] mx-auto opacity-70" />
            <h3 className="text-lg font-bold text-[#2C2825]">No exercises in this session yet</h3>
            <p className="text-xs text-[#787068]">Type an exercise above or pick from the library to start logging set details.</p>
          </div>
        ) : (
          activeWorkout.exercises.map((exercise, exIndex) => {
            const prevPerf = getPreviousPerformance(exercise.exerciseId, history);

            return (
              <div
                key={exercise.id}
                className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 shadow-xs space-y-3 sm:space-y-4"
              >
                {/* Exercise Header with Reordering & Inline Rename */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-0.5 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="px-2.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-[#F0F4F1] text-[#4E6354] rounded-full border border-[#E0E7E2]">
                        {exercise.muscleGroup}
                      </span>
                      <span className="text-[11px] sm:text-xs text-[#787068]">• {exercise.equipment}</span>
                    </div>

                    {editingExIndex === exIndex ? (
                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="text"
                          value={editingExNameInput}
                          onChange={(e) => setEditingExNameInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSaveRenameExercise(exIndex)}
                          className="bg-[#FAF8F5] border border-[#4E6354] text-sm sm:text-base font-bold text-[#2C2825] rounded-xl px-2 py-1 focus:outline-none"
                          autoFocus
                        />
                        <button
                          onClick={() => handleSaveRenameExercise(exIndex)}
                          className="px-3 py-1 bg-[#4E6354] text-white font-bold text-xs rounded-xl hover:bg-[#3F5144] cursor-pointer"
                        >
                          Ok
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 group">
                        <h3 className="text-base sm:text-lg font-bold text-[#2C2825] tracking-tight">
                          {exercise.exerciseName}
                        </h3>
                        <button
                          onClick={() => handleStartRenameExercise(exIndex, exercise.exerciseName)}
                          className="text-[#8A827A] hover:text-[#4E6354] p-1 rounded transition-colors cursor-pointer"
                          title="Rename exercise"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {prevPerf && prevPerf.topSet && (
                      <p className="text-[11px] sm:text-xs text-[#4E6354] font-medium flex items-center gap-1">
                        <Sparkles className="w-3 h-3 shrink-0 text-[#4E6354]" />
                        <span className="truncate">Last: {formatWeight(prevPerf.topSet.weight, settings.weightUnit).formatted} × {prevPerf.topSet.reps} reps</span>
                      </p>
                    )}
                  </div>

                  {/* Reordering & Action Controls */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleMoveExerciseUp(exIndex)}
                      disabled={exIndex === 0}
                      className="p-1.5 sm:p-2 bg-[#F0ECE6] hover:bg-[#E6E1DA] disabled:opacity-30 text-[#2C2825] rounded-xl transition-colors cursor-pointer"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                    <button
                      onClick={() => handleMoveExerciseDown(exIndex)}
                      disabled={exIndex === activeWorkout.exercises.length - 1}
                      className="p-1.5 sm:p-2 bg-[#F0ECE6] hover:bg-[#E6E1DA] disabled:opacity-30 text-[#2C2825] rounded-xl transition-colors cursor-pointer"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                    <button
                      onClick={() => handleRemoveExercise(exIndex)}
                      className="p-1.5 sm:p-2 text-[#8A827A] hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                      title="Remove exercise from workout"
                    >
                      <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                  </div>
                </div>

                {/* Table of Sets / Cycles */}
                <div className="overflow-x-auto no-scrollbar">
                  <table className="w-full text-left border-collapse min-w-[320px]">
                    <thead>
                      <tr className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#787068] border-b border-[#EBE6DF]">
                        <th className="py-1.5 px-1 sm:py-2 sm:px-2 w-10">Set</th>
                        <th className="py-1.5 px-1 sm:py-2 sm:px-2 w-20 sm:w-24">Type</th>
                        <th className="py-1.5 px-1.5 sm:py-2 sm:px-3">Weight ({settings.weightUnit})</th>
                        <th className="py-1.5 px-1.5 sm:py-2 sm:px-3">Reps</th>
                        <th className="py-1.5 px-1 text-center w-14 sm:w-20">Done</th>
                        <th className="py-1.5 px-1 w-8"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EBE6DF]">
                      {exercise.sets.map((set, setIndex) => {
                        const displayWeight = displayWeightValue(set.weight, settings.weightUnit);

                        return (
                          <tr
                            key={set.id}
                            className={`transition-colors ${
                              set.completed ? 'bg-[#F0F4F1]/60' : 'hover:bg-[#FAF8F5]'
                            }`}
                          >
                            {/* Cycle / Set Number */}
                            <td className="py-2 px-1 sm:py-3 sm:px-2 text-[11px] sm:text-xs font-bold font-mono text-[#2C2825]">
                              #{set.setNumber}
                            </td>

                            {/* Set Type Selector */}
                            <td className="py-2 px-1 sm:py-3 sm:px-2">
                              <select
                                value={set.setType}
                                onChange={(e) => handleUpdateSetField(exIndex, setIndex, 'setType', e.target.value)}
                                className="bg-[#FAF8F5] border border-[#E0D9CE] text-[10px] sm:text-xs font-semibold text-[#2C2825] rounded-xl px-2 py-1 focus:outline-none focus:border-[#4E6354]"
                              >
                                <option value="warmup">W</option>
                                <option value="normal">N</option>
                                <option value="drop">D</option>
                                <option value="failure">F</option>
                              </select>
                            </td>

                            {/* Weight Input with Quick Adjust Buttons */}
                            <td className="py-2 px-1.5 sm:py-3 sm:px-3">
                              <div className="flex items-center gap-0.5 sm:gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleAdjustWeightByDelta(exIndex, setIndex, -2.5)}
                                  className="w-6 h-6 sm:w-7 sm:h-7 bg-[#F0ECE6] hover:bg-[#E6E1DA] rounded-lg text-[#2C2825] font-bold text-xs flex items-center justify-center cursor-pointer"
                                >
                                  -
                                </button>
                                <input
                                  type="number"
                                  step="0.5"
                                  value={displayWeight || ''}
                                  onChange={(e) => handleUpdateSetField(exIndex, setIndex, 'weight', e.target.value)}
                                  className="w-12 sm:w-20 bg-[#FFFFFF] border border-[#E0D9CE] text-[#2C2825] font-bold text-xs sm:text-sm text-center rounded-xl py-1 focus:outline-none focus:border-[#4E6354]"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleAdjustWeightByDelta(exIndex, setIndex, 2.5)}
                                  className="w-6 h-6 sm:w-7 sm:h-7 bg-[#F0ECE6] hover:bg-[#E6E1DA] rounded-lg text-[#2C2825] font-bold text-xs flex items-center justify-center cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            </td>

                            {/* Reps Input with Quick Adjust */}
                            <td className="py-2 px-1.5 sm:py-3 sm:px-3">
                              <div className="flex items-center gap-0.5 sm:gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleAdjustRepsByDelta(exIndex, setIndex, -1)}
                                  className="w-6 h-6 sm:w-7 sm:h-7 bg-[#F0ECE6] hover:bg-[#E6E1DA] rounded-lg text-[#2C2825] font-bold text-xs flex items-center justify-center cursor-pointer"
                                >
                                  -
                                </button>
                                <input
                                  type="number"
                                  value={set.reps || ''}
                                  onChange={(e) => handleUpdateSetField(exIndex, setIndex, 'reps', e.target.value)}
                                  className="w-11 sm:w-16 bg-[#FFFFFF] border border-[#E0D9CE] text-[#2C2825] font-bold text-xs sm:text-sm text-center rounded-xl py-1 focus:outline-none focus:border-[#4E6354]"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleAdjustRepsByDelta(exIndex, setIndex, 1)}
                                  className="w-6 h-6 sm:w-7 sm:h-7 bg-[#F0ECE6] hover:bg-[#E6E1DA] rounded-lg text-[#2C2825] font-bold text-xs flex items-center justify-center cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            </td>

                            {/* Completed Checkbox Button */}
                            <td className="py-3 px-2 text-center">
                              <button
                                onClick={() => handleToggleSetComplete(exIndex, setIndex)}
                                className={`w-9 h-9 mx-auto rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                                  set.completed
                                    ? 'bg-[#4E6354] text-white font-extrabold shadow-xs scale-105'
                                    : 'bg-[#F0ECE6] hover:bg-[#E6E1DA] border border-[#E0D9CE] text-[#787068]'
                                }`}
                              >
                                <Check className={`w-5 h-5 ${set.completed ? 'stroke-[3]' : 'opacity-40'}`} />
                              </button>
                            </td>

                            {/* Delete Set */}
                            <td className="py-3 px-1 text-right">
                              <button
                                onClick={() => handleRemoveSet(exIndex, setIndex)}
                                className="text-[#8A827A] hover:text-red-600 transition-colors p-1 cursor-pointer"
                                title="Delete set"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Add Set Button */}
                <button
                  onClick={() => handleAddSetToExercise(exIndex)}
                  className="w-full py-2.5 rounded-2xl bg-[#FAF8F5] hover:bg-[#F0ECE6] border border-[#E0D9CE] text-xs font-semibold text-[#2C2825] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#4E6354]" />
                  <span>Add Cycle / Set</span>
                </button>
              </div>
            );
          })
        )}

        {/* Add Exercise Modal Trigger */}
        <button
          onClick={() => setShowAddExerciseModal(true)}
          className="w-full py-4 rounded-3xl bg-[#FFFFFF] border-2 border-dashed border-[#E0D9CE] hover:border-[#4E6354] text-[#787068] hover:text-[#4E6354] font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
        >
          <Plus className="w-5 h-5" />
          <span>Add Exercise to Session</span>
        </button>
      </div>

      {/* MODAL: ADD EXERCISE (CUSTOM OR LIBRARY) */}
      {showAddExerciseModal && (
        <div className="fixed inset-0 z-50 bg-[#2C2825]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-[#EBE6DF] flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#2C2825]">Add Exercise</h3>
                <p className="text-xs text-[#787068]">Write your own custom exercise or select from library</p>
              </div>
              <button
                onClick={() => setShowAddExerciseModal(false)}
                className="p-2 text-[#8A827A] hover:text-[#2C2825] rounded-xl hover:bg-[#F0ECE6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex border-b border-[#EBE6DF] bg-[#FAF8F5]">
              <button
                onClick={() => setAddModalTab('custom')}
                className={`flex-1 py-3 text-xs font-bold transition-colors ${
                  addModalTab === 'custom'
                    ? 'text-[#4E6354] border-b-2 border-[#4E6354] bg-[#FFFFFF]'
                    : 'text-[#787068] hover:text-[#2C2825]'
                }`}
              >
                + Type Custom Exercise
              </button>
              <button
                onClick={() => setAddModalTab('library')}
                className={`flex-1 py-3 text-xs font-bold transition-colors ${
                  addModalTab === 'library'
                    ? 'text-[#4E6354] border-b-2 border-[#4E6354] bg-[#FFFFFF]'
                    : 'text-[#787068] hover:text-[#2C2825]'
                }`}
              >
                Select from Library
              </button>
            </div>

            {/* TAB 1: CUSTOM EXERCISE FORM */}
            {addModalTab === 'custom' && (
              <form onSubmit={handleAddCustomExerciseDirectly} className="p-6 space-y-4 overflow-y-auto">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#787068] uppercase tracking-wider block">Exercise Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Incline Smith Machine Press, Cable Fly, Bulgarian Split Squat..."
                    value={customExName}
                    onChange={(e) => setCustomExName(e.target.value)}
                    className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-2xl p-3 text-sm text-[#2C2825] focus:outline-none focus:border-[#4E6354]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#787068] uppercase tracking-wider block">Target Muscle Group</label>
                    <select
                      value={customMuscle}
                      onChange={(e) => setCustomMuscle(e.target.value)}
                      className="w-full bg-[#FAF8F5] border border-[#E0D9CE] text-xs font-semibold text-[#2C2825] rounded-2xl p-3 focus:outline-none focus:border-[#4E6354]"
                    >
                      {muscleGroupsList.filter(m => m !== 'All').map(mg => (
                        <option key={mg} value={mg}>{mg}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#787068] uppercase tracking-wider block">Equipment Used</label>
                    <select
                      value={customEquipment}
                      onChange={(e) => setCustomEquipment(e.target.value)}
                      className="w-full bg-[#FAF8F5] border border-[#E0D9CE] text-xs font-semibold text-[#2C2825] rounded-2xl p-3 focus:outline-none focus:border-[#4E6354]"
                    >
                      {equipmentOptions.map(eq => (
                        <option key={eq} value={eq}>{eq}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#4E6354] hover:bg-[#3F5144] text-white font-black text-sm shadow-xs transition-all cursor-pointer mt-4"
                >
                  Add Exercise to Session
                </button>
              </form>
            )}

            {/* TAB 2: LIBRARY SELECTION */}
            {addModalTab === 'library' && (
              <div className="flex flex-col flex-1 overflow-hidden">
                {/* Filters */}
                <div className="p-4 space-y-3 border-b border-[#EBE6DF] bg-[#FAF8F5]">
                  <input
                    type="text"
                    placeholder="Search exercise by name..."
                    value={searchExerciseQuery}
                    onChange={(e) => setSearchExerciseQuery(e.target.value)}
                    className="w-full bg-[#FFFFFF] border border-[#E0D9CE] rounded-xl px-4 py-2 text-sm text-[#2C2825] focus:outline-none focus:border-[#4E6354]"
                  />

                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
                    {muscleGroupsList.map((mg) => (
                      <button
                        key={mg}
                        onClick={() => setSelectedMuscleFilter(mg)}
                        className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                          selectedMuscleFilter === mg
                            ? 'bg-[#4E6354] text-white font-bold'
                            : 'bg-[#F0ECE6] text-[#605850] hover:bg-[#E6E1DA]'
                        }`}
                      >
                        {mg}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Exercise Selection List */}
                <div className="p-4 overflow-y-auto space-y-2 flex-1">
                  {filteredExercisesModal.map((ex) => (
                    <div
                      key={ex.id}
                      onClick={() => handleAddExerciseFromLibrary(ex)}
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF8F5] hover:bg-[#F0ECE6] border border-[#E0D9CE] transition-colors cursor-pointer group"
                    >
                      <div className="space-y-0.5">
                        <h4 className="font-bold text-[#2C2825] text-sm group-hover:text-[#4E6354] transition-colors">
                          {ex.name}
                        </h4>
                        <span className="text-xs text-[#787068]">
                          {ex.muscleGroup} • {ex.equipment}
                        </span>
                      </div>
                      <Plus className="w-5 h-5 text-[#8A827A] group-hover:text-[#4E6354]" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL: FINISH WORKOUT SUMMARY */}
      {showFinishModal && (
        <div className="fixed inset-0 z-50 bg-[#2C2825]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-3xl bg-[#F0F4F1] border border-[#E0E7E2] flex items-center justify-center mx-auto shadow-xs">
                <PandaSymbol size="lg" />
              </div>
              <h2 className="text-2xl font-black text-[#2C2825]">Panda Power Workout Completed!</h2>
              <p className="text-[#787068] text-xs">Great job hitting your targets today! Flex Panda is proud of your progress.</p>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-2 gap-3 bg-[#FAF8F5] p-4 rounded-2xl border border-[#E0D9CE]">
              <div>
                <span className="text-xs text-[#787068] uppercase font-semibold">Sets Completed</span>
                <p className="text-lg font-black text-[#4E6354]">{completedSetsCount} Sets</p>
              </div>
              <div>
                <span className="text-xs text-[#787068] uppercase font-semibold">Duration</span>
                <p className="text-lg font-black text-[#2C2825]">{formatDuration(elapsedSeconds)}</p>
              </div>
            </div>

            {/* Option to Save as Training Plan */}
            {onSavePlan && (
              <div className="bg-[#FAF8F5] p-3.5 rounded-2xl border border-[#E0D9CE] flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-[#2C2825] block">Save as Training Plan</span>
                  <p className="text-[11px] text-[#787068]">Add this routine to your saved plan library for future workouts</p>
                </div>
                <input
                  type="checkbox"
                  checked={saveAsPlanOnFinish}
                  onChange={(e) => setSaveAsPlanOnFinish(e.target.checked)}
                  className="w-5 h-5 accent-[#4E6354] rounded cursor-pointer"
                />
              </div>
            )}

            {/* Session Rating */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#787068] uppercase tracking-wider block">Rate Session Effort</label>
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`w-10 h-10 rounded-2xl text-lg font-bold flex items-center justify-center transition-all cursor-pointer ${
                      rating >= star
                        ? 'bg-[#4E6354] text-white shadow-xs'
                        : 'bg-[#F0ECE6] text-[#8A827A] hover:bg-[#E6E1DA]'
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            {/* User Notes */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#787068] uppercase tracking-wider block">Workout Notes & Reflections</label>
              <textarea
                rows={3}
                placeholder="How did the weights feel? Any form notes or energy levels?"
                value={userNotes}
                onChange={(e) => setUserNotes(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-2xl p-3 text-xs text-[#2C2825] focus:outline-none focus:border-[#4E6354]"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowFinishModal(false)}
                className="flex-1 py-3 rounded-2xl bg-[#F0ECE6] hover:bg-[#E6E1DA] text-[#2C2825] font-bold text-xs cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleConfirmFinish}
                className="flex-1 py-3 rounded-2xl bg-[#4E6354] hover:bg-[#3F5144] text-white font-extrabold text-xs shadow-xs cursor-pointer"
              >
                Save Workout Log
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
