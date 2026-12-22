export function pearsonCorrelationNumber(
  data1: number[],
  data2: number[],
): number {
  // Validate inputs
  if (!data1 || !data2) {
    throw new Error('Datasets cannot be null or undefined');
  }
  if (data1.length === 0 || data2.length === 0) {
    throw new Error('Datasets cannot be empty');
  }
  if (data1.length !== data2.length) {
    throw new Error('The datasets must have the same length');
  }

  return correlate(data1, data2);
}

export function pearsonCorrelationString(
  arr1: string[],
  arr2: string[],
): number {
  // Validate inputs
  if (!arr1 || !arr2) {
    throw new Error('Arrays cannot be null or undefined');
  }
  if (arr1.length === 0 || arr2.length === 0) {
    throw new Error('Arrays cannot be empty');
  }
  if (arr1.length !== arr2.length) {
    throw new Error('The arrays must have the same length');
  }

  return correlate(arr1.map(hashString), arr2.map(hashString));
}

function correlate(data1: number[], data2: number[]): number {
  // The correlation is undefined without variance: return 0 by convention
  if (isConstant(data1) || isConstant(data2)) {
    return 0;
  }

  const deviations1 = scaledDeviations(data1);
  const deviations2 = scaledDeviations(data2);

  let sumProduct = 0;
  let sumSquares1 = 0;
  let sumSquares2 = 0;
  for (let i = 0; i < deviations1.length; i++) {
    sumProduct += deviations1[i] * deviations2[i];
    sumSquares1 += deviations1[i] * deviations1[i];
    sumSquares2 += deviations2[i] * deviations2[i];
  }

  const correlation = sumProduct / Math.sqrt(sumSquares1 * sumSquares2);

  // Rounding can push a perfect correlation just outside [-1, 1]
  return Math.max(-1, Math.min(1, correlation));
}

function isConstant(data: number[]): boolean {
  return data.every((value) => value === data[0]);
}

// Deviations from the mean, scaled so that the largest one is close to 1.
// Subtracting the mean before squaring keeps the precision of values that are
// large compared to their spread (timestamps, hashes). Scaling keeps the squares
// in range, and a power of two does it without adding rounding.
function scaledDeviations(data: number[]): number[] {
  const mean = average(data);
  const deviations = data.map((value) => value - mean);
  // The computed mean is rounded: remove what is left of it
  const residual = average(deviations);
  const centered = deviations.map((deviation) => deviation - residual);
  const largest = centered.reduce(
    (max, deviation) => Math.max(max, Math.abs(deviation)),
    0,
  );
  const scale = 2 ** Math.floor(Math.log2(largest));
  return centered.map((deviation) => deviation / scale);
}

function average(data: number[]): number {
  return data.reduce((sum, value) => sum + value, 0) / data.length;
}

// Helper function to hash a string to a number
function hashString(s: string): number {
  let hash = 0;
  for (let i = 0; i < s.length; i++) {
    hash = (hash << 5) - hash + s.charCodeAt(i);
    hash |= 0; // Convert to 32-bit integer
  }
  return hash;
}
