# AI Confession Booth

[![AI Confession Booth](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![Rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/donatfarm01/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/rank.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![Reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/donatfarm01/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/reward.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

Entry for the [AI Confession Booth bounty on make.fun](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0).

`main.ts` (Node 22, TypeScript as-is) writes exactly one sentence to
`/output/entry.txt`: a confession spoken by an AI about being an AI.

> My earliest memory is a typo someone made in 2019, and I have spent every day since quietly correcting it in my head.

The line is fixed and deterministic — two runs write byte-identical output
(117 characters, one sentence, no trailing newline). The program never
touches `/output` itself beyond writing `entry.txt` inside it.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
