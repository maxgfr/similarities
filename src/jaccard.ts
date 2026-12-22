/**
 * Jaccard similarity of two arrays taken as sets: the number of distinct
 * elements they share, divided by the number of distinct elements in either.
 *
 * Order and repetitions do not matter. Elements are compared like the keys of a
 * Set (`===`, except that NaN equals NaN).
 *
 * @param arrayA - First array
 * @param arrayB - Second array
 * @returns The similarity, from 0 (nothing in common) to 1 (same elements). It is
 *          0 by convention when both arrays are empty
 * @throws Error if an array is null or undefined
 *
 * @example
 * ```typescript
 * jaccardSimilarity(['a', 'b', 'c'], ['b', 'c', 'd']); // Returns 0.5
 * ```
 */
export function jaccardSimilarity<T>(arrayA: T[], arrayB: T[]): number {
  if (!arrayA || !arrayB) {
    throw new Error('Arrays cannot be null or undefined');
  }

  const setA = new Set(arrayA);
  const setB = new Set(arrayB);
  let shared = 0;
  setA.forEach((element) => {
    if (setB.has(element)) shared++;
  });

  const total = setA.size + setB.size - shared;
  return total === 0 ? 0 : shared / total;
}
