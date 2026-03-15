import React from 'react';
import { Play, RefreshCw, CheckCircle, Sparkles } from 'lucide-react';

const GameControls = ({
    size,
    setSize,
    onGenerate,
    onSolve,
    onValidate,
    isSolving
}) => {
    return (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col gap-6">

            <div className="flex flex-col gap-2">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Configuration</h3>
                <div className="flex gap-2">
                    {[4, 5, 6].map(s => (
                        <button
                            key={s}
                            onClick={() => {
                                setSize(s);
                            }}
                            disabled={isSolving}
                            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${size === s
                                    ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-50'
                                }`}
                        >
                            {s}x{s}
                        </button>
                    ))}
                </div>
                <button
                    onClick={onGenerate}
                    disabled={isSolving}
                    className="mt-2 w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-900 text-white rounded-lg flex items-center justify-center gap-2 font-medium transition-colors disabled:opacity-50"
                >
                    <RefreshCw className="w-4 h-4" />
                    Generate New Puzzle
                </button>
            </div>

            <div className="h-px w-full bg-slate-100" />

            <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Gameplay</h3>
                <button
                    onClick={onValidate}
                    disabled={isSolving}
                    className="w-full py-2.5 px-4 border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg flex items-center justify-center gap-2 font-medium transition-all disabled:opacity-50"
                >
                    <CheckCircle className="w-4 h-4" />
                    Check Solution
                </button>

                <button
                    onClick={onSolve}
                    disabled={isSolving}
                    className="w-full py-3 px-4 bg-gradient-to-r from-primary-600 to-secondary-500 hover:from-primary-500 hover:to-secondary-400 text-white rounded-lg flex items-center justify-center gap-2 font-semibold shadow-lg shadow-primary-500/20 transition-all transform active:scale-95 disabled:opacity-50 disabled:active:scale-100"
                >
                    <Sparkles className="w-5 h-5" />
                    {isSolving ? 'Solving...' : 'Solve Automatically'}
                </button>
            </div>

        </div>
    );
};

export default GameControls;
