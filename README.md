# KenKen Solver Documentation

## Overview


![react](https://www.readmecodegen.com/api/social-icon?name=react&size=42&theme=github&animation=glow&textAlignment=horizontal&color=%233b82f6&showText=true&text=Dylan+Built+with+ReactJS)


This document describes the implementation of a KenKen puzzle solver using a backtracking algorithm. The solver fills empty cells in a KenKen grid while respecting row, column, and cage constraints.

The implementation is written in JavaScript and operates as a generator so that solving steps can be visualized during execution.

---

# KenKen Rules

A valid KenKen solution must satisfy the following rules:

1. Each row must contain numbers from **1 to N** with no duplicates.
2. Each column must contain numbers from **1 to N** with no duplicates.
3. Each **cage** must satisfy its arithmetic constraint.

   * `+` : sum of numbers equals the target
   * `*` : product of numbers equals the target
   * `-` : difference equals the target (usually 2 cells)
   * `/` : quotient equals the target (usually 2 cells)

---

# Solver Strategy

The solver uses a **Backtracking Algorithm**.

General idea:

1. Find all empty cells in the board.
2. Pick the next empty cell.
3. Try placing numbers from `1` to `size`.
4. Check whether the placement is valid.
5. If valid, continue solving the next cell.
6. If a conflict occurs, undo the move (backtrack).
7. Continue until the board is solved.

---

# High Level Pseudocode

```
FUNCTION solveKenKen(board, size, cages)

    emptyCells ← list of cells where board[r][c] = 0

    FUNCTION backtrack(index)

        IF index = number of emptyCells
            RETURN true

        (r, c, cage) ← emptyCells[index]

        FOR num FROM 1 TO size

            IF isValidPlacement(r, c, num, cage)

                board[r][c] ← num

                IF backtrack(index + 1)
                    RETURN true

                board[r][c] ← 0

        RETURN false

    CALL backtrack(0)

END FUNCTION
```

---

# Valid Placement Check

Before placing a number, the solver checks three constraints.

### 1. Row Constraint

The number must not already exist in the same row.

### 2. Column Constraint

The number must not already exist in the same column.

### 3. Cage Constraint

If the cage becomes fully filled after placement, the arithmetic condition must match the cage target.

---

# Pseudocode: isValidPlacement

```
FUNCTION isValidPlacement(r, c, num, cage)

    IF num exists in row r
        RETURN false

    IF num exists in column c
        RETURN false

    values ← numbers in cage including num

    IF cage becomes full
        IF cage operation does not satisfy target
            RETURN false

    RETURN true

END FUNCTION
```

---

# Cage Validation

The function `isCageValid` verifies that numbers inside a cage satisfy the required arithmetic rule.

Supported operations:

* Addition `+`
* Multiplication `*`
* Subtraction `-`
* Division `/`

Single cell cages must match the target directly.

---

# Example

Example cage:

```
Target: 6
Operation: +
Cells: (0,0), (0,1), (1,0)
```

Valid combination:

```
1 + 2 + 3 = 6
```

Invalid combination:

```
1 + 2 + 4 = 7
```

---

# Complexity

Worst-case complexity is exponential because backtracking may try many combinations.

Approximate complexity:

```
O(N^(N*N))
```

However, constraint checks significantly reduce the search space.

---

# Visualization Support

The solver is implemented as a **generator function** so that each solving step can be emitted.

Examples of emitted steps:

* `focus` – solver selects a cell
* `try` – tries a number
* `accept` – number accepted
* `reject` – number rejected
* `backtrack` – undo previous move
* `success` – puzzle solved

This allows the UI to animate the solving process.

---

# Conclusion

The KenKen solver uses a classic **constraint-based backtracking algorithm**. By validating row, column, and cage constraints during each step, the solver efficiently explores the search space until a valid puzzle solution is found.
