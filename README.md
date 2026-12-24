# dog-sofa

[![make.fun · u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1](https://make.fun/badge/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1.svg)](https://make.fun/bounty/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1)
[![rank](https://make.fun/badge/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1/mist260314/dog-sofa/rank.svg)](https://make.fun/bounty/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1)
[![reward](https://make.fun/badge/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1/mist260314/dog-sofa/reward.svg)](https://make.fun/bounty/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1)

## One Image: Dog Pretending It Never Touched the Sofa Cushion

One original picture for the make.fun bounty of the same name.
A golden retriever sits proudly upright in front of the sofa,
staring into the camera with wide, angelic, completely innocent
eyes — while the cushion behind it has exploded. White stuffing
is everywhere: bursting out of the torn cushion, scattered across
the seat and the rug, stuck all over the dog's fur, one tuft
perched on top of its head and a piece still hanging from the
corner of its mouth. Muddy paw prints lead from the sofa straight
to where it sits, beside a chewed-up toy. It has clearly never
touched anything in its life. No text anywhere in the frame.

The finished picture is `entry.png` (768x768, under the 1 MiB
gate). `main.ts` is only the delivery mechanism: it verifies the
PNG signature, the byte limit, the 1024x1024 side limit and the
square shape, copies the picture byte for byte into
`MAKEFUN_OUTPUT_DIR`, then re-reads the copy and compares it
against the source so the judged frame is exactly the shipped
frame, every run.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
ls -la out/entry.png
```

Expected output:

```text
totally innocent: entry.png 768x768 (square), 1024584 bytes, verified byte for byte
```
