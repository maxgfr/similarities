import { pearsonCorrelationNumber, pearsonCorrelationString } from '../pearson';

const { MAX_VALUE, MIN_VALUE } = Number;

describe('Pearson', () => {
  describe('pearsonCorrelationNumber', () => {
    it.each`
      arrayA                  | arrayB                  | result
      ${[1, 2, 3, 4, 5]}      | ${[1, 2, 3, 4, 5]}      | ${1}
      ${[1, 2, 3, 4, 5]}      | ${[5, 4, 3, 2, 1]}      | ${-1}
      ${[1, 2, 3, 4, 5]}      | ${[1, 2, 3, 4, 6]}      | ${0.9863939238321437}
      ${[21, 54, 60, 78, 82]} | ${[20, 54, 54, 65, 45]} | ${0.7843790001900488}
    `('should work with number', ({ arrayA, arrayB, result }) => {
      expect(pearsonCorrelationNumber(arrayA, arrayB)).toBe(result);
    });

    it('should return 0 when all values are identical (no variance)', () => {
      const result = pearsonCorrelationNumber([5, 5, 5], [10, 10, 10]);
      expect(result).toBe(0);
    });

    // Expected values computed with exact rational arithmetic
    it.each`
      arrayA                                                          | arrayB             | result
      ${[1e9 + 1, 1e9 + 2, 1e9 + 3]}                                  | ${[1, 2, 3]}       | ${1}
      ${[1e9 + 1, 1e9 + 2, 1e9 + 3]}                                  | ${[3, 1, 2]}       | ${-0.5}
      ${[1766361600000, 1766361601000, 1766361602000, 1766361603000]} | ${[1, 2, 3, 5]}    | ${0.9827076298239907}
      ${[1e200, 2e200, 3e200]}                                        | ${[1, 2, 3]}       | ${1}
      ${[1e-200, 2e-200, 3e-200]}                                     | ${[1, 2, 3]}       | ${1}
      ${[0.1, 0.1, 0.1]}                                              | ${[0.7, 0.8, 0.7]} | ${0}
    `(
      'should stay accurate for $arrayA and $arrayB',
      ({ arrayA, arrayB, result }) => {
        expect(pearsonCorrelationNumber(arrayA, arrayB)).toBeCloseTo(
          result,
          12,
        );
      },
    );

    // Expected values computed with Python: exact deviations and sums of products
    // with fractions.Fraction, square roots with decimal.Decimal (50 digits)
    it.each([
      [[1e308, 1.1e308], [1, 2], 1],
      [[0, MIN_VALUE], [0, 1], 1],
      [[MAX_VALUE, -MAX_VALUE, MAX_VALUE], [1, 2, 4], 0.18898223650461363],
      [
        [1e308, 1.2e308, 1.7e308],
        [3 * MIN_VALUE, MIN_VALUE, 2 * MIN_VALUE],
        -0.27735009811261446,
      ],
      [
        [MIN_VALUE, 3 * MIN_VALUE, 2 * MIN_VALUE, 7 * MIN_VALUE],
        [1, 2, 3, 4],
        0.8344971792454872,
      ],
      [[1e308, 1.5e308, -1e308, 1e-320], [4, 1, 2, 3], -0.058222250973958195],
    ])(
      'should handle the limits of a double for %j and %j',
      (arrayA, arrayB, result) => {
        const negated = arrayB.map((value) => -value);
        expect(pearsonCorrelationNumber(arrayA, arrayB)).toBeCloseTo(
          result,
          14,
        );
        expect(pearsonCorrelationNumber(arrayB, arrayA)).toBeCloseTo(
          result,
          14,
        );
        expect(pearsonCorrelationNumber(arrayA, negated)).toBeCloseTo(
          -result,
          14,
        );
      },
    );

    it('should clamp a coefficient that rounding pushes out of [-1, 1]', () => {
      // Without the clamp: 1.0000000000000002 and -1.0000000000000002
      expect(pearsonCorrelationNumber([0, 1, 4], [0, 0.2, 0.8])).toBe(1);
      expect(pearsonCorrelationNumber([0, 1, 4], [0, -0.2, -0.8])).toBe(-1);
    });

    it('should never leave the [-1, 1] range', () => {
      for (let i = 1; i < 500; i++) {
        const data = [i / 7, i / 3, i / 11, i * 1.1];
        const scaled = data.map((value) => value * 0.3);
        const opposite = data.map((value) => value * -0.3);
        expect(pearsonCorrelationNumber(data, data)).toBeLessThanOrEqual(1);
        expect(pearsonCorrelationNumber(data, scaled)).toBeLessThanOrEqual(1);
        expect(pearsonCorrelationNumber(data, opposite)).toBeGreaterThanOrEqual(
          -1,
        );
      }
    });

    it('should return NaN when a value is NaN', () => {
      expect(pearsonCorrelationNumber([1, NaN, 3], [1, 2, 3])).toBeNaN();
    });

    it.each([
      ['NaN', [1, NaN]],
      ['only NaN', [NaN, NaN]],
      ['Infinity', [1, Infinity]],
      ['only Infinity', [Infinity, Infinity]],
      ['-Infinity', [-Infinity, 1]],
      // eslint-disable-next-line no-sparse-arrays
      ['a hole', [5, , 5] as number[]],
      ['a nested array', [[1], [2]] as unknown as number[]],
    ])('should not hide %s behind a constant dataset', (_, data) => {
      const constant = data.length === 3 ? [1, 1, 1] : [1, 1];
      expect(pearsonCorrelationNumber(data, constant)).toBeNaN();
      expect(pearsonCorrelationNumber(constant, data)).toBeNaN();
      expect(pearsonCorrelationNumber(data, data)).toBeNaN();
    });

    it('should throw error for empty arrays', () => {
      expect(() => pearsonCorrelationNumber([], [])).toThrow(
        'Datasets cannot be empty',
      );
    });

    it('should throw error for null datasets', () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      expect(() => pearsonCorrelationNumber(null as any, [1, 2])).toThrow(
        'Datasets cannot be null or undefined',
      );
    });

    it('should throw error for arrays with different lengths', () => {
      expect(() => pearsonCorrelationNumber([1, 2], [1, 2, 3])).toThrow(
        'The datasets must have the same length',
      );
    });
  });

  describe('pearsonCorrelationString', () => {
    it.each`
      arrayA                                                                   | arrayB                                                                   | result
      ${['voiture', 'maison', 'chien', 'chat', 'pomme', 'banane', 'orange']}   | ${['voiture', 'maison', 'poisson', 'chat', 'pomme', 'banane', 'orange']} | ${0.9699752721994226}
      ${['voiture', 'maison', 'poisson', 'chat', 'pomme', 'banane', 'orange']} | ${['voiture', 'maison', 'chien', 'chat', 'pomme', 'banane', 'orange']}   | ${0.9699752721994226}
      ${['a', 'b', 'c', 'd', 'e', 'f', 'g']}                                   | ${['a', 'b', 'c', 'd', 'e', 'f', 'g']}                                   | ${1}
      ${['a', 'b', 'c', 'd', 'e', 'f', 'g']}                                   | ${['g', 'f', 'e', 'd', 'c', 'b', 'a']}                                   | ${-1}
      ${['a', 'b', 'c', 'd', 'e', 'f', 'g']}                                   | ${['voiture', 'maison', 'poisson', 'chat', 'pomme', 'banane', 'orange']} | ${-0.5248621914711237}
    `('should work with string', ({ arrayA, arrayB, result }) => {
      expect(pearsonCorrelationString(arrayA, arrayB)).toBe(result);
    });

    it('should return 0 when all values are identical (no variance)', () => {
      const result = pearsonCorrelationString(
        ['same', 'same', 'same'],
        ['different', 'different', 'different'],
      );
      expect(result).toBe(0);
    });

    it.each([
      [['é', 'é']],
      [['Aa', 'BB']], // Different texts with the same hash
    ])('should return 0 for %j on both sides, as documented', (texts) => {
      expect(pearsonCorrelationString(texts, texts)).toBe(0);
    });

    it('should stay accurate for strings with a common prefix', () => {
      const ids = ['account-1', 'account-2', 'account-3'].map(
        (id) => `customer-${id}`,
      );
      expect(pearsonCorrelationString(ids, ids)).toBeCloseTo(1, 12);
      expect(pearsonCorrelationString(ids, [...ids].reverse())).toBeCloseTo(
        -1,
        12,
      );
    });

    it('should throw error for empty arrays', () => {
      expect(() => pearsonCorrelationString([], [])).toThrow(
        'Arrays cannot be empty',
      );
    });

    it('should throw error for null arrays', () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      expect(() => pearsonCorrelationString(null as any, ['a', 'b'])).toThrow(
        'Arrays cannot be null or undefined',
      );
    });

    it('should throw error for arrays with different lengths', () => {
      expect(() =>
        pearsonCorrelationString(['a', 'b'], ['a', 'b', 'c']),
      ).toThrow('The arrays must have the same length');
    });
  });
});
