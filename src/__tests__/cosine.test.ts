import { cosineSimilarity } from '../pearson';

describe('cosineSimilarity', () => {
  // Expected values computed with 40 digits (mpmath)
  it.each`
    vector1                                 | vector2                     | result
    ${[1, 2, 3]}                            | ${[4, 5, 6]}                | ${0.9746318461970763}
    ${[1, 0]}                               | ${[1, 1]}                   | ${0.7071067811865476}
    ${[3, -1.5, 2]}                         | ${[-2, 4, 0.25]}            | ${-0.6574616020216572}
    ${[1, 0]}                               | ${[0, 1]}                   | ${0}
    ${[5]}                                  | ${[-3]}                     | ${-1}
    ${[1e200, 2e200, 3e200]}                | ${[4e-200, 5e-200, 6e-200]} | ${0.9746318461970763}
    ${[Number.MAX_VALUE, Number.MAX_VALUE]} | ${[Number.MIN_VALUE, 0]}    | ${0.7071067811865476}
  `('should be $result for $vector1 and $vector2', (row) => {
    expect(cosineSimilarity(row.vector1, row.vector2)).toBeCloseTo(
      row.result,
      15,
    );
  });

  it('should return 0 for a zero vector and NaN for a non-finite value', () => {
    expect(cosineSimilarity([0, 0], [1, 2])).toBe(0);
    expect(cosineSimilarity([1, 2], [0, 0])).toBe(0);
    expect(cosineSimilarity([0, 0], [NaN, 2])).toBeNaN();
    expect(cosineSimilarity([Infinity, 1], [1, 2])).toBeNaN();
    // eslint-disable-next-line no-sparse-arrays
    expect(cosineSimilarity([0, , 0] as number[], [1, 2, 3])).toBeNaN();
  });

  it('should reject invalid vectors', () => {
    expect(() => cosineSimilarity([], [])).toThrow('Datasets cannot be empty');
    expect(() => cosineSimilarity([1], [1, 2])).toThrow(
      'The datasets must have the same length',
    );
    expect(() =>
      cosineSimilarity(undefined as unknown as number[], [1]),
    ).toThrow('Datasets cannot be null or undefined');
  });
});
