import React from 'react';
import { Play, ChevronRight, Zap } from 'lucide-react';
import { TrainingPlan, WorkoutLog, UserSettings } from '../types';
import { formatWeight } from '../lib/storage';
import { PandaSymbol } from './PandaSymbol';

interface DashboardProps {
  plans: TrainingPlan[];
  history: WorkoutLog[];
  settings: UserSettings;
  onStartPlan: (plan: TrainingPlan) => void;
  onStartQuickWorkout: () => void;
  onNavigateTab: (tab: string) => void;
  onOpenExerciseAnalytics: (exerciseId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  history,
  settings,
  onStartQuickWorkout,
  onNavigateTab
}) => {
  return (
    <div className="space-y-5 sm:space-y-7 pb-12">
      {/* Welcome & Quick Action Hero with Panda Mascot */}
      <div className="relative overflow-hidden rounded-3xl bg-[#FFFFFF] border border-[#EBE6DF] p-5 sm:p-8 shadow-xs">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-[#4E6354]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5 sm:gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="shrink-0 p-1 bg-[#F0F4F1] border border-[#E0E7E2] rounded-3xl hidden xs:block">
              <PandaSymbol size="xl" />
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0F4F1] border border-[#E0E7E2] text-[#4E6354] text-[11px] sm:text-xs font-bold">
                <span className="text-sm">🐼</span>
                <span>Flex Panda: Ready for your next training session!</span>
              </div>
              <h1 className="text-xl sm:text-3xl font-black text-[#2C2825] tracking-tight">
                Panda Power & Progressive Overload
              </h1>
              <p className="text-[#787068] text-xs sm:text-sm leading-relaxed">
                Log weight, reps, and sets. Follow your routine, track personal records, and stay consistent like a true Panda champion!
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 shrink-0">
            <button
              onClick={onStartQuickWorkout}
              className="flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl bg-[#4E6354] hover:bg-[#3F5144] text-white font-bold text-xs sm:text-sm shadow-xs transition-all active:scale-98 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Quick Workout Session</span>
            </button>
            <button
              onClick={() => onNavigateTab('plans')}
              className="flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl bg-[#F0ECE6] hover:bg-[#E6E1DA] text-[#2C2825] font-bold text-xs sm:text-sm border border-[#E0D9CE] transition-colors cursor-pointer"
            >
              <span>View Training Plans</span>
              <ChevronRight className="w-4 h-4 text-[#4E6354]" />
            </button>
          </div>
        </div>
      </div>

      {/* Recent Workout Activity List */}
      <div className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-[#2C2825] tracking-tight">Recent Sessions</h2>
          <button
            onClick={() => onNavigateTab('history')}
            className="text-xs font-bold text-[#4E6354] hover:text-[#3F5144] flex items-center gap-1 cursor-pointer"
          >
            <span>View History</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {history.length === 0 ? (
            <div className="p-8 text-center text-[#787068] text-xs bg-[#FBF9F5] rounded-2xl border border-[#EBE6DF]">
              No recent workout sessions logged yet. Start a session to track progress!
            </div>
          ) : (
            history.slice(0, 5).map((log) => {
              const dateStr = new Date(log.startTime).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric'
              });
              const vol = formatWeight(log.totalVolumeKg, settings.weightUnit);

              return (
                <div
                  key={log.id}
                  onClick={() => onNavigateTab('history')}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF8F5] hover:bg-[#F2ECE6] border border-[#E8E2D9] transition-colors cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <span className="text-[11px] text-[#4E6354] font-bold">{dateStr}</span>
                    <h4 className="font-bold text-[#2C2825] text-xs sm:text-sm truncate max-w-[180px] sm:max-w-none">{log.name}</h4>
                    <span className="text-[11px] text-[#787068] block">{log.exercises.length} Exercises • {log.totalSetsCompleted} Sets</span>
                  </div>

                  <div className="text-right">
                    <span className="font-black text-[#2C2825] text-xs sm:text-sm block">{vol.formatted}</span>
                    <span className="text-[10px] sm:text-[11px] text-[#787068]">{Math.round((log.durationSeconds || 0) / 60)} mins</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
