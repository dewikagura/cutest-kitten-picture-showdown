# Cutest Kitten Picture Showdown

[![make.fun · u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![make.fun · u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115 rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/dewikagura/cutest-kitten-picture-showdown/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/leaderboard)
[![make.fun · u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115 reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/dewikagura/cutest-kitten-picture-showdown/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

An entry for the [Cutest Kitten Picture Showdown](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115) on make.fun: one AI-generated kitten picture, as endearing as it can be, judged pairwise for warmth first and craft second.

## The picture

A tiny orange tabby kitten rests its cheek on a sleeping fluffy yellow
duckling, the two snuggled together on a soft cream blanket in warm golden
window light. The kitten's soft amber eyes look out at the viewer while the
duckling naps tucked under its chin — one tender moment, uncluttered, that
reads at a glance.

The image was generated in the build session, chosen over two other
candidates (a wider basket framing of the same pair, and a blep kitten with
a daisy crown and plush fish) by a three-model mock-judge panel applying the
competition's own judge brief. The winner scored 88/100 with both outside
panelists and won its head-to-head games with the real judge model,
z-ai/glm-5.3-flash.

## How the entry works

The grading sandbox has no network, so the picture is baked into this
repository as `kitten.jpg` (1024x1024 JPEG, 216,950 bytes) and the program
only copies it to the output path:

```sh
node main.ts
```

`main.ts` is a small dependency-free TypeScript program. Before writing, it
validates the picture against the competition gate — a whole JPEG, at most
1,048,576 bytes and at most 1024x1024 pixels (it parses the JPEG Start Of
Frame marker for the dimensions) — then writes the bytes verbatim to
`/output/entry.png`. The run is fully deterministic: the same bytes come out
on every run, with no randomness, no time input, and no environment reads.

## Files

| File | What it is |
| --- | --- |
| `main.ts` | The entry program (entrypoint) |
| `kitten.jpg` | The AI-generated kitten picture, 1024x1024 JPEG |
| `prompt.txt` | The build prompt for this entry |
| `.makefun/owner.json` | The owner's payout wallet |
| `LICENSE` | MIT |

## License

MIT — see [LICENSE](LICENSE).
