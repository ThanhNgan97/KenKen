import React, { useState, useEffect, useRef, useCallback } from 'react';
import KenKenBoard from './components/KenKenBoard';
import GameControls from './components/GameControls';
import StepLogger from './components/StepLogger';
import SolverControls from './components/SolverControls';
import { generatePuzzle } from './utils/PuzzleGenerator';
import { solveKenKen } from './utils/SolverAlgorithm';
import { isPuzzleSolved, validateBoard } from './utils/Validation';
import { LayoutGrid } from 'lucide-react';

export default function App() {
  const [size, setSize] = useState(4);
  const [board, setBoard] = useState([]);
  const [cages, setCages] = useState([]);
  const [focusedCell, setFocusedCell] = useState(null);

  // Solver step-by-step state
  const [allSteps, setAllSteps] = useState([]);       // All pre-computed steps
  const [stepIndex, setStepIndex] = useState(-1);      // Current step index (-1 = not started)
  const [isPlaying, setIsPlaying] = useState(false);   // Auto-playing?
  const [speed, setSpeed] = useState(1);               // 1x, 2x, 4x, 8x
  const [isSolverReady, setIsSolverReady] = useState(false); // Steps computed?

  const playIntervalRef = useRef(null);

  // Initialize game on load and size change
  useEffect(() => {
    handleGenerateNewPuzzle();
    return () => stopPlaying();
  }, [size]);

  // ─── Auto-play logic ───
  useEffect(() => {
    if (!isPlaying || !isSolverReady) return;

    const baseSpeed = size === 4 ? 150 : size === 5 ? 50 : 10;
    const intervalMs = Math.max(baseSpeed / speed, 1);

    playIntervalRef.current = setInterval(() => {
      setStepIndex(prev => {
        const next = prev + 1;
        if (next >= allSteps.length) {
          stopPlaying();
          return prev;
        }
        return next;
      });
    }, intervalMs);

    return () => {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
        playIntervalRef.current = null;
      }
    };
  }, [isPlaying, speed, isSolverReady, allSteps.length, size]);

  // ─── Apply step when stepIndex changes ───
  useEffect(() => {
    if (stepIndex < 0 || stepIndex >= allSteps.length) return;

    const step = allSteps[stepIndex];

    // Update board from the step's snapshot
    if (step.boardSnapshot) {
      setBoard(step.boardSnapshot);
    }

    // Update focused cell
    if (step.type === 'focus' || step.type === 'try') {
      setFocusedCell({ r: step.r, c: step.c });
    } else if (step.type === 'backtrack' || step.type === 'exhausted') {
      setFocusedCell({ r: step.r, c: step.c });
    } else if (step.type === 'success') {
      setFocusedCell(null);
    }

    // Auto-stop at end
    if (stepIndex >= allSteps.length - 1) {
      stopPlaying();
    }
  }, [stepIndex, allSteps]);

  const stopPlaying = () => {
    setIsPlaying(false);
    if (playIntervalRef.current) {
      clearInterval(playIntervalRef.current);
      playIntervalRef.current = null;
    }
  };

  const resetSolver = () => {
    stopPlaying();
    setAllSteps([]);
    setStepIndex(-1);
    setIsSolverReady(false);
    setFocusedCell(null);
    setSpeed(1);
  };

  const handleGenerateNewPuzzle = () => {
    resetSolver();
    const puzzle = generatePuzzle(size);
    setCages(puzzle.cages);
    setBoard(Array(size).fill(null).map(() => Array(size).fill(0)));
  };

  const handleCellChange = (r, c, val) => {
    if (isSolverReady) return;
    const newBoard = board.map(row => [...row]);
    newBoard[r][c] = val;
    setBoard(newBoard);
  };

  const handleValidate = () => {
    if (isSolverReady) return;
    const { valid, reason } = validateBoard(board, size, cages);
    if (!valid) {
      alert(`Invalid:\n${reason}`);
    } else {
      if (isPuzzleSolved(board, size, cages)) {
        alert("Congratulations! The puzzle is fully solved.");
      } else {
        alert("So far so good! Board is valid, but incomplete.");
      }
    }
  };

  // ─── Pre-compute all steps from the solver ───
  const handleSolve = useCallback(() => {
    if (isSolverReady) return;

    const initialEmptyBoard = Array(size).fill(null).map(() => Array(size).fill(0));
    const generator = solveKenKen(initialEmptyBoard, size, cages);

    // Collect all steps, attaching a board snapshot to each visual step
    const steps = [];
    let currentBoard = initialEmptyBoard.map(r => [...r]);

    for (const step of generator) {
      if (step.type === 'update' || step.type === 'success') {
        currentBoard = step.board.map(r => [...r]);
      }
      // Only keep visual steps (skip raw 'update' type)
      if (step.type !== 'update') {
        steps.push({ ...step, boardSnapshot: currentBoard.map(r => [...r]) });
      }
    }

    setAllSteps(steps);
    setStepIndex(-1);
    setIsSolverReady(true);
    setBoard(initialEmptyBoard); // Reset board to empty for playback
  }, [size, cages, isSolverReady]);

  // ─── Navigation handlers ───
  const handleNext = () => {
    if (stepIndex < allSteps.length - 1) {
      setStepIndex(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (stepIndex > 0) {
      setStepIndex(prev => prev - 1);
    } else if (stepIndex === 0) {
      setStepIndex(-1);
      setBoard(Array(size).fill(null).map(() => Array(size).fill(0)));
      setFocusedCell(null);
    }
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      stopPlaying();
    } else {
      // If at the end, restart
      if (stepIndex >= allSteps.length - 1) {
        setStepIndex(-1);
        setBoard(Array(size).fill(null).map(() => Array(size).fill(0)));
        setFocusedCell(null);
      }
      setIsPlaying(true);
    }
  };

  const handleShowResult = () => {
    stopPlaying();
    if (allSteps.length > 0) {
      setStepIndex(allSteps.length - 1);
    }
  };

  const handleSpeedChange = (newSpeed) => {
    setSpeed(newSpeed);
  };

  const currentVisualStep = stepIndex >= 0 && stepIndex < allSteps.length
    ? allSteps[stepIndex]
    : null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white shadow-sm">
            <LayoutGrid className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
            KenKen Solver Pro
          </h1>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 max-w-[1400px] mx-auto w-full p-4 lg:p-8 flex flex-col lg:flex-row gap-6 lg:gap-8 min-h-0">

        {/* Left Column: Controls and Board */}
        <div className="flex-1 flex flex-col gap-6 max-w-2xl mx-auto w-full">

          <GameControls
            size={size}
            setSize={setSize}
            onGenerate={handleGenerateNewPuzzle}
            onSolve={handleSolve}
            onValidate={handleValidate}
            isSolving={isSolverReady}
          />

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex-1 flex flex-col justify-center min-h-[400px]">
            {board.length > 0 && cages.length > 0 && (
              <KenKenBoard
                size={size}
                board={board}
                cages={cages}
                onChange={handleCellChange}
                focusedCell={focusedCell}
              />
            )}
          </div>

        </div>

        {/* Right Column: Step Logger + Controls */}
        <div className="w-full lg:w-[450px] xl:w-[500px] h-[500px] lg:h-auto shrink-0 flex flex-col gap-4">
          <StepLogger
            currentStep={currentVisualStep}
            stepIndex={stepIndex}
            totalSteps={allSteps.length}
          />
          {isSolverReady && (
            <SolverControls
              stepIndex={stepIndex}
              totalSteps={allSteps.length}
              isPlaying={isPlaying}
              speed={speed}
              onNext={handleNext}
              onBack={handleBack}
              onPlayPause={handlePlayPause}
              onShowResult={handleShowResult}
              onSpeedChange={handleSpeedChange}
              onReset={resetSolver}
            />
          )}
        </div>

      </main>

    </div>
  );
}
