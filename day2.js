function isSafe(levels) {
  let direction = null;

  for (let i = 1; i < levels.length; i++) {
    const diff = levels[i] - levels[i - 1];
    const absDiff = Math.abs(diff);

    // difference must be between 1 and 3
    if (absDiff < 1 || absDiff > 3) {
      return false;
    }

    if (diff > 0) {
      if (direction === "down") return false;
      direction = "up";
    } else if (diff < 0) {
      if (direction === "up") return false;
      direction = "down";
    } else {
      return false;
    }
  }

  return true;
}

function countSafeReports(input) {
  const reports = input.trim().split("\n");

  let safeCount = 0;

  for (const report of reports) {
    const levels = report.split(" ").map(Number);
    if (isSafe(levels)) {
      safeCount++;
    }
  }

  return safeCount;
}

// example usage:
const exampleInput = `
7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9
`;

console.log(countSafeReports(exampleInput)); // should output 2