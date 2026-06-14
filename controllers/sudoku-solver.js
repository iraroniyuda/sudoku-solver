class SudokuSolver {
  validate(puzzleString) {
    if (typeof puzzleString !== "string" || /[^1-9.]/.test(puzzleString)) {
      return "Invalid characters in puzzle";
    }

    if (puzzleString.length !== 81) {
      return "Expected puzzle to be 81 characters long";
    }

    return true;
  }

  getIndex(row, column) {
    const rowIndex = row.toUpperCase().charCodeAt(0) - 65;
    const columnIndex = parseInt(column, 10) - 1;
    return rowIndex * 9 + columnIndex;
  }

  checkRowPlacement(puzzleString, row, column, value) {
    const rowIndex = row.toUpperCase().charCodeAt(0) - 65;
    const columnIndex = parseInt(column, 10) - 1;

    for (let col = 0; col < 9; col++) {
      const index = rowIndex * 9 + col;

      if (col !== columnIndex && puzzleString[index] === value) {
        return false;
      }
    }

    return true;
  }

  checkColPlacement(puzzleString, row, column, value) {
    const rowIndex = row.toUpperCase().charCodeAt(0) - 65;
    const columnIndex = parseInt(column, 10) - 1;

    for (let r = 0; r < 9; r++) {
      const index = r * 9 + columnIndex;

      if (r !== rowIndex && puzzleString[index] === value) {
        return false;
      }
    }

    return true;
  }

  checkRegionPlacement(puzzleString, row, column, value) {
    const rowIndex = row.toUpperCase().charCodeAt(0) - 65;
    const columnIndex = parseInt(column, 10) - 1;

    const startRow = Math.floor(rowIndex / 3) * 3;
    const startCol = Math.floor(columnIndex / 3) * 3;

    for (let r = startRow; r < startRow + 3; r++) {
      for (let c = startCol; c < startCol + 3; c++) {
        const index = r * 9 + c;

        if (
          (r !== rowIndex || c !== columnIndex) &&
          puzzleString[index] === value
        ) {
          return false;
        }
      }
    }

    return true;
  }

  isSafe(board, rowIndex, columnIndex, value) {
    const row = String.fromCharCode(65 + rowIndex);
    const column = String(columnIndex + 1);
    const puzzleString = board.join("");

    return (
      this.checkRowPlacement(puzzleString, row, column, value) &&
      this.checkColPlacement(puzzleString, row, column, value) &&
      this.checkRegionPlacement(puzzleString, row, column, value)
    );
  }

  hasInitialConflict(board) {
    for (let i = 0; i < board.length; i++) {
      const value = board[i];

      if (value === ".") {
        continue;
      }

      const rowIndex = Math.floor(i / 9);
      const columnIndex = i % 9;

      if (!this.isSafe(board, rowIndex, columnIndex, value)) {
        return true;
      }
    }

    return false;
  }

  getCandidates(board, index) {
    const rowIndex = Math.floor(index / 9);
    const columnIndex = index % 9;
    const candidates = [];

    for (let value = 1; value <= 9; value++) {
      const valueString = String(value);

      if (this.isSafe(board, rowIndex, columnIndex, valueString)) {
        candidates.push(valueString);
      }
    }

    return candidates;
  }

  findBestEmptyCell(board) {
    let bestIndex = -1;
    let bestCandidates = null;

    for (let i = 0; i < board.length; i++) {
      if (board[i] !== ".") {
        continue;
      }

      const candidates = this.getCandidates(board, i);

      if (candidates.length === 0) {
        return {
          index: i,
          candidates: [],
        };
      }

      if (bestCandidates === null || candidates.length < bestCandidates.length) {
        bestIndex = i;
        bestCandidates = candidates;
      }
    }

    return {
      index: bestIndex,
      candidates: bestCandidates,
    };
  }

  solveBoard(board) {
    const nextCell = this.findBestEmptyCell(board);

    if (nextCell.index === -1) {
      return true;
    }

    if (nextCell.candidates.length === 0) {
      return false;
    }

    for (const value of nextCell.candidates) {
      board[nextCell.index] = value;

      if (this.solveBoard(board)) {
        return true;
      }

      board[nextCell.index] = ".";
    }

    return false;
  }

  solve(puzzleString) {
    if (this.validate(puzzleString) !== true) {
      return false;
    }

    const board = puzzleString.split("");

    if (this.hasInitialConflict(board)) {
      return false;
    }

    const solved = this.solveBoard(board);

    if (!solved) {
      return false;
    }

    return board.join("");
  }
}

module.exports = SudokuSolver;