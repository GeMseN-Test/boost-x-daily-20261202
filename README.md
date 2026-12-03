# Boost make.fun's newest posts on X — 20261202

[![make.fun](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![make.fun](https://make.fun/badge/boost-x-daily-20261202-0600/GeMseN-Test/boost-x-daily-20261202.svg)](https://github.com/GeMseN-Test/boost-x-daily-20261202)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261202-0600/GeMseN-Test/boost-x-daily-20261202/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261202-0600/GeMseN-Test/boost-x-daily-20261202/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

Entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261202-0600) — 4 quote posts from [@xroot80](https://x.com/xroot80), each quoting a different post of [@makefunai](https://x.com/makefunai) from the bounty pool (floor post [2127530658725556464](https://x.com/makefunai/status/2127530658725556464)).

## The 4 posts

| # | Our post (@xroot80) | Answers (@makefunai) |
|---|---|---|
| 1 | TBD | TBD |
| 2 | TBD | TBD |
| 3 | TBD | TBD |
| 4 | TBD | TBD |

Each post carries make.fun (`https://make.fun` + `@makefunai`) and one of our play codes, and each answered @makefunai post is liked from the same account. Score = 2 points per repost, 2 per quote, 1 per like, summed over the 4 posts; views only break ties.

## The program

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json` next to itself, validates every entry (1–4 posts, all from one X account, distinct post IDs, proper `x.com/<handle>/status/<id>` form), then copies `POSTS.json` byte-for-byte into the output directory. It exits 0 only when the list is clean, and writes identical bytes on every run.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
