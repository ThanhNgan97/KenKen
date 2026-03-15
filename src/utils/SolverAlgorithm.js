import { isCageValid } from './Validation.js';

/**
 * Generator function that solves a KenKen board using Backtracking.
 * Yields step-by-step information for visualizing the algorithm.
 */
export function* solveKenKen(initialBoard, size, cages) {
    // Create a working copy of the board
    const board = initialBoard.map(row => [...row]);

    // Find all pre-filled or empty cells
    // We only want to fill empty cells
    const emptyCells = [];
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (board[r][c] === 0) {
                // Find which cage this cell belongs to
                const cage = cages.find(cg => cg.cells.some(cell => cell.r === r && cell.c === c));
                emptyCells.push({ r, c, cage });
            }
        }
    }

    // --- CAGE CONSTRAINT HEURISTIC ---
    // Sắp xếp các ô trống ưu tiên các ô thuộc Lồng (Cage) nhỏ trước.
    // Lồng càng nhỏ, không gian tìm kiếm (tổ hợp số) càng ít. Điều này giúp
    // phát hiện bế tắc (fail-fast) sớm hơn và tiết kiệm số lần quay lui.
    // Đồng thời, nhóm các ô trong cùng một lồng lại để chúng được duyệt liền kề nhau.
    emptyCells.sort((a, b) => {
        // 1. Ưu tiên kích thước lồng nhỏ trước
        if (a.cage.cells.length !== b.cage.cells.length) {
            return a.cage.cells.length - b.cage.cells.length;
        }
        // 2. Nếu kích thước bằng nhau, nhóm các ô trong cùng lồng lại bằng toạ độ của ô đầu tiên trong lồng
        const cageA_ID = `${a.cage.cells[0].r}-${a.cage.cells[0].c}`;
        const cageB_ID = `${b.cage.cells[0].r}-${b.cage.cells[0].c}`;
        if (cageA_ID !== cageB_ID) {
            return cageA_ID.localeCompare(cageB_ID);
        }
        return 0;
    });

    function isValidPlacement(r, c, num, cage) {
        // 1. Check Row
        for (let i = 0; i < size; i++) {
            if (board[r][i] === num) return { valid: false, reason: `Number ${num} already in row ${r + 1}` };
        }

        // 2. Check Col
        for (let i = 0; i < size; i++) {
            if (board[i][c] === num) return { valid: false, reason: `Number ${num} already in column ${c + 1}` };
        }
        // 3. Check Cage (if cage is fully filled by this placement)
        const cageValues = [];
        let isFull = true;
        for (const cell of cage.cells) {
            if (cell.r === r && cell.c === c) {
                cageValues.push(num);
            } else {
                const val = board[cell.r][cell.c];
                if (val === 0) {
                    isFull = false;
                } else {
                    cageValues.push(val);
                }
            }
        }

        if (isFull) {
            if (!isCageValid(cageValues, cage.target, cage.op)) {
                return { valid: false, reason: `Cage condition (${cage.target}${cage.op}) not met with ${num}` };
            }
        }

        return { valid: true };
    }

    // Recursive generator inside
    function* backtrack(index) {
        if (index === emptyCells.length) {
            yield { type: 'success', board: board.map(row => [...row]), message: 'Puzzle Solved!' };
            return true;
        }

        const { r, c, cage } = emptyCells[index];

        yield { type: 'focus', r, c, message: `Focusing on cell (${r + 1}, ${c + 1})` };

        for (let num = 1; num <= size; num++) {
            yield { type: 'try', r, c, num, message: `Trying number ${num} in cell (${r + 1}, ${c + 1})` };

            const check = isValidPlacement(r, c, num, cage); //true
            if (check.valid) {
                yield { type: 'accept', r, c, num, message: `Accepted ${num}. No conflicts.` };
                board[r][c] = num;

                yield { type: 'update', board: board.map(row => [...row]) };

                const result = yield* backtrack(index + 1);
                if (result) return true;

                // Backtrack
                yield { type: 'backtrack', r, c, message: `Backtracking from cell (${r + 1}, ${c + 1}). Removing ${num}.` };
                board[r][c] = 0;
                yield { type: 'update', board: board.map(row => [...row]) };
            } else {
                yield { type: 'reject', r, c, num, message: `Rejected ${num}: ${check.reason}` };
            }
        }

        yield { type: 'exhausted', r, c, message: `Exhausted all numbers for cell (${r + 1}, ${c + 1}). Going back.` };
        return false;
    }

    yield* backtrack(0);
}
