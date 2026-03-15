import React from 'react';
import {
    SkipBack,
    SkipForward,
    Play,
    Pause,
    FastForward,
    RotateCcw,
    Eye
} from 'lucide-react';

const SPEED_OPTIONS = [1, 2, 4, 8];

const SolverControls = ({
    stepIndex,
    totalSteps,
    isPlaying,
    speed,
    onNext,
    onBack,
    onPlayPause,
    onShowResult,
    onSpeedChange,
    onReset,
}) => {
    const isAtStart = stepIndex <= -1;
    const isAtEnd = stepIndex >= totalSteps - 1;
    const progress = totalSteps > 0 ? Math.max(0, ((stepIndex + 1) / totalSteps) * 100) : 0;

    return (
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col gap-4">

            {/* Progress bar */}
            <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
                    {Math.max(0, stepIndex + 1)} / {totalSteps}
                </span>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transition-all duration-150"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Playback controls */}
            <div className="flex items-center justify-center gap-2">
                {/* Back */}
                <button
                    onClick={onBack}
                    disabled={isAtStart}
                    title="Previous step"
                    className="p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-30 disabled:hover:bg-slate-100 transition-all"
                >
                    <SkipBack className="w-4 h-4" />
                </button>

                {/* Play / Pause */}
                <button
                    onClick={onPlayPause}
                    title={isPlaying ? 'Pause' : 'Play'}
                    className="p-3 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-500 hover:from-primary-500 hover:to-secondary-400 text-white shadow-lg shadow-primary-500/20 transition-all transform active:scale-95"
                >
                    {isPlaying
                        ? <Pause className="w-5 h-5" />
                        : <Play className="w-5 h-5 ml-0.5" />
                    }
                </button>

                {/* Next */}
                <button
                    onClick={onNext}
                    disabled={isAtEnd}
                    title="Next step"
                    className="p-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-30 disabled:hover:bg-slate-100 transition-all"
                >
                    <SkipForward className="w-4 h-4" />
                </button>
            </div>

            {/* Speed + Show Result + Reset row */}
            <div className="flex items-center gap-2">
                {/* Speed selector */}
                <div className="flex items-center bg-slate-100 rounded-lg p-1 gap-0.5">
                    <FastForward className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-1 shrink-0" />
                    {SPEED_OPTIONS.map(s => (
                        <button
                            key={s}
                            onClick={() => onSpeedChange(s)}
                            className={`px-2 py-1 text-xs font-semibold rounded-md transition-all ${speed === s
                                    ? 'bg-white text-primary-700 shadow-sm'
                                    : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            {s}x
                        </button>
                    ))}
                </div>

                <div className="flex-1" />

                {/* Show Result */}
                <button
                    onClick={onShowResult}
                    disabled={isAtEnd}
                    title="Jump to result"
                    className="px-3 py-1.5 text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg flex items-center gap-1.5 transition-all disabled:opacity-40"
                >
                    <Eye className="w-3.5 h-3.5" />
                    Result
                </button>

                {/* Reset */}
                <button
                    onClick={onReset}
                    title="Reset solver"
                    className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg flex items-center gap-1.5 transition-all"
                >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                </button>
            </div>
        </div>
    );
};

export default SolverControls;
