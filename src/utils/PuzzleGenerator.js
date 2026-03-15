/**
 * PuzzleGenerator.js
 * Utilities to generate an N x N KenKen board and define its cages.
 */

// Generate a valid N x N Latin square (no duplicate numbers in row or column)
export function generateLatinSquare(size) {
    const grid = Array(size).fill(null).map(() => Array(size).fill(0));

    function isValid(grid, r, c, num) {
        for (let i = 0; i < size; i++) {
            if (grid[r][i] === num) return false;
            if (grid[i][c] === num) return false;
        }
        return true;
    }

    function solve(r = 0, c = 0) {
        if (r === size) return true;
        if (c === size) return solve(r + 1, 0);

        // Try numbers 1 to size in random order
        const nums = Array.from({ length: size }, (_, i) => i + 1)
            .sort(() => Math.random() - 0.5);

        for (let num of nums) {
            if (isValid(grid, r, c, num)) {
                grid[r][c] = num;
                if (solve(r, c + 1)) return true;
                grid[r][c] = 0; // backtrack
            }
        }
        return false;
    }

    solve();
    return grid;
}

function calculateCageTarget(cells, grid, id) {
    const values = cells.map(cell => grid[cell.r][cell.c]);

    if (cells.length === 1) {
        return { id, cells, target: values[0], op: '' };
    }

    const operations = [];
    const sum = values.reduce((a, b) => a + b, 0);
    operations.push({ target: sum, op: '+' });

    const prod = values.reduce((a, b) => a * b, 1);
    operations.push({ target: prod, op: '*' });

    if (cells.length === 2) {
        const min = Math.min(values[0], values[1]);
        const max = Math.max(values[0], values[1]);
        operations.push({ target: max - min, op: '-' });

        if (max % min === 0) {
            operations.push({ target: max / min, op: '/' });
        }
    }

    const chosenOp = operations[Math.floor(Math.random() * operations.length)];
    return { id, cells, target: chosenOp.target, op: chosenOp.op };
}

// Partition grid into cages
export function generateCages(grid, size) {
    const visited = Array(size).fill(null).map(() => Array(size).fill(false));
    const cages = [];
    let cageIdCounter = 1;
    const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];

    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (!visited[r][c]) {
                const cageCells = [{ r, c }];
                visited[r][c] = true;

                // Random cage size between 1 and 4
                const targetSize = Math.floor(Math.random() * 3) + 2;
                let currentCellsOptions = [{ r, c }];

                while (cageCells.length < targetSize && currentCellsOptions.length > 0) {
                    const expandFromIdx = Math.floor(Math.random() * currentCellsOptions.length);
                    const { r: er, c: ec } = currentCellsOptions[expandFromIdx];

                    const validNeighbors = [];
                    for (let [dr, dc] of directions) {
                        const nr = er + dr, nc = ec + dc;
                        if (nr >= 0 && nr < size && nc >= 0 && nc < size && !visited[nr][nc]) {
                            validNeighbors.push({ r: nr, c: nc });
                        }
                    }

                    if (validNeighbors.length > 0) {
                        const chosen = validNeighbors[Math.floor(Math.random() * validNeighbors.length)];
                        visited[chosen.r][chosen.c] = true;
                        cageCells.push(chosen);
                        currentCellsOptions.push(chosen);
                    } else {
                        currentCellsOptions.splice(expandFromIdx, 1);
                    }
                }
                cages.push(calculateCageTarget(cageCells, grid, cageIdCounter++));
            }
        }
    }
    return cages;
}

export function generatePuzzle(size) {
    const solution = generateLatinSquare(size);
    const cages = generateCages(solution, size);
    return { size, solution, cages };
}
