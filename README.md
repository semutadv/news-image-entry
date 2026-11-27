# The World Today — 27 November 2026 in one image

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/semutadv/news-image-entry/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/semutadv/news-image-entry/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

An entry for the make.fun contest **news-image-20261127** — "Sum up 27 November's
world news in one image."

The entry is a single 1024×1024 PNG: a broadsheet front page, *The World Today*,
dated Friday, 27 November 2026. The lead story is the drone strike in Kuwait that
killed two Italian defence technicians, with tankers hit in the Strait of Hormuz
and Brent crude at $96.57. Around it, the day's other big stories: Trump pressing
Putin to pull back across Europe, the EU summit breaking up early over the
€45 billion Ukraine loan, Congo's Ebola outbreak passing 12,000 cases, the global
tariff fight, UK net migration at a 30-year low, and an "In Brief" column
(North Korea halting military aid to Russia, De Cos picked for the ECB, Gaza).

## How it works

- `main.ts` (Node 22, standard library only) copies `entry.png` to
  `/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR` when set). It clears stale
  contents of the output directory without ever removing the directory itself,
  then verifies the copy is byte-identical.
- `entry.png` is the artwork itself.
- `artwork.html` is the hand-built HTML/SVG source the PNG was rendered from —
  every visual is drawn in markup, no external assets.

## License

See `LICENSE`.
