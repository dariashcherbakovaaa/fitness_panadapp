import React from 'react';
import { Calendar, Trophy, Plus, Flame, BookOpen, Clock, Play, Dumbbell } from 'lucide-react';
import { UserSettings } from '../types';
import { PandaSymbol } from './PandaSymbol';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  settings: UserSettings;
  onToggleUnit: () => void;
  hasActiveWorkout: boolean;
  activeWorkoutTimeFormatted?: string;
  onOpenActiveWorkout: () => void;
  onStartQuickWorkout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  settings,
  onToggleUnit,
  hasActiveWorkout,
  activeWorkoutTimeFormatted,
  onOpenActiveWorkout,
  onStartQuickWorkout
}) => {
  const navTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Flame },
    { id: 'workout', label: 'Active Session', icon: Play, badge: hasActiveWorkout ? 'LIVE' : undefined },
    { id: 'plans', label: 'Training Plans', icon: BookOpen },
    { id: 'analytics', label: 'Progress & PRs', icon: Trophy },
    { id: 'history', label: 'Workout Log', icon: Calendar },
    { id: 'exercises', label: 'Exercise Library', icon: Dumbbell },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/90 backdrop-blur-md border-b border-[#EBE6DF] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div 
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group"
            onClick={() => setActiveTab('dashboard')}
          >
            <PandaSymbol variant="badge" size="md" className="group-hover:scale-105 transition-transform" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base sm:text-lg text-[#2C2825] tracking-tight">PandaFit</span>
              </div>
              <p className="text-xs text-[#787068] hidden sm:block">Bamboo Power & Progressive Fitness</p>
            </div>
          </div>

          {/* Center Action: Active Workout Pill or Quick Start */}
          <div className="flex items-center gap-2 sm:gap-3">
            {hasActiveWorkout ? (
              <button
                onClick={onOpenActiveWorkout}
                className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-1.5 rounded-full bg-[#F0F4F1] border border-[#D5E1D8] text-[#3F5144] hover:bg-[#E4ECE6] transition-all text-[11px] sm:text-xs font-semibold"
              >
                <span className="w-2 h-2 rounded-full bg-[#4E6354] animate-ping" />
                <Clock className="w-3.5 h-3.5" />
                <span className="truncate max-w-[120px] sm:max-w-none">Live ({activeWorkoutTimeFormatted || 'Active'})</span>
              </button>
            ) : (
              <button
                onClick={onStartQuickWorkout}
                className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl bg-[#4E6354] hover:bg-[#3F5144] text-white font-bold text-xs transition-all shadow-xs active:scale-98 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                <span className="hidden sm:inline">Start Quick Session</span>
                <span className="sm:hidden text-[11px]">Start</span>
              </button>
            )}

            {/* Weight Unit Toggle (KG / LBS) */}
            <button
              onClick={onToggleUnit}
              className="flex items-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-2xl bg-[#F0ECE6] hover:bg-[#E6E1DA] border border-[#E0D9CE] text-[11px] sm:text-xs font-bold text-[#2C2825] transition-colors cursor-pointer"
              title="Toggle weight unit"
            >
              <span className="text-[#787068] font-normal hidden xs:inline">Unit:</span>
              <span className="text-[#4E6354] uppercase font-black">{settings.weightUnit}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2 border-t border-[#EBE6DF]">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-2xl text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#EAE4DC] text-[#2C2825] font-extrabold shadow-xs border border-[#DFD8CD]'
                    : 'text-[#787068] hover:text-[#2C2825] hover:bg-[#F3EFE9]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-[#4E6354]' : 'text-[#8A827A]'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="px-1.5 py-0.2 text-[9px] font-black uppercase bg-[#4E6354] text-white rounded-full">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
