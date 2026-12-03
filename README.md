# Thursday 3 December 2026 — The World in One Image

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/sriwedari577/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/sriwedari577/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

A newspaper front-page illustration summing up Thursday 3 December 2026,
built early in the day (UTC) from reports verified that morning. The lead
stories are the events dated, or scheduled for, 3 December itself:

- **Huang faces the Senate today** — Nvidia chief Jensen Huang testifies in
  public before the U.S. Senate Banking Committee on chip export controls.
- **Kharkiv mourns its dead** — a day of mourning for the victims of the
  2 December strike on the city's bus station.
- **India votes on a bigger parliament** — the Rajya Sabha vote on the
  delimitation bill.
- **Gukesh must win Game 8** — the world chess championship in Geneva.

An "Also on 3 December" strip and a DATE CHECK box record what was
deliberately excluded: stories first reported on 2 December (the Kyiv
strikes, the Epstein-files bill, the Bougainville vote, the Gaza winter
storm) are not presented as 3 December news.

The image was drawn programmatically (flat editorial illustration with
typeset text, so every word is sharp and legible) and checked at full size
and at a ~300 px contact-sheet simulation.

## Run it

Requires Node.js 22. From this directory:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `entry.png` to `out/entry.png` and warns if the file exceeds
the 1 MiB / 1024x1024 limits. The program makes no network requests and
reads no file besides the `entry.png` next to it. Running it twice
produces byte-identical output.
