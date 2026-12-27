# Layered stills for 2.5D motion

When a shot animates a single still photograph, flat lay or generated keyframe — parallax push, staged foreground entrances or quiet typography tucked behind a subject — split the still into aligned layers once rather than masking by hand.

## Split the still

Use `motif layers` into a directory so every layer lands cleanly numbered in stack order:

```bash
motif layers hero.png --tier quality -o public/img/hero-layers/ --dry-run --format json
motif layers hero.png --tier quality -o public/img/hero-layers/ --format json
```

- `--tier quality` picks `banana3-layers` (Nano Banana 3 on fal), returning an inpainted empty background plate (`layers.png`) plus coordinate-aligned transparent RGBA foreground PNGs (`layers-2.png`, `layers-3.png` …).
- Pass `-r 2K` (or `4K`) on `banana3-layers` when the camera pushes in at 1080p or 4K so no cutout is drawn past native pixels. Pass `--prompt` to name the exact separation you want (`--prompt "background wall and floor, wooden bench, ceramic vases"`).
- Open every returned PNG and verify the background plate is clean and foreground edges sit cleanly over transparent alpha before animating. If a cutout has haloing or clipped geometry, re-split with an explicit layer prompt or cut the parallax beat.

Without Motif, use any layer-splitting model or image editor that gives an inpainted background plate and full-frame transparent cutouts, and make the same checks.

## Composite in Remotion

- Stack every layer identically at full frame (`position: "absolute"`, `inset: 0`, `width: "100%"`, `height: "100%"`, `objectFit: "cover"`) so pixel registration matches the original still on frame 0.
- Keep depth separation subtle to match the house look: drive background `1.000 → 1.010`, midground `1.000 → 1.018`, foreground `1.000 → 1.028` (or a gentle 6–14 px horizontal drift across planes) on one linear clock.
- For foreground entrances, settle on `ease-out quint` from scale `0.96 → 1` and opacity `0 → 1`; to tuck a quiet heading behind the foreground, place the text node between the background plate (`layers.png`) and the foreground layer (`layers-2.png`).
