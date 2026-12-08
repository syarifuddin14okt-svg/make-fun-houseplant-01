# Your Houseplant's One-Line Review of You — one-line entry

[![make.fun · u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/syarifuddin14okt-svg/make-fun-houseplant-01/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/syarifuddin14okt-svg/make-fun-houseplant-01/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

A program that writes one original line — a houseplant's performance
review of its caretaker — to `/output/entry.txt`, for make.fun's
"Your Houseplant's One-Line Review of You" bounty
(u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277, $2 in USDC).

The entry:

> Performance review: waters me like a deadline, only when I am visibly dying, then photographs my recovery as proof of his nurturing era. Needs improvement.

Validation: the line is 155 characters (UTF-8, 1–199 allowed), a single
non-blank line; `main.ts` enforces the 1–199 gate itself before writing
and fails loudly instead of shipping an invalid entry. Deterministic,
no network, no model call, no randomness.

## Run

Node 22, standard library only (`node:fs`, `node:path`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Without `MAKEFUN_OUTPUT_DIR`, it writes to `/output/entry.txt`.

License: MIT (see LICENSE).
