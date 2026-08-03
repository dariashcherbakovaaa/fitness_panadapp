import React, { useEffect, useState } from 'react';
import { Timer, X, Plus, Minus, Play, Pause } from 'lucide-react';
import { playTimerCompletionSound } from '../lib/audio';

interface RestTimerBarProps {
  endTime: number; // timestamp in ms
  totalSeconds: number;
  exerciseName?: string;
  onFinish: () => void;
  onCancel: () => void;
  onAdjustSeconds: (deltaSeconds: number) => void;
  playSound: boolean;
}

export const RestTimerBar: React.FC<RestTimerBarProps> = ({
  endTime,
  totalSeconds,
  exerciseName,
  onFinish,
  onCancel,
  onAdjustSeconds,
  playSound
}) => {
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [pausedRemaining, setPausedRemaining] = useState<number>(0);

  useEffect(() => {
    if (isPaused) return;

    const updateTimer = () => {
      const now = Date.now();
      const diff = Math.max(0, Math.ceil((endTime - now) / 1000));
      setRemainingSeconds(diff);

      if (diff <= 0) {
        if (playSound) {
          playTimerCompletionSound();
        }
        onFinish();
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 500);

    return () => clearInterval(interval);
  }, [endTime, isPaused, onFinish, playSound]);

  const togglePause = () => {
    if (isPaused) {
      // Resume timer
      const newEndTime = Date.now() + pausedRemaining * 1000;
      onAdjustSeconds(newEndTime - endTime);
      setIsPaused(false);
    } else {
      // Pause timer
      setPausedRemaining(remainingSeconds);
      setIsPaused(true);
    }
  };

  const progressPercent = totalSeconds > 0 
    ? Math.min(100, Math.max(0, ((totalSeconds - remainingSeconds) / totalSeconds) * 100))
    : 0;

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-lg bg-[#FFFFFF] border border-[#EBE6DF] rounded-3xl shadow-xl p-3 sm:p-4 text-[#2C2825]">
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="p-2 bg-[#F0F4F1] text-[#4E6354] border border-[#E0E7E2] rounded-2xl animate-pulse">
            <Timer className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#4E6354]">Rest Timer</span>
              {exerciseName && <span className="text-xs text-[#787068] truncate">• {exerciseName}</span>}
            </div>
            <div className="text-2xl font-black font-mono tracking-tight text-[#2C2825]">
              {formattedTime}
            </div>
          </div>
        </div>

        {/* Timer Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => onAdjustSeconds(15)}
            className="p-2 rounded-xl bg-[#F0ECE6] hover:bg-[#E6E1DA] text-[#2C2825] transition-colors text-xs font-bold flex items-center gap-1 cursor-pointer"
            title="+15 seconds"
          >
            <Plus className="w-3.5 h-3.5" /> 15s
          </button>
          <button
            onClick={() => onAdjustSeconds(-15)}
            className="p-2 rounded-xl bg-[#F0ECE6] hover:bg-[#E6E1DA] text-[#2C2825] transition-colors text-xs font-bold flex items-center gap-1 cursor-pointer"
            title="-15 seconds"
          >
            <Minus className="w-3.5 h-3.5" /> 15s
          </button>

          <button
            onClick={togglePause}
            className="p-2.5 rounded-2xl bg-[#4E6354] hover:bg-[#3F5144] text-white font-bold shadow-xs transition-all active:scale-95 cursor-pointer"
            title={isPaused ? "Resume" : "Pause"}
          >
            {isPaused ? <Play className="w-4 h-4 fill-white" /> : <Pause className="w-4 h-4 fill-white" />}
          </button>

          <button
            onClick={onCancel}
            className="p-2 rounded-xl hover:bg-[#F0ECE6] text-[#8A827A] hover:text-[#2C2825] transition-colors cursor-pointer"
            title="Skip Rest"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[#F0ECE6] h-2 rounded-full overflow-hidden">
        <div 
          className="bg-[#4E6354] h-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
};
