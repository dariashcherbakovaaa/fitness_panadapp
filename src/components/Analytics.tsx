import React, { useState } from 'react';
import { WorkoutLog, Exercise, UserSettings } from '../types';
import { formatWeight, calculatePersonalRecords } from '../lib/storage';
import { Trophy, Award, Search, Sparkles } from 'lucide-react';

interface AnalyticsProps {
  history: WorkoutLog[];
  exercisesLibrary: Exercise[];
  settings: UserSettings;
  selectedExerciseId?: string;
  onSelectExercise?: (exId: string) => void;
}

export const Analytics: React.FC<AnalyticsProps> = ({
  history,
  exercisesLibrary,
  settings,
  onSelectExercise
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedMuscle, setSelectedMuscle] = useState<string>('All');

  // Compute Personal Records
  const prs = calculatePersonalRecords(history);
  const prList = Object.values(prs);

  const muscleGroups = ['All', 'Chest', 'Back', 'Quads', 'Hamstrings', 'Shoulders', 'Biceps', 'Triceps', 'Abs', 'Calves'];

  const filteredPRs = prList.filter((pr) => {
    const ex = exercisesLibrary.find((e) => e.id === pr.exerciseId);
    const matchesSearch = pr.exerciseName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMuscle = selectedMuscle === 'All' || (ex && ex.muscleGroup === selectedMuscle);
    return matchesSearch && matchesMuscle;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Trophy className="w-5 h-5 text-[#4E6354]" />
            <h1 className="text-xl sm:text-2xl font-black text-[#2C2825] tracking-tight">Personal Records (PRs)</h1>
          </div>
          <p className="text-[#787068] text-xs">Your all-time maximum lift records and calculated 1-Rep Max benchmarks</p>
        </div>

        <div className="flex items-center gap-2 bg-[#F0F4F1] px-3.5 py-2 rounded-2xl border border-[#E0E7E2]">
          <Award className="w-4 h-4 text-[#4E6354]" />
          <span className="text-xs font-bold text-[#2C2825]">{prList.length} Total PRs Recorded</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl p-4 space-y-3 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 text-[#8A827A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search PR by exercise name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FAF8F5] border border-[#E0D9CE] rounded-2xl pl-10 pr-4 py-2.5 text-xs text-[#2C2825] placeholder-[#9C948A] focus:outline-none focus:border-[#4E6354]"
          />
        </div>

        {/* Muscle Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          <span className="text-[10px] font-bold uppercase text-[#8A827A] tracking-wider pr-1">Muscle:</span>
          {muscleGroups.map((mg) => (
            <button
              key={mg}
              onClick={() => setSelectedMuscle(mg)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedMuscle === mg
                  ? 'bg-[#4E6354] text-white font-bold'
                  : 'bg-[#F0ECE6] text-[#605850] hover:bg-[#E6E1DA]'
              }`}
            >
              {mg}
            </button>
          ))}
        </div>
      </div>

      {/* PR Cards Grid */}
      {filteredPRs.length === 0 ? (
        <div className="p-10 text-center bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl text-[#8A827A] text-xs space-y-2 shadow-xs">
          <Trophy className="w-8 h-8 text-[#B8B0A6] mx-auto mb-1" />
          <p className="font-semibold text-[#2C2825]">No Personal Records found.</p>
          <p className="text-[11px] text-[#787068]">Complete workouts with recorded sets to automatically calculate your PRs!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPRs.map((pr) => {
            const exObj = exercisesLibrary.find((e) => e.id === pr.exerciseId);
            const maxW = formatWeight(pr.maxWeightKg, settings.weightUnit);
            const est1RM = formatWeight(pr.maxEstimated1RMKg, settings.weightUnit);
            const dateFormatted = new Date(pr.dateAchieved).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            });

            return (
              <div
                key={pr.exerciseId}
                onClick={() => onSelectExercise && onSelectExercise(pr.exerciseId)}
                className="bg-[#FFFFFF] border border-[#EBE6DF] hover:border-[#4E6354]/50 rounded-3xl p-5 shadow-xs hover:shadow-sm transition-all space-y-3.5 cursor-pointer group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    {exObj && (
                      <span className="px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-[#F0F4F1] text-[#4E6354] rounded-full border border-[#E0E7E2]">
                        {exObj.muscleGroup}
                      </span>
                    )}
                    <h3 className="font-extrabold text-[#2C2825] text-base mt-2 group-hover:text-[#4E6354] transition-colors">
                      {pr.exerciseName}
                    </h3>
                  </div>
                  <div className="p-2 bg-[#F0F4F1] rounded-2xl text-[#4E6354] border border-[#E0E7E2] shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div className="bg-[#FAF8F5] border border-[#EBE6DF] p-3 rounded-2xl">
                    <span className="text-[10px] uppercase text-[#8A827A] font-bold block mb-0.5">Max Lifted</span>
                    <span className="font-black text-[#4E6354] text-sm">{maxW.formatted}</span>
                  </div>

                  <div className="bg-[#FAF8F5] border border-[#EBE6DF] p-3 rounded-2xl">
                    <span className="text-[10px] uppercase text-[#8A827A] font-bold block mb-0.5">Est. 1RM</span>
                    <span className="font-black text-[#2C2825] text-sm">{est1RM.formatted}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#787068] pt-2 border-t border-[#EBE6DF]">
                  <span className="flex items-center gap-1 font-medium text-[#4E6354]">
                    <Sparkles className="w-3 h-3 text-[#4E6354]" />
                    Record Set
                  </span>
                  <span>{dateFormatted}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
