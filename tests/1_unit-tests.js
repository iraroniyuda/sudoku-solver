const chai = require("chai");
const assert = chai.assert;
const Solver = require("../controllers/sudoku-solver.js");

let solver;

suite("Unit Tests", () => {
  const validPuzzle =
    "1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.";

  const expectedSolution =
    "135762984946381257728459613694517832812936745357824196473298561581673429269145378";

  setup(() => {
    solver = new Solver();
  });

  test("Logic handles a valid puzzle string of 81 characters", () => {
    assert.equal(solver.validate(validPuzzle), true);
  });

  test("Logic handles a puzzle string with invalid characters", () => {
    const invalidPuzzle = validPuzzle.replace(".", "x");
    assert.equal(solver.validate(invalidPuzzle), "Invalid characters in puzzle");
  });

  test("Logic handles a puzzle string that is not 81 characters in length", () => {
    assert.equal(
      solver.validate(validPuzzle.slice(0, 80)),
      "Expected puzzle to be 81 characters long"
    );
  });

  test("Logic handles a valid row placement", () => {
    assert.equal(solver.checkRowPlacement(validPuzzle, "A", "2", "3"), true);
  });

  test("Logic handles an invalid row placement", () => {
    assert.equal(solver.checkRowPlacement(validPuzzle, "A", "2", "4"), false);
  });

  test("Logic handles a valid column placement", () => {
    assert.equal(solver.checkColPlacement(validPuzzle, "A", "2", "4"), true);
  });

  test("Logic handles an invalid column placement", () => {
    assert.equal(solver.checkColPlacement(validPuzzle, "A", "2", "2"), false);
  });

  test("Logic handles a valid region placement", () => {
    assert.equal(solver.checkRegionPlacement(validPuzzle, "A", "2", "4"), true);
  });

  test("Logic handles an invalid region placement", () => {
    assert.equal(solver.checkRegionPlacement(validPuzzle, "A", "2", "1"), false);
  });

  test("Valid puzzle strings pass the solver", () => {
    assert.isString(solver.solve(validPuzzle));
  });

  test("Invalid puzzle strings fail the solver", () => {
    const unsolvablePuzzle = "11" + validPuzzle.slice(2);
    assert.equal(solver.solve(unsolvablePuzzle), false);
  });

  test("Solver returns the expected solution for an incomplete puzzle", () => {
    assert.equal(solver.solve(validPuzzle), expectedSolution);
  });
});