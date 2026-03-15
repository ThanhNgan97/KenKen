import React from 'react';
import { Play, Hash, ShieldCheck, CheckCircle, XCircle, RotateCcw, AlertCircle, Trophy } from 'lucide-react';

// The fixed algorithm steps — always displayed, active one is highlighted
const ALGORITHM_STEPS = [
    {
        type: 'focus',
        label: 'Select Cell',
        description: 'Pick the next empty cell to fill',
        icon: Play,
        activeColor: 'bg-blue-50 border-blue-400 text-blue-900',
        iconColor: 'text-blue-500',
        glowColor: 'shadow-blue-200',
    },
    {
        type: 'try',
        label: 'Try Number',
        description: 'Test a candidate number (1 to N)',
        icon: Hash,
        activeColor: 'bg-slate-100 border-slate-400 text-slate-900',
        iconColor: 'text-slate-500',
        glowColor: 'shadow-slate-200',
    },
    {
        type: 'check',
        label: 'Check Constraints',
        description: 'Validate row, column, and cage rules',
        icon: ShieldCheck,
        activeColor: 'bg-indigo-50 border-indigo-400 text-indigo-900',
        iconColor: 'text-indigo-500',
        glowColor: 'shadow-indigo-200',
    },
    {
        type: 'accept',
        label: 'Accept & Place',
        description: 'Number is valid — place it on the board',
        icon: CheckCircle,
        activeColor: 'bg-emerald-50 border-emerald-400 text-emerald-900',
        iconColor: 'text-emerald-500',
        glowColor: 'shadow-emerald-200',
    },
    {
        type: 'reject',
        label: 'Reject',
        description: 'Number violates constraints — try next',
        icon: XCircle,
        activeColor: 'bg-red-50 border-red-400 text-red-900',
        iconColor: 'text-red-500',
        glowColor: 'shadow-red-200',
    },
    {
        type: 'backtrack',
        label: 'Backtrack',
        description: 'No valid number — undo and go back',
        icon: RotateCcw,
        activeColor: 'bg-amber-50 border-amber-400 text-amber-900',
        iconColor: 'text-amber-500',
        glowColor: 'shadow-amber-200',
    },
    {
        type: 'exhausted',
        label: 'Exhausted',
        description: 'All numbers tried — backtrack further',
        icon: AlertCircle,
        activeColor: 'bg-orange-50 border-orange-400 text-orange-900',
        iconColor: 'text-orange-500',
        glowColor: 'shadow-orange-200',
    },
    {
        type: 'success',
        label: 'Solved!',
        description: 'All cells filled correctly',
        icon: Trophy,
        activeColor: 'bg-emerald-50 border-emerald-500 text-emerald-900',
        iconColor: 'text-emerald-600',
        glowColor: 'shadow-emerald-300',
    },
];

const StepLogger = ({ currentStep, stepIndex = -1, totalSteps = 0 }) => {
    const activeType = currentStep?.type || null;

    return (
        <div className="flex flex-col h-full bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            {/* Header */}
            <div className="bg-slate-50 border-b border-slate-200 p-3 px-4 flex justify-between items-center">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                    <Play className="w-4 h-4 text-primary-600" />
                    Algorithm Breakdown
                </h3>
                {totalSteps > 0 && (
                    <span className="text-xs bg-slate-200 text-slate-600 px-2 py-1 rounded-full font-medium tabular-nums">
                        {stepIndex + 1} / {totalSteps}
                    </span>
                )}
            </div>

            {/* Fixed step list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {ALGORITHM_STEPS.map((step) => {
                    const isActive = activeType === step.type;
                    const Icon = step.icon;

                    return (
                        <div
                            key={step.type}
                            className={`
                                flex items-center gap-3 p-3 rounded-lg border-2 transition-all duration-300
                                ${isActive
                                    ? `${step.activeColor} ${step.glowColor} shadow-md scale-[1.02]`
                                    : 'border-transparent bg-slate-50 text-slate-400'
                                }
                            `}
                        >
                            <div className={`shrink-0 ${isActive ? step.iconColor : 'text-slate-300'}`}>
                                <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className={`font-semibold text-sm ${isActive ? '' : 'text-slate-400'}`}>
                                    {step.label}
                                </div>
                                <div className={`text-xs mt-0.5 truncate ${isActive ? 'opacity-80' : 'opacity-50'}`}>
                                    {isActive && currentStep?.message
                                        ? currentStep.message
                                        : step.description
                                    }
                                </div>
                            </div>
                            {isActive && (
                                <div className="shrink-0">
                                    <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Footer hint */}
            {!activeType && totalSteps === 0 && (
                <div className="border-t border-slate-100 p-3 text-center text-xs text-slate-400">
                    Click "Solve Automatically" to start the algorithm.
                </div>
            )}
        </div>
    );
};

export default StepLogger;
