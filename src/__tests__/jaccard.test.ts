import { jaccardSimilarity } from '../jaccard';

describe('jaccardSimilarity', () => {
  it.each`
    arrayA             | arrayB             | result
    ${['a', 'b', 'c']} | ${['b', 'c', 'd']} | ${2 / 4}
    ${['a', 'b']}      | ${['b', 'a']}      | ${1}
    ${['a', 'a', 'b']} | ${['a', 'b', 'b']} | ${1}
    ${[1, 2]}          | ${['1', '2']}      | ${0}
    ${[NaN, 1]}        | ${[NaN]}           | ${1 / 2}
    ${['a']}           | ${[]}              | ${0}
    ${[]}              | ${[]}              | ${0}
  `('should be $result for $arrayA and $arrayB', (row) => {
    expect(jaccardSimilarity(row.arrayA, row.arrayB)).toBe(row.result);
    expect(jaccardSimilarity(row.arrayB, row.arrayA)).toBe(row.result);
  });

  it('should reject missing arrays', () => {
    expect(() => jaccardSimilarity(null as unknown as string[], [])).toThrow(
      'Arrays cannot be null or undefined',
    );
  });
});
