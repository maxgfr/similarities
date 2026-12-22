import { pearsonCorrelationNumber, spearmanCorrelation } from '../pearson';

describe('spearmanCorrelation', () => {
  it('should match the published IQ and TV hours example', () => {
    // https://en.wikipedia.org/wiki/Spearman's_rank_correlation_coefficient
    const iq = [106, 86, 100, 101, 99, 103, 97, 113, 112, 110];
    const tvHours = [7, 0, 27, 50, 28, 29, 20, 12, 6, 17];
    expect(spearmanCorrelation(iq, tvHours)).toBeCloseTo(-29 / 165, 15);
  });

  // Expected values computed with SciPy (scipy.stats.spearmanr)
  it.each`
    data1                    | data2                | result
    ${[1, 2, 2, 3]}          | ${[1, 2, 3, 4]}      | ${0.9486832980505139}
    ${[1, 1, 2, 2]}          | ${[1, 2, 1, 2]}      | ${0}
    ${[10, 20, 20, 20, 5]}   | ${[3, 1, 1, 2, 2]}   | ${-0.6481812160876685}
    ${[1, 2, 3, Infinity]}   | ${[4, 3, 2, 1]}      | ${-1}
    ${[-1e300, 0, 5, 1e300]} | ${[1, 10, 1e2, 1e3]} | ${1}
  `('should be $result for $data1 and $data2', ({ data1, data2, result }) => {
    expect(spearmanCorrelation(data1, data2)).toBeCloseTo(result, 15);
  });

  it('should follow an increasing relation that is not linear', () => {
    const x = [1, 2, 3, 4, 5];
    const y = x.map((value) => Math.exp(value));
    expect(spearmanCorrelation(x, y)).toBe(1);
    expect(pearsonCorrelationNumber(x, y)).toBeLessThan(0.9);
  });

  it('should return 0 without variance and NaN when a value is NaN', () => {
    expect(spearmanCorrelation([5, 5, 5], [1, 2, 3])).toBe(0);
    expect(spearmanCorrelation([5], [3])).toBe(0);
    expect(spearmanCorrelation([1, NaN, 3], [1, 2, 3])).toBeNaN();
    expect(spearmanCorrelation([1, 2, 3], [1, 2, NaN])).toBeNaN();
    expect(spearmanCorrelation([5, 5, 5], [1, 2, NaN])).toBeNaN();
  });

  it('should return NaN when a value is missing', () => {
    // eslint-disable-next-line no-sparse-arrays
    const sparse = [5, , 5] as number[];
    expect(spearmanCorrelation(sparse, [1, 2, 3])).toBeNaN();
    expect(spearmanCorrelation([5, 5, 5], sparse)).toBeNaN();
    const missing = [5, null, undefined] as unknown as number[];
    expect(spearmanCorrelation(missing, [1, 2, 3])).toBeNaN();
  });

  it('should not mutate the datasets', () => {
    const data = [3, 1, 2];
    spearmanCorrelation(data, data);
    expect(data).toEqual([3, 1, 2]);
  });

  it('should reject invalid datasets', () => {
    expect(() => spearmanCorrelation([], [])).toThrow(
      'Datasets cannot be empty',
    );
    expect(() => spearmanCorrelation([1], [1, 2])).toThrow(
      'The datasets must have the same length',
    );
  });
});
