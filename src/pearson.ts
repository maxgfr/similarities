export function pearsonCorrelationNumber(
  data1: number[],
  data2: number[],
): number {
  validateDatasets(data1, data2);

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

/**
 * Cosine similarity of two vectors: the cosine of the angle between them, which
 * compares their directions and ignores their lengths.
 *
 * @param vector1 - First vector
 * @param vector2 - Second vector, with the same number of dimensions
 * @returns The similarity, from -1 (opposite) to 1 (same direction). It is 0 by
 *          convention when a vector only contains zeros, and NaN when a value is
 *          NaN or infinite
 * @throws Error if the vectors are empty, missing or of different lengths
 *
 * @example
 * ```typescript
 * cosineSimilarity([1, 0], [1, 1]); // Returns ~0.7071
 * cosineSimilarity([1, 2], [-1, -2]); // Returns -1
 * ```
 */
export function cosineSimilarity(vector1: number[], vector2: number[]): number {
  validateDatasets(vector1, vector2);

  if (!vector1.every(Number.isFinite) || !vector2.every(Number.isFinite)) {
    return NaN;
  }
  // The angle with a zero vector is undefined: return 0 by convention
  if (isZero(vector1) || isZero(vector2)) {
    return 0;
  }

  return cosine(scale(vector1), scale(vector2));
}

function validateDatasets(data1: number[], data2: number[]): void {
  if (!data1 || !data2) {
    throw new Error('Datasets cannot be null or undefined');
  }
  if (data1.length === 0 || data2.length === 0) {
    throw new Error('Datasets cannot be empty');
  }
  if (data1.length !== data2.length) {
    throw new Error('The datasets must have the same length');
  }
}

function correlate(data1: number[], data2: number[]): number {
  // The correlation is undefined without variance: return 0 by convention
  if (isConstant(data1) || isConstant(data2)) {
    return 0;
  }

  return cosine(scale(center(data1)), scale(center(data2)));
}

function cosine(vector1: number[], vector2: number[]): number {
  let sumProduct = 0;
  let sumSquares1 = 0;
  let sumSquares2 = 0;
  for (let i = 0; i < vector1.length; i++) {
    sumProduct += vector1[i] * vector2[i];
    sumSquares1 += vector1[i] * vector1[i];
    sumSquares2 += vector2[i] * vector2[i];
  }

  const result = sumProduct / Math.sqrt(sumSquares1 * sumSquares2);

  // Rounding can push a perfect correlation just outside [-1, 1]
  return Math.max(-1, Math.min(1, result));
}

function isConstant(data: number[]): boolean {
  return data.every((value) => value === data[0]);
}

function isZero(data: number[]): boolean {
  return data.every((value) => value === 0);
}

// Deviations from the mean. Subtracting it before squaring keeps the precision
// of values that are large compared to their spread (timestamps, hashes).
function center(data: number[]): number[] {
  const mean = average(data);
  const deviations = data.map((value) => value - mean);
  // The computed mean is rounded: remove what is left of it
  const residual = average(deviations);
  return deviations.map((deviation) => deviation - residual);
}

// Scales the largest value close to 1. It keeps the squares in range, and a
// power of two does it without adding rounding.
function scale(data: number[]): number[] {
  const largest = data.reduce(
    (max, value) => Math.max(max, Math.abs(value)),
    0,
  );
  // Math.log2 rounds up to 1024 near the largest double, and 2 ** 1024 is Infinity
  const factor = 2 ** Math.min(1023, Math.floor(Math.log2(largest)));
  return data.map((value) => value / factor);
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
