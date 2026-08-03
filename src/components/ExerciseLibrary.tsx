import React, { useState } from 'react';
import { Search, Plus, X, Award } from 'lucide-react';
import { Exercise, MuscleGroup, EquipmentType } from '../types';

interface ExerciseLibraryProps {
  exercises: Exercise[];
  onAddCustomExercise: (exercise: Exercise) => void;
  onOpenAnalyticsForExercise: (exerciseId: string) => void;
}

export const ExerciseLibrary: React.FC<ExerciseLibraryProps> = ({
  exercises,
  onAddCustomExercise,
  onOpenAnalyticsForExercise
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedMuscle, setSelectedMuscle] = useState<string>('All');
  const [selectedEquipment, setSelectedEquipment] = useState<string>('All');
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);

  // Custom exercise form state
  const [customName, setCustomName] = useState<string>('');
  const [customMuscle, setCustomMuscle] = useState<MuscleGroup>('Other');
  const [customEquipment, setCustomEquipment] = useState<EquipmentType>('Other');
  const [customDescription, setCustomDescription] = useState<string>('');

  const muscleGroups = ['All', 'Chest', 'Back', 'Quads', 'Hamstrings', 'Shoulders', 'Biceps', 'Triceps', 'Abs', 'Calves', 'Other'];
  const equipmentTypes = ['All', 'Barbell', 'Dumbbell', 'Machine', 'Cable', 'Bodyweight', 'Smith Machine', 'Other'];

  const filteredExercises = exercises.filter(ex => {
    const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMuscle = selectedMuscle === 'All' || ex.muscleGroup === selectedMuscle;
    const matchesEq = selectedEquipment === 'All' || ex.equipment === selectedEquipment;
    return matchesSearch && matchesMuscle && matchesEq;
  });

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const newEx: Exercise = {
      id: 'custom-ex-' + Date.now(),
      name: customName,
      muscleGroup: customMuscle,
      equipment: customEquipment,
      description: customDescription || 'Custom user created exercise.',
      isCustom: true
    };

    onAddCustomExercise(newEx);
    setShowCustomModal(false);
    setCustomName('');
    setCustomDescription('');
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#2C2825] tracking-tight">Exercise Library</h1>
          <p className="text-[#787068] text-xs">Browse exercises, filter by muscle groups, or create custom movements</p>
        </div>

        <button
          onClick={() => setShowCustomModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#4E6354] hover:bg-[#3F5144] text-white font-black text-xs shadow-xs transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>New Custom Exercise</span>
        </button>
      </div>

      {/* Search & Filters */}
      <div className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl p-5 space-y-4 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 text-[#8A827A] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search exercises by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-2xl pl-11 pr-4 py-2.5 text-sm text-[#2C2825] placeholder-[#9C948A] focus:outline-none focus:border-[#4E6354]"
          />
        </div>

        {/* Filter Pills */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            <span className="text-[11px] font-bold uppercase text-[#8A827A] tracking-wider pr-1">Muscle:</span>
            {muscleGroups.map((mg) => (
              <button
                key={mg}
                onClick={() => setSelectedMuscle(mg)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedMuscle === mg
                    ? 'bg-[#4E6354] text-white font-bold'
                    : 'bg-[#F0ECE6] text-[#605850] hover:bg-[#E6E1DA]'
                }`}
              >
                {mg}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            <span className="text-[11px] font-bold uppercase text-[#8A827A] tracking-wider pr-1">Equipment:</span>
            {equipmentTypes.map((eq) => (
              <button
                key={eq}
                onClick={() => setSelectedEquipment(eq)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedEquipment === eq
                    ? 'bg-[#605850] text-white font-bold'
                    : 'bg-[#F0ECE6] text-[#605850] hover:bg-[#E6E1DA]'
                }`}
              >
                {eq}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Exercises Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExercises.map((ex) => (
          <div
            key={ex.id}
            className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl p-5 flex flex-col justify-between gap-4 shadow-xs hover:border-[#4E6354]/40 transition-all group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#F0F4F1] text-[#4E6354] rounded-full border border-[#E0E7E2]">
                  {ex.muscleGroup}
                </span>
                {ex.isCustom && (
                  <span className="px-2.5 py-0.5 text-[9px] font-bold uppercase bg-[#F0F4F1] text-[#4E6354] border border-[#E0E7E2] rounded-full">
                    Custom
                  </span>
                )}
              </div>

              <h3 className="text-base font-bold text-[#2C2825] group-hover:text-[#4E6354] transition-colors">
                {ex.name}
              </h3>

              <p className="text-xs text-[#787068] line-clamp-2">
                {ex.description || `Targeting ${ex.muscleGroup} using ${ex.equipment}.`}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#EBE6DF] pt-3">
              <span className="text-xs text-[#787068] font-medium">Eq: {ex.equipment}</span>

              <button
                onClick={() => onOpenAnalyticsForExercise(ex.id)}
                className="text-xs font-bold text-[#4E6354] hover:text-[#3F5144] flex items-center gap-1 cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                <span>View PR Record</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE CUSTOM EXERCISE MODAL */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 bg-[#2C2825]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl max-w-md w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#2C2825]">New Custom Exercise</h3>
              <button onClick={() => setShowCustomModal(false)} className="text-[#8A827A] hover:text-[#2C2825]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustom} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#787068] uppercase block">Exercise Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bulgarian Split Squat"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl px-4 py-2 text-sm text-[#2C2825] focus:outline-none focus:border-[#4E6354]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#787068] uppercase block">Muscle Target (Optional)</label>
                  <select
                    value={customMuscle}
                    onChange={(e) => setCustomMuscle(e.target.value as MuscleGroup)}
                    className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl px-3 py-2 text-xs text-[#2C2825]"
                  >
                    {muscleGroups.filter(m => m !== 'All').map(m => (
                      <option key={m} value={m}>{m === 'Other' ? 'None / Optional' : m}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#787068] uppercase block">Equipment</label>
                  <select
                    value={customEquipment}
                    onChange={(e) => setCustomEquipment(e.target.value as EquipmentType)}
                    className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl px-3 py-2 text-xs text-[#2C2825]"
                  >
                    {equipmentTypes.filter(e => e !== 'All').map(e => (
                      <option key={e} value={e}>{e}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#787068] uppercase block">Description / Notes</label>
                <textarea
                  rows={2}
                  placeholder="Execution tips or notes..."
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-xl p-3 text-xs text-[#2C2825]"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-[#F0ECE6] hover:bg-[#E6E1DA] text-[#2C2825] font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#4E6354] hover:bg-[#3F5144] text-white font-black text-xs shadow-xs"
                >
                  Save Exercise
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
