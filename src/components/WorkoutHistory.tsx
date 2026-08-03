import React, { useState } from 'react';
import { Search, Trash2, ChevronDown, ChevronUp, Download, Upload, Star, Play, Sparkles } from 'lucide-react';
import { WorkoutLog, UserSettings } from '../types';
import { formatWeight } from '../lib/storage';

interface WorkoutHistoryProps {
  history: WorkoutLog[];
  settings: UserSettings;
  onDeleteLog: (id: string) => void;
  onRepeatWorkout: (log: WorkoutLog) => void;
  onImportData: (dataJson: string) => void;
}

export const WorkoutHistory: React.FC<WorkoutHistoryProps> = ({
  history,
  settings,
  onDeleteLog,
  onRepeatWorkout,
  onImportData
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedLogId, setExpandedLogId] = useState<string | null>(history.length > 0 ? history[0].id : null);

  const toggleExpand = (id: string) => {
    setExpandedLogId(expandedLogId === id ? null : id);
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(history, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `fitness_tracker_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        if (event.target?.result) {
          onImportData(event.target.result as string);
        }
      };
    }
  };

  const filteredHistory = history.filter(log => {
    const nameMatch = log.name.toLowerCase().includes(searchQuery.toLowerCase());
    const exMatch = log.exercises.some(e => e.exerciseName.toLowerCase().includes(searchQuery.toLowerCase()));
    return nameMatch || exMatch;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#2C2825] tracking-tight">Workout History Logs</h1>
          <p className="text-[#787068] text-xs">Review past sessions, set weights, reps, and performance records</p>
        </div>

        {/* Data Backup Controls */}
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF8F5] text-[#2C2825] text-xs font-bold border border-[#E0D9CE] transition-colors cursor-pointer shadow-xs">
            <Upload className="w-3.5 h-3.5 text-[#4E6354]" />
            <span>Import JSON</span>
            <input type="file" accept=".json" onChange={handleFileImport} className="hidden" />
          </label>

          <button
            onClick={handleExportData}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAF8F5] text-[#2C2825] text-xs font-bold border border-[#E0D9CE] transition-colors cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-[#4E6354]" />
            <span>Export Backup</span>
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#8A827A] absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search by workout name or exercise..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#FFFFFF] border border-[#EBE6DF] rounded-2xl pl-11 pr-4 py-3 text-sm text-[#2C2825] placeholder-[#9C948A] focus:outline-none focus:border-[#4E6354] shadow-xs"
        />
      </div>

      {/* History List */}
      <div className="space-y-4">
        {filteredHistory.length === 0 ? (
          <div className="p-12 text-center bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl text-[#787068] text-sm">
            No workout history entries found. Start and complete a session to record your history!
          </div>
        ) : (
          filteredHistory.map((log) => {
            const isExpanded = expandedLogId === log.id;
            const dateStr = new Date(log.startTime).toLocaleDateString(undefined, {
              weekday: 'short',
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            });
            const vol = formatWeight(log.totalVolumeKg, settings.weightUnit);
            const durationMin = Math.round((log.durationSeconds || 0) / 60);

            return (
              <div
                key={log.id}
                className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl overflow-hidden shadow-xs transition-all"
              >
                {/* Expandable Header */}
                <div
                  onClick={() => toggleExpand(log.id)}
                  className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF8F5] transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#4E6354] uppercase tracking-wider">{dateStr}</span>
                      {log.rating && (
                        <span className="text-xs text-[#4E6354] font-semibold flex items-center gap-1">
                          <Star className="w-3 h-3 fill-[#4E6354] text-[#4E6354]" /> {log.rating}/5
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-[#2C2825] tracking-tight">{log.name}</h3>
                    <span className="text-xs text-[#787068] block">
                      {log.exercises.length} Exercises • {log.totalSetsCompleted} Total Sets
                    </span>
                  </div>

                  {/* Summary Indicators */}
                  <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-[#EBE6DF] pt-3 md:pt-0">
                    <div className="text-left md:text-right">
                      <span className="text-[10px] text-[#8A827A] uppercase font-bold block">Volume</span>
                      <span className="font-black text-[#4E6354] text-sm">{vol.formatted}</span>
                    </div>

                    <div className="text-left md:text-right">
                      <span className="text-[10px] text-[#8A827A] uppercase font-bold block">Duration</span>
                      <span className="font-black text-[#2C2825] text-sm">{durationMin} mins</span>
                    </div>

                    <div className="p-2 rounded-xl bg-[#F0ECE6] text-[#605850]">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </div>
                </div>

                {/* Expanded Workout Exercises Details */}
                {isExpanded && (
                  <div className="p-5 sm:p-6 bg-[#FBF9F5] border-t border-[#EBE6DF] space-y-6">
                    {/* PR Badges if any */}
                    {log.prsAchieved && log.prsAchieved.length > 0 && (
                      <div className="bg-[#F0F4F1] border border-[#E0E7E2] p-3.5 rounded-2xl flex items-center gap-2 text-[#3F5144] text-xs font-semibold">
                        <Sparkles className="w-4 h-4 text-[#4E6354] shrink-0" />
                        <div>
                          <span className="font-bold">Personal Records Set: </span>
                          <span>{log.prsAchieved.join(', ')}</span>
                        </div>
                      </div>
                    )}

                    {/* Exercise Breakdown Cards */}
                    <div className="space-y-4">
                      {log.exercises.map((ex, exIdx) => (
                        <div key={exIdx} className="bg-[#FFFFFF] border border-[#EBE6DF] rounded-2xl p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-[#2C2825] text-sm">{ex.exerciseName}</h4>
                            <span className="text-xs text-[#787068]">{ex.muscleGroup}</span>
                          </div>

                          {/* Sets List */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {ex.sets.map((s, sIdx) => {
                              const sVol = formatWeight(s.weight, settings.weightUnit);

                              return (
                                <div
                                  key={sIdx}
                                  className={`p-2.5 rounded-xl border text-xs ${
                                    s.completed
                                      ? 'bg-[#F0F4F1] border-[#D5E1D8] text-[#2C2825]'
                                      : 'bg-[#FAF8F5] border-[#EBE6DF] text-[#9C948A]'
                                  }`}
                                >
                                  <div className="flex items-center justify-between text-[10px] text-[#8A827A] uppercase font-bold mb-1">
                                    <span>Set {s.setNumber}</span>
                                    <span className="capitalize">{s.setType}</span>
                                  </div>
                                  <div className="font-extrabold text-[#4E6354]">
                                    {sVol.formatted} × {s.reps} reps
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Notes if present */}
                    {log.userNotes && (
                      <div className="bg-[#FFFFFF] border border-[#EBE6DF] p-3.5 rounded-2xl text-xs space-y-1">
                        <span className="text-[10px] uppercase font-bold text-[#8A827A] block">Session Notes</span>
                        <p className="text-[#3D3732] italic">{log.userNotes}</p>
                      </div>
                    )}

                    {/* Bottom Log Actions */}
                    <div className="flex items-center justify-between pt-2">
                      <button
                        onClick={() => onRepeatWorkout(log)}
                        className="px-4 py-2 rounded-xl bg-[#F0F4F1] hover:bg-[#4E6354] text-[#3F5144] hover:text-white font-bold text-xs border border-[#E0E7E2] transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Repeat Workout Session</span>
                      </button>

                      <button
                        onClick={() => onDeleteLog(log.id)}
                        className="px-3 py-2 rounded-xl bg-[#FFFFFF] hover:bg-red-50 text-[#8A827A] hover:text-red-600 font-semibold text-xs border border-[#EBE6DF] transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete Entry</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
