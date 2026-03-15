export function validateBoard(board, size, cages) {
    // Check rows and columns for duplicates
    for (let i = 0; i < size; i++) {
        const rowSeen = new Set();
        const colSeen = new Set();
        for (let j = 0; j < size; j++) {
            if (board[i][j] !== 0) {
                if (rowSeen.has(board[i][j])) return { valid: false, reason: `Duplicate in row ${i + 1}` };
                rowSeen.add(board[i][j]);
            }
            if (board[j][i] !== 0) {
                if (colSeen.has(board[j][i])) return { valid: false, reason: `Duplicate in column ${i + 1}` };
                colSeen.add(board[j][i]);
            }
        }
    }

    // Check cages
    for (const cage of cages) {
        //check if all cells in the cage are filled
        let filled = true;
        const values = [];
        for (const cell of cage.cells) {
            const val = board[cell.r][cell.c];
            if (val === 0) {
                filled = false;
                break;
            }
            values.push(val);
        }

        // Only strictly validate full cages
        if (filled) {
            if (!isCageValid(values, cage.target, cage.op)) {
                return { valid: false, reason: `Cage ${cage.target}${cage.op} condition unmet` };
            }
        }
    }

    return { valid: true };
}


export function isCageValid(values, target, op) {
    if (values.length === 1) return values[0] === target;

    if (op === '+') {
        return values.reduce((a, b) => a + b, 0) === target;
    }
    if (op === '*') {
        return values.reduce((a, b) => a * b, 1) === target;
    }
    if (op === '-') {
        if (values.length !== 2) return false;
        return Math.abs(values[0] - values[1]) === target;
    }
    if (op === '/') {
        if (values.length !== 2) return false;
        const max = Math.max(values[0], values[1]);
        const min = Math.min(values[0], values[1]);
        return max / min === target;
    }
    return false;
}

export function isPuzzleSolved(board, size, cages) {
    // Board must be full
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (board[r][c] === 0) return false;
        }
    }
    // Must be fully valid
    return validateBoard(board, size, cages).valid;
}
