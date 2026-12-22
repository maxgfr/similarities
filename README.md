# similarities

This package contains functions to find similarities between arrays:

- **Common elements:** `findSimilarities`, `getPercentOfSimilarities` and `jaccardSimilarity`
- **Numeric vectors:** `cosineSimilarity`
- **Correlation of paired data:** `pearsonCorrelationNumber`/`pearsonCorrelationString` and `spearmanCorrelation`

**✨ Key Features:**
- 🔒 **Type-safe**: Full TypeScript support with generics
- 🚀 **Performant**: O(n) lookups using Set and Map instead of indexOf
- 🛡️ **Robust**: Input validation and edge case handling
- 💎 **Immutable**: No mutations of input arrays

## Installation

```bash
yarn add similarities
```

## Find similarities in arrays

The `findSimilarities` function takes in two arrays, arrayA and arrayB, and returns an array of objects containing all possible combinations of elements from arrayA and the percentage of similarities between each combination and arrayB.

> **Note:** This function uses default sorting (lexicographic). For arrays with numeric values, results are sorted as strings (e.g., `[1, 10, 2]`). This is typically used with string arrays.

> **Note:** An array of `n` elements has `2^n - 1` combinations, so the result doubles in size with each element of arrayA. Keep arrayA under about 20 elements.

```typescript
import { findSimilarities } from 'similarities';

const arrayA = ['dog', 'cat', 'bird'];
const arrayB = ['bird', 'horse', 'tiger'];
const result = findSimilarities(arrayA, arrayB);
console.log(result);
// Output:
// [
//   { item: ['bird'], similarities: 33.33333333333333 },
//   { item: ['bird', 'cat'], similarities: 33.33333333333333 },
//   { item: ['cat'], similarities: 0 },
//   { item: ['bird', 'dog'], similarities: 33.33333333333333 },
//   { item: ['bird', 'cat', 'dog'], similarities: 33.33333333333333 },
//   { item: ['cat', 'dog'], similarities: 0 },
//   { item: ['dog'], similarities: 0 },
// ]
```

## Percentage of similarities between two arrays

The `getPercentOfSimilarities` function returns the number of common elements as a percentage of the longer array.

```typescript
import { getPercentOfSimilarities } from 'similarities';

console.log(getPercentOfSimilarities(['a', 'b'], ['b', 'c', 'd', 'e']));
// Output: 25
```

Repeated values count as many times as they appear in both arrays, so the order of the arguments does not matter:

```typescript
getPercentOfSimilarities(['a', 'a'], ['a', 'b']); // 50: one 'a' in common out of 2
getPercentOfSimilarities(['a', 'b'], ['a', 'a']); // 50
getPercentOfSimilarities(['a', 'a', 'a', 'a'], ['a']); // 25: one 'a' in common out of 4
```

> **Note:** Up to version 1.1.2, every repetition matched as soon as the other array had the value once. These three calls returned 50, 100 and 100. The results only change for arrays with repeated values, here and in `findSimilarities`.

## Jaccard similarity

The `jaccardSimilarity` function takes the arrays as sets, and returns the number of distinct elements they share divided by the number of distinct elements in either: from 0 (nothing in common) to 1 (same elements). Order and repetitions do not matter. Two empty arrays give 0 by convention.

```typescript
import { jaccardSimilarity } from 'similarities';

console.log(jaccardSimilarity(['a', 'b', 'c'], ['b', 'c', 'd']));
// Output: 0.5
```

## Cosine similarity

The `cosineSimilarity` function returns the cosine of the angle between two vectors of the same length: 1 for the same direction, 0 for a right angle, -1 for opposite directions. A vector of zeros gives 0 by convention.

```typescript
import { cosineSimilarity } from 'similarities';

console.log(cosineSimilarity([1, 2, 3], [4, 5, 6]).toFixed(4));
// Output: 0.9746
```

## Pearson correlation coefficient

The `pearsonCorrelationNumber` and `pearsonCorrelationString` functions take in two arrays, arrayA and arrayB, and returns the Pearson correlation coefficient between the two arrays.

```typescript
import { pearsonCorrelationNumber } from 'similarities';

const arrayA = [1, 2, 3, 4, 5];
const arrayB = [1, 2, 3, 4, 5];
const result1 = pearsonCorrelationNumber(arrayA, arrayB);
console.log(result1);
// Output: 1

const arrayC = [1, 2, 3, 4, 5];
const arrayD = [5, 4, 3, 2, 1];
const result2 = pearsonCorrelationNumber(arrayC, arrayD);
console.log(result2);
// Output: -1

const arrayE = [1, 2, 3, 4, 5];
const arrayF = [1, 2, 3, 4, 6];
const result3 = pearsonCorrelationNumber(arrayE, arrayF);
console.log(result3);
// Output: 0.9863939238321437
```

Each array needs values that vary: the result is 0 by convention when all the values of an array are identical. It is `NaN` when a value is `NaN`, infinite or missing.

It also works with strings.

```typescript
import { pearsonCorrelationString } from 'similarities';

const arrayA = ['a', 'b', 'c'];
const arrayB = ['c', 'b', 'a'];
const result = pearsonCorrelationString(arrayA, arrayB);
console.log(result);
// Output: -1
```

> **Note:** Each text is replaced by a 32-bit hash before the computation. Equal arrays give 1, or 0 by convention when all their hashes are identical: a repeated text, or different texts with the same hash, such as `'Aa'` and `'BB'`. Another value says nothing about how alike the words are: use `jaccardSimilarity` or `getPercentOfSimilarities` for that.

## Spearman rank correlation coefficient

The `spearmanCorrelation` function returns the Pearson correlation of the ranks. It measures how well the relation between two arrays is increasing (1) or decreasing (-1), even if it is not linear. Tied values share the average of their ranks. It is 0 by convention when all the values of an array are identical, and `NaN` when a value is `NaN` or missing.

```typescript
import { spearmanCorrelation, pearsonCorrelationNumber } from 'similarities';

const x = [1, 2, 3, 4, 5];
const y = [1, 10, 100, 1000, 10000];
console.log(spearmanCorrelation(x, y));
// Output: 1
console.log(pearsonCorrelationNumber(x, y).toFixed(4));
// Output: 0.7597
```

## Error Handling

All functions include robust input validation:

```typescript
// Throws: "Arrays cannot be null or undefined"
findSimilarities(null, ['a', 'b']);

// Throws: "Datasets cannot be empty"
pearsonCorrelationNumber([], []);

// Throws: "The arrays must have the same length"
pearsonCorrelationString(['a', 'b'], ['a', 'b', 'c']);

// Returns: 0 (handles division by zero gracefully)
pearsonCorrelationNumber([5, 5, 5], [10, 10, 10]);
```

## TypeScript Support

Full generic type support for type safety:

```typescript
import { findSimilarities, type SimilarityResult } from 'similarities';

// Strongly typed with generics
const result: SimilarityResult<string>[] = findSimilarities(
  ['a', 'b', 'c'],
  ['b', 'c', 'd']
);
```
