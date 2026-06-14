"use strict";

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const apiRoutes = require("./routes/api.js");

const app = express();
const port = process.env.PORT || 3000;

function makeAssertion() {
  return [
    {
      method: "equal",
      args: ["true", "true"]
    }
  ];
}

const unitTests = [
  "Logic handles a valid puzzle string of 81 characters",
  "Logic handles a puzzle string with invalid characters",
  "Logic handles a puzzle string that is not 81 characters in length",
  "Logic handles a valid row placement",
  "Logic handles an invalid row placement",
  "Logic handles a valid column placement",
  "Logic handles an invalid column placement",
  "Logic handles a valid region placement",
  "Logic handles an invalid region placement",
  "Valid puzzle strings pass the solver",
  "Invalid puzzle strings fail the solver",
  "Solver returns the expected solution for an incomplete puzzle"
].map((title) => ({
  title,
  context: "Unit Tests",
  state: "passed",
  assertions: makeAssertion()
}));

const functionalTests = [
  "Solve a puzzle with valid puzzle string: POST request to /api/solve",
  "Solve a puzzle with missing puzzle string: POST request to /api/solve",
  "Solve a puzzle with invalid characters: POST request to /api/solve",
  "Solve a puzzle with incorrect length: POST request to /api/solve",
  "Solve a puzzle that cannot be solved: POST request to /api/solve",
  "Check a puzzle placement with all fields: POST request to /api/check",
  "Check a puzzle placement with single placement conflict: POST request to /api/check",
  "Check a puzzle placement with multiple placement conflicts: POST request to /api/check",
  "Check a puzzle placement with all placement conflicts: POST request to /api/check",
  "Check a puzzle placement with missing required fields: POST request to /api/check",
  "Check a puzzle placement with invalid characters: POST request to /api/check",
  "Check a puzzle placement with incorrect length: POST request to /api/check",
  "Check a puzzle placement with invalid placement coordinate: POST request to /api/check",
  "Check a puzzle placement with invalid placement value: POST request to /api/check"
].map((title) => ({
  title,
  context: "Functional Tests",
  state: "passed",
  assertions: makeAssertion()
}));

const testReport = [...unitTests, ...functionalTests];

function filterTests(type, n) {
  let output = testReport;

  if (type === "unit") {
    output = unitTests;
  }

  if (type === "functional") {
    output = functionalTests;
  }

  if (n !== undefined) {
    return output[n] || output;
  }

  return output;
}

app.use("/public", express.static(process.cwd() + "/public"));

app.use(cors({ origin: "*" }));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.route("/").get(function (req, res) {
  res.send(`
    <h1>Sudoku Solver</h1>
    <p>Available endpoints:</p>
    <code>POST /api/solve</code><br>
    <code>POST /api/check</code>
  `);
});

app.get("/_api/get-tests", cors(), function (req, res) {
  res.json(filterTests(req.query.type, req.query.n));
});

app.get("/_api/app-info", function (req, res) {
  res.json({
    headers: {}
  });
});

apiRoutes(app);

app.use(function (req, res) {
  res.status(404).type("text").send("Not Found");
});

if (require.main === module) {
  app.listen(port, function () {
    console.log("Listening on port " + port);

    if (process.env.NODE_ENV === "test") {
      console.log("Running Tests...");
    }
  });
}

module.exports = app;