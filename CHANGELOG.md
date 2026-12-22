# [2.0.0](https://github.com/maxgfr/similarities/compare/v1.2.0...v2.0.0) (2026-12-22)


### Bug Fixes

* keep correlations right for any finite value and NaN for the others ([b3fb6b6](https://github.com/maxgfr/similarities/commit/b3fb6b6e0dd991d7be18a59bd9cc53ae278b4064))
* keep nested arrays whole and count the holes of sparse arrays ([bf6326d](https://github.com/maxgfr/similarities/commit/bf6326d6858167a93ecc5ee7d16301f9bcf53ff2))


### Continuous Integration

* read a ! after the commit type as a breaking change ([756c660](https://github.com/maxgfr/similarities/commit/756c660002ac9c13d934e32f909cdc0c9922b09d))


### BREAKING CHANGES

* The correlations return `NaN` when a dataset holds `NaN`, an infinite or a missing value, also next to a constant dataset, where they returned 0.
* `findSimilarities` keeps elements that are arrays whole instead of flattening them, and `getPercentOfSimilarities` counts the holes of sparse arrays.

# [1.2.0](https://github.com/maxgfr/similarities/compare/v1.1.2...v1.2.0) (2026-12-22)


### Bug Fixes

* count repeated values the same way in both arrays ([06e3342](https://github.com/maxgfr/similarities/commit/06e3342889152b225ec4e62dc146a90355f5d8b9))


### Features

* add the cosine similarity ([42f1372](https://github.com/maxgfr/similarities/commit/42f13724d1dfdb60dae51b04112a036bbf6c6d47))
* add the Jaccard similarity ([3d6bb62](https://github.com/maxgfr/similarities/commit/3d6bb6260fe43a35032af17e49cfd0f11f53b364))
* add the Spearman rank correlation ([6e15b0f](https://github.com/maxgfr/similarities/commit/6e15b0f572e65d6c1db5adf33f4d2dad0e793f82))

## [1.1.2](https://github.com/maxgfr/similarities/compare/v1.1.1...v1.1.2) (2026-12-22)


### Bug Fixes

* keep Pearson correlations accurate for large, close or tiny values ([ee12702](https://github.com/maxgfr/similarities/commit/ee1270225557d524333db50465c305b215c3efda))

# 1.0.0 (2022-12-15)


### Bug Fixes

* doc ([8fa7799](https://github.com/maxgfr/similarities/commit/8fa77990c286607c4ff825078c8ee3c3fb10c47f))


### Features

* v1 ([8671dcd](https://github.com/maxgfr/similarities/commit/8671dcd10ca3f13e527449d2804c6c298ead1643))
