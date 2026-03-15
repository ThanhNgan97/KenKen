import React, { useMemo } from 'react';
import KenKenCell from './KenKenCell';
import { validateBoard } from '../utils/Validation';

const KenKenBoard = ({ size, board, cages, onChange, focusedCell }) => {
    // Memoize cage lookups to avoid O(n)^2 operations on render
    const cellData = useMemo(() => {
        if (!cages || cages.length === 0) return [];

        return Array(size).fill(0).map((_, r) =>
            Array(size).fill(0).map((_, c) => {
                const cage = cages.find(cg => cg.cells.some(cell => cell.r === r && cell.c === c));
                if (!cage) return null;

                // Is this the top-left most cell of the cage? (minimum r, then minimum c)
                const isTopLeft = cage.cells.reduce((acc, current) => {
                    if (current.r < acc.r) return current;
                    if (current.r === acc.r && current.c < acc.c) return current;
                    return acc;
                }, cage.cells[0]);

                const isTopLeftOfCage = isTopLeft.r === r && isTopLeft.c === c;

                // Determine thick borders (if adjacent cell is out of bounds or in a different cage)
                const borders = {
                    top: r === 0 || !cage.cells.some(cell => cell.r === r - 1 && cell.c === c),
                    right: c === size - 1 || !cage.cells.some(cell => cell.r === r && cell.c === c + 1),
                    bottom: r === size - 1 || !cage.cells.some(cell => cell.r === r + 1 && cell.c === c),
                    left: c === 0 || !cage.cells.some(cell => cell.r === r && cell.c === c - 1)
                };

                return {
                    cage,
                    isTopLeftOfCage,
                    borders
                };
            })
        );
    }, [cages, size]);

    const handleCellChange = (r, c, val) => {
        if (onChange) {
            onChange(r, c, val);
        }
    };

    if (!cages || cages.length === 0) return null;

    // GridTemplateColumns: repeat(size, minmax(0, 1fr))
    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
        gap: '0px',
        width: '100%',
        maxWidth: '500px',
        aspectRatio: '1 / 1',
        margin: '0 auto',
        border: '2px solid #1e293b' // slate-800 overall thick border
    };

    return (
        <div style={gridStyle} className="bg-slate-300 shadow-xl rounded-sm overflow-hidden mx-auto">
            {board.map((row, r) => (
                row.map((val, c) => {
                    const data = cellData[r][c];
                    if (!data) return null;

                    let isValid = true; // Assume valid unless validation fails
                    // Simple local validation logic: evaluate full board state on change
                    // For now, styling will be handled by the parent component passing `isValid` array

                    const isFocused = focusedCell?.r === r && focusedCell?.c === c;

                    return (
                        <KenKenCell
                            key={`${r}-${c}`}
                            r={r}
                            c={c}
                            value={val}
                            cageId={data.cage.id}
                            isTopLeftOfCage={data.isTopLeftOfCage}
                            cageTarget={data.cage.target}
                            cageOp={data.cage.op}
                            borders={data.borders}
                            onChange={(newVal) => handleCellChange(r, c, newVal)}
                            isFocused={isFocused}
                        />
                    );
                })
            ))}
        </div>
    );
};

export default KenKenBoard;
