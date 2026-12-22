import { combinations } from './combinations';

/**
 * Number of elements two arrays have in common, as a percentage of the length
 * of the longer one.
 *
 * A repeated value counts as many times as it appears in both arrays, so the
 * order of the arguments does not matter.
 *
 * @param arrayA - First array
 * @param arrayB - Second array
 * @returns The percentage, from 0 to 100. It is 0 when an array is empty
 * @throws Error if an array is null or undefined
 *
 * @example
 * ```typescript
 * getPercentOfSimilarities(['a', 'b'], ['b', 'c', 'd', 'e']); // Returns 25
 * getPercentOfSimilarities(['a', 'a'], ['a', 'b']); // Returns 50
 * ```
 */
export function getPercentOfSimilarities<T>(arrayA: T[], arrayB: T[]): number {
  // Validate inputs
  if (!arrayA || !arrayB) {
    throw new Error('Arrays cannot be null or undefined');
  }
  if (arrayA.length === 0 || arrayB.length === 0) {
    return 0;
  }

  // Count each value of arrayA, then use up one occurrence per match in arrayB
  const remaining = new Map<T, number>();
  // for...of also visits the holes of a sparse array, which count in its length
  for (const value of arrayA) {
    remaining.set(value, (remaining.get(value) ?? 0) + 1);
  }
  let matches = 0;
  for (const value of arrayB) {
    const count = remaining.get(value) ?? 0;
    if (count > 0) {
      matches++;
      remaining.set(value, count - 1);
    }
  }

  return (matches / Math.max(arrayA.length, arrayB.length)) * 100;
}

export interface SimilarityResult<T> {
  item: T[];
  similarities: number;
}

export function findSimilarities<T>(
  arrayA: T[],
  arrayB: T[],
): SimilarityResult<T>[] {
  // Validate inputs
  if (!arrayA || !arrayB) {
    throw new Error('Arrays cannot be null or undefined');
  }

  const result: SimilarityResult<T>[] = [];
  // Create copy and sort arrayA to ensure predictable combination order
  const sortedA = [...arrayA].sort();
  const cmb = combinations(sortedA);
  cmb.forEach((item) => {
    const similarities = getPercentOfSimilarities(item, arrayB);
    result.push({
      item,
      similarities,
    });
  });
  return result;
}
