import React, { useState } from 'react';
import { Plus, Play, Edit2, Trash2, Copy, X, ArrowUp, ArrowDown } from 'lucide-react';
import { TrainingPlan, TrainingPlanExercise, Exercise, MuscleGroup, UserSettings } from '../types';

interface TrainingPlansProps {
  plans: TrainingPlan[];
  exercisesLibrary: Exercise[];
  settings: UserSettings;
  onStartPlan: (plan: TrainingPlan) => void;
  onSavePlan: (plan: TrainingPlan) => void;
  onDeletePlan: (planId: string) => void;
}

export const TrainingPlans: React.FC<TrainingPlansProps> = ({
  plans,
  exercisesLibrary,
  onStartPlan,
  onSavePlan,
  onDeletePlan
}) => {
  const [editingPlan, setEditingPlan] = useState<TrainingPlan | null>(null);
  const [isNewPlanModalOpen, setIsNewPlanModalOpen] = useState<boolean>(false);
  const [searchExerciseQuery, setSearchExerciseQuery] = useState<string>('');
  const [showAddExerciseDrawer, setShowAddExerciseDrawer] = useState<boolean>(false);

  // Custom exercise creation state within training plan builder
  const [addDrawerTab, setAddDrawerTab] = useState<'library' | 'custom'>('library');
  const [customExName, setCustomExName] = useState<string>('');
  const [customExMuscle, setCustomExMuscle] = useState<MuscleGroup>('Other');
  const [customExSets, setCustomExSets] = useState<number>(3);
  const [customExReps, setCustomExReps] = useState<string>('8-12');
  const [customExRest, setCustomExRest] = useState<number>(90);

  const allMuscleGroups: MuscleGroup[] = [
    'Other',
    'Chest',
    'Back',
    'Shoulders',
    'Biceps',
    'Triceps',
    'Quads',
    'Hamstrings',
    'Calves',
    'Abs',
    'Full Body',
    'Cardio'
  ];

  // Initialize new plan template
  const handleOpenNewPlan = () => {
    const newPlan: TrainingPlan = {
      id: 'plan-' + Date.now(),
      name: 'New Custom Training Routine',
      description: 'Custom exercise plan designed for progressive strength gains.',
      category: 'Custom',
      muscleFocus: ['Chest', 'Back'],
      exercises: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setEditingPlan(newPlan);
    setIsNewPlanModalOpen(true);
  };

  const handleEditPlan = (plan: TrainingPlan) => {
    setEditingPlan(JSON.parse(JSON.stringify(plan)));
    setIsNewPlanModalOpen(true);
  };

  const handleDuplicatePlan = (plan: TrainingPlan) => {
    const duplicated: TrainingPlan = {
      ...JSON.parse(JSON.stringify(plan)),
      id: 'plan-' + Date.now(),
      name: `${plan.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    onSavePlan(duplicated);
  };

  // Exercise management within Plan Builder
  const handleAddExerciseToPlan = (ex: Exercise) => {
    if (!editingPlan) return;

    const newPlanExercise: TrainingPlanExercise = {
      exerciseId: ex.id,
      exerciseName: ex.name,
      muscleGroup: ex.muscleGroup,
      equipment: ex.equipment,
      targetSets: 3,
      targetRepsRange: '8-12',
      defaultWeight: 20,
      targetRestSeconds: 90
    };

    const updatedExercises = [...editingPlan.exercises, newPlanExercise];

    // Automatically recalculate muscleFocus
    const musclesSet = new Set(updatedExercises.map(e => e.muscleGroup).filter(m => m !== 'Other'));

    setEditingPlan({
      ...editingPlan,
      exercises: updatedExercises,
      muscleFocus: musclesSet.size > 0 ? (Array.from(musclesSet) as MuscleGroup[]) : ['Other']
    });

    setShowAddExerciseDrawer(false);
  };

  const handleAddCustomExerciseToPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlan || !customExName.trim()) return;

    const newPlanExercise: TrainingPlanExercise = {
      exerciseId: 'custom-ex-' + Date.now(),
      exerciseName: customExName.trim(),
      muscleGroup: customExMuscle,
      equipment: 'Other',
      targetSets: customExSets || 3,
      targetRepsRange: customExReps || '8-12',
      defaultWeight: 0,
      targetRestSeconds: customExRest || 90
    };

    const updatedExercises = [...editingPlan.exercises, newPlanExercise];
    const musclesSet = new Set(updatedExercises.map(e => e.muscleGroup).filter(m => m !== 'Other'));

    setEditingPlan({
      ...editingPlan,
      exercises: updatedExercises,
      muscleFocus: musclesSet.size > 0 ? (Array.from(musclesSet) as MuscleGroup[]) : ['Other']
    });

    setCustomExName('');
    setShowAddExerciseDrawer(false);
  };

  const handleRemoveExerciseFromPlan = (index: number) => {
    if (!editingPlan) return;
    const updatedExercises = [...editingPlan.exercises];
    updatedExercises.splice(index, 1);
    const musclesSet = new Set(updatedExercises.map(e => e.muscleGroup));

    setEditingPlan({
      ...editingPlan,
      exercises: updatedExercises,
      muscleFocus: Array.from(musclesSet) as MuscleGroup[]
    });
  };

  const handleMoveExercise = (index: number, direction: 'up' | 'down') => {
    if (!editingPlan) return;
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= editingPlan.exercises.length) return;

    const updated = [...editingPlan.exercises];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;

    setEditingPlan({
      ...editingPlan,
      exercises: updated
    });
  };

  const handleUpdatePlanExerciseField = (index: number, field: keyof TrainingPlanExercise, val: any) => {
    if (!editingPlan) return;
    const updated = [...editingPlan.exercises];
    (updated[index] as any)[field] = val;

    setEditingPlan({
      ...editingPlan,
      exercises: updated
    });
  };

  const handleSaveEditingPlan = () => {
    if (!editingPlan) return;
    if (!editingPlan.name.trim()) return;

    onSavePlan({
      ...editingPlan,
      updatedAt: new Date().toISOString()
    });

    setIsNewPlanModalOpen(false);
    setEditingPlan(null);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header & Quick Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#2C2825] tracking-tight">Training Plans & Routines</h1>
          <p className="text-[#787068] text-xs">Create custom workouts, target reps, sets, and rest timers</p>
        </div>

        <button
          onClick={handleOpenNewPlan}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-[#4E6354] hover:bg-[#3F5144] text-white text-xs font-black shadow-xs transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Create New Plan</span>
        </button>
      </div>

      {/* Training Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl p-6 flex flex-col justify-between gap-6 shadow-xs hover:border-[#4E6354]/40 transition-all group"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#F0F4F1] text-[#4E6354] rounded-full border border-[#E0E7E2]">
                    {plan.category}
                  </span>
                  <h3 className="text-lg font-bold text-[#2C2825] mt-2 group-hover:text-[#4E6354] transition-colors">
                    {plan.name}
                  </h3>
                </div>

                {/* Plan Actions */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleDuplicatePlan(plan)}
                    className="p-1.5 text-[#8A827A] hover:text-[#2C2825] rounded-xl hover:bg-[#F0ECE6] transition-colors cursor-pointer"
                    title="Duplicate plan"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleEditPlan(plan)}
                    className="p-1.5 text-[#8A827A] hover:text-[#4E6354] rounded-xl hover:bg-[#F0ECE6] transition-colors cursor-pointer"
                    title="Edit plan"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDeletePlan(plan.id)}
                    className="p-1.5 text-[#8A827A] hover:text-red-600 rounded-xl hover:bg-[#F0ECE6] transition-colors cursor-pointer"
                    title="Delete plan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-[#787068] line-clamp-2">
                {plan.description}
              </p>

              {/* Muscle Focus Tags */}
              <div className="flex flex-wrap gap-1">
                {plan.muscleFocus.map((mf) => (
                  <span key={mf} className="px-2.5 py-0.5 text-[10px] bg-[#F0ECE6] text-[#605850] font-semibold rounded-lg">
                    {mf}
                  </span>
                ))}
              </div>

              {/* Exercise Preview List */}
              <div className="space-y-1.5 border-t border-[#EBE6DF] pt-3">
                <span className="text-[10px] uppercase font-bold text-[#8A827A] tracking-wider block">
                  Exercises ({plan.exercises.length})
                </span>
                <div className="space-y-1">
                  {plan.exercises.slice(0, 4).map((ex, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs text-[#2C2825]">
                      <span className="truncate max-w-[180px]">• {ex.exerciseName}</span>
                      <span className="font-mono text-[11px] text-[#787068]">
                        {ex.targetSets} × {ex.targetRepsRange}
                      </span>
                    </div>
                  ))}
                  {plan.exercises.length > 4 && (
                    <span className="text-[11px] text-[#8A827A] block italic">
                      + {plan.exercises.length - 4} more exercises
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Start Button */}
            <button
              onClick={() => onStartPlan(plan)}
              className="w-full py-3 rounded-2xl bg-[#F0F4F1] hover:bg-[#4E6354] text-[#3F5144] hover:text-white font-extrabold text-xs border border-[#E0E7E2] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start Workout Routine</span>
            </button>
          </div>
        ))}
      </div>

      {/* PLAN EDITOR MODAL */}
      {isNewPlanModalOpen && editingPlan && (
        <div className="fixed inset-0 z-50 bg-[#2b2118]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#ffffff] border border-[#e6ded5] rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-[#e6ded5] flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#2C2825]">
                {editingPlan.id.startsWith('plan-') ? 'Edit Training Plan' : 'Create Training Plan'}
              </h3>
              <button
                onClick={() => setIsNewPlanModalOpen(false)}
                className="p-2 text-[#8A827A] hover:text-[#2C2825] rounded-xl hover:bg-[#F0ECE6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {/* Plan Metadata Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-bold text-[#787068] uppercase tracking-wider block">Plan Name</label>
                  <input
                    type="text"
                    value={editingPlan.name}
                    onChange={(e) => setEditingPlan({ ...editingPlan, name: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl px-4 py-2.5 text-sm text-[#2C2825] focus:outline-none focus:border-[#4E6354]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#787068] uppercase tracking-wider block">Category</label>
                  <select
                    value={editingPlan.category}
                    onChange={(e) => setEditingPlan({ ...editingPlan, category: e.target.value as any })}
                    className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl px-4 py-2.5 text-sm text-[#2C2825] focus:outline-none focus:border-[#4E6354]"
                  >
                    <option value="Hypertrophy">Hypertrophy</option>
                    <option value="Strength">Strength</option>
                    <option value="Endurance">Endurance</option>
                    <option value="Full Body">Full Body</option>
                    <option value="Split">Split Routine</option>
                    <option value="Custom">Custom</option>
                  </select>
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-bold text-[#787068] uppercase tracking-wider block">Description</label>
                  <textarea
                    rows={2}
                    value={editingPlan.description}
                    onChange={(e) => setEditingPlan({ ...editingPlan, description: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl p-3 text-xs text-[#2C2825] focus:outline-none focus:border-[#4E6354]"
                  />
                </div>
              </div>

              {/* Plan Exercises List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-[#2C2825] uppercase tracking-wider">
                    Routine Exercises ({editingPlan.exercises.length})
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowAddExerciseDrawer(true)}
                    className="px-3 py-1.5 rounded-xl bg-[#F0F4F1] text-[#3F5144] hover:bg-[#4E6354] hover:text-white font-bold text-xs border border-[#E0E7E2] transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Exercise</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {editingPlan.exercises.map((ex, idx) => (
                    <div
                      key={idx}
                      className="bg-[#FAF8F5] border border-[#E0D9CE] rounded-2xl p-4 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <span className="w-6 h-6 shrink-0 rounded-lg bg-[#EAE5DD] text-[#2C2825] text-xs font-bold font-mono flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
                            <div>
                              <label className="text-[10px] text-[#787068] font-bold uppercase block mb-0.5">Exercise Name (Edit in your way)</label>
                              <input
                                type="text"
                                value={ex.exerciseName}
                                onChange={(e) => handleUpdatePlanExerciseField(idx, 'exerciseName', e.target.value)}
                                className="w-full bg-[#FFFFFF] border border-[#E0D9CE] rounded-xl px-3 py-1.5 text-xs text-[#2C2825] font-bold focus:outline-none focus:border-[#4E6354]"
                                placeholder="Custom exercise name..."
                              />
                            </div>
                            <div>
                              <label className="text-[10px] text-[#787068] font-bold uppercase block mb-0.5">Target Muscle (Optional)</label>
                              <select
                                value={ex.muscleGroup || 'Other'}
                                onChange={(e) => handleUpdatePlanExerciseField(idx, 'muscleGroup', e.target.value as MuscleGroup)}
                                className="w-full bg-[#FFFFFF] border border-[#E0D9CE] rounded-xl px-2.5 py-1.5 text-xs text-[#2C2825] font-semibold focus:outline-none focus:border-[#4E6354]"
                              >
                                {allMuscleGroups.map(mg => (
                                  <option key={mg} value={mg}>{mg === 'Other' ? 'None / Optional' : mg}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0 self-end sm:self-center">
                          <button
                            type="button"
                            onClick={() => handleMoveExercise(idx, 'up')}
                            disabled={idx === 0}
                            className="p-1 text-[#8A827A] hover:text-[#2C2825] disabled:opacity-30"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveExercise(idx, 'down')}
                            disabled={idx === editingPlan.exercises.length - 1}
                            className="p-1 text-[#8A827A] hover:text-[#2C2825] disabled:opacity-30"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveExerciseFromPlan(idx)}
                            className="p-1 text-[#8A827A] hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Exercise Targets */}
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="text-[10px] text-[#787068] uppercase font-bold block">Sets</label>
                          <input
                            type="number"
                            value={ex.targetSets}
                            onChange={(e) => handleUpdatePlanExerciseField(idx, 'targetSets', parseInt(e.target.value) || 1)}
                            className="w-full bg-[#FFFFFF] border border-[#E0D9CE] rounded-xl px-2.5 py-1 text-xs text-[#2C2825] font-bold"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-[#787068] uppercase font-bold block">Target Reps</label>
                          <input
                            type="text"
                            value={ex.targetRepsRange}
                            onChange={(e) => handleUpdatePlanExerciseField(idx, 'targetRepsRange', e.target.value)}
                            className="w-full bg-[#FFFFFF] border border-[#E0D9CE] rounded-xl px-2.5 py-1 text-xs text-[#2C2825] font-bold"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-[#787068] uppercase font-bold block">Rest Timer (s)</label>
                          <input
                            type="number"
                            step="15"
                            value={ex.targetRestSeconds || 90}
                            onChange={(e) => handleUpdatePlanExerciseField(idx, 'targetRestSeconds', parseInt(e.target.value) || 60)}
                            className="w-full bg-[#FFFFFF] border border-[#E0D9CE] rounded-xl px-2.5 py-1 text-xs text-[#2C2825] font-bold"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-[#EBE6DF] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsNewPlanModalOpen(false)}
                className="px-5 py-2.5 rounded-2xl bg-[#F0ECE6] hover:bg-[#E6E1DA] text-[#2C2825] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveEditingPlan}
                className="px-5 py-2.5 rounded-2xl bg-[#4E6354] hover:bg-[#3F5144] text-white font-extrabold text-xs shadow-xs"
              >
                Save Training Plan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DRAWER: ADD EXERCISE TO EDITING PLAN */}
      {showAddExerciseDrawer && (
        <div className="fixed inset-0 z-50 bg-[#2C2825]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl max-w-lg w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-[#EBE6DF] flex items-center justify-between">
              <div>
                <h4 className="font-bold text-[#2C2825] text-sm">Add Exercise to Routine</h4>
                <p className="text-xs text-[#787068]">Select from library or type your own custom exercise name</p>
              </div>
              <button onClick={() => setShowAddExerciseDrawer(false)} className="text-[#8A827A] hover:text-[#2C2825] p-1.5 rounded-xl hover:bg-[#F0ECE6]">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex border-b border-[#EBE6DF] bg-[#FAF8F5]">
              <button
                type="button"
                onClick={() => setAddDrawerTab('library')}
                className={`flex-1 py-3 text-xs font-bold transition-colors cursor-pointer ${
                  addDrawerTab === 'library'
                    ? 'text-[#4E6354] border-b-2 border-[#4E6354] bg-[#FFFFFF]'
                    : 'text-[#787068] hover:text-[#2C2825]'
                }`}
              >
                Select from Library
              </button>
              <button
                type="button"
                onClick={() => setAddDrawerTab('custom')}
                className={`flex-1 py-3 text-xs font-bold transition-colors cursor-pointer ${
                  addDrawerTab === 'custom'
                    ? 'text-[#4E6354] border-b-2 border-[#4E6354] bg-[#FFFFFF]'
                    : 'text-[#787068] hover:text-[#2C2825]'
                }`}
              >
                + Type My Own Exercise
              </button>
            </div>

            {addDrawerTab === 'library' && (
              <div className="flex flex-col flex-1 overflow-hidden">
                <div className="p-3 border-b border-[#EBE6DF]">
                  <input
                    type="text"
                    placeholder="Search library exercises..."
                    value={searchExerciseQuery}
                    onChange={(e) => setSearchExerciseQuery(e.target.value)}
                    className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl px-3 py-2 text-xs text-[#2C2825] focus:outline-none focus:border-[#4E6354]"
                  />
                </div>

                <div className="p-3 overflow-y-auto space-y-2 flex-1 max-h-[350px]">
                  {exercisesLibrary
                    .filter(ex => ex.name.toLowerCase().includes(searchExerciseQuery.toLowerCase()))
                    .map((ex) => (
                      <div
                        key={ex.id}
                        onClick={() => handleAddExerciseToPlan(ex)}
                        className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF8F5] hover:bg-[#F0ECE6] border border-[#E0D9CE] cursor-pointer transition-colors group"
                      >
                        <div>
                          <h5 className="font-bold text-[#2C2825] text-xs group-hover:text-[#4E6354] transition-colors">{ex.name}</h5>
                          <span className="text-[11px] text-[#787068]">
                            {ex.muscleGroup === 'Other' ? 'Unspecified' : ex.muscleGroup} • {ex.equipment}
                          </span>
                        </div>
                        <Plus className="w-4 h-4 text-[#4E6354]" />
                      </div>
                    ))}
                </div>
              </div>
            )}

            {addDrawerTab === 'custom' && (
              <form onSubmit={handleAddCustomExerciseToPlan} className="p-5 space-y-4 overflow-y-auto">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#787068] uppercase tracking-wider block">Exercise Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. My Heavy Bench 100kg, Cable Fly Variation..."
                    value={customExName}
                    onChange={(e) => setCustomExName(e.target.value)}
                    className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl p-3 text-sm text-[#2C2825] focus:outline-none focus:border-[#4E6354]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#787068] uppercase tracking-wider block">Target Muscle Group (Optional)</label>
                  <select
                    value={customExMuscle}
                    onChange={(e) => setCustomExMuscle(e.target.value as MuscleGroup)}
                    className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl p-2.5 text-xs text-[#2C2825] focus:outline-none focus:border-[#4E6354]"
                  >
                    {allMuscleGroups.map(mg => (
                      <option key={mg} value={mg}>{mg === 'Other' ? 'None / Optional' : mg}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-[#787068] uppercase block">Default Sets</label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={customExSets}
                      onChange={(e) => setCustomExSets(parseInt(e.target.value) || 1)}
                      className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl px-2.5 py-1.5 text-xs text-[#2C2825] font-bold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-[#787068] uppercase block">Target Reps</label>
                    <input
                      type="text"
                      value={customExReps}
                      onChange={(e) => setCustomExReps(e.target.value)}
                      className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl px-2.5 py-1.5 text-xs text-[#2C2825] font-bold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-[#787068] uppercase block">Rest Timer (s)</label>
                    <input
                      type="number"
                      step="15"
                      value={customExRest}
                      onChange={(e) => setCustomExRest(parseInt(e.target.value) || 60)}
                      className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl px-2.5 py-1.5 text-xs text-[#2C2825] font-bold"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-[#4E6354] hover:bg-[#3F5144] text-white font-extrabold text-xs shadow-xs transition-all cursor-pointer mt-2"
                >
                  Add Exercise to Plan
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
