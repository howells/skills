# Render performance

For checking animation stability, estimating a long film, investigating a slow render or deciding on persistent scene data.

## Attribute the time before changing quality

Keep wall time separate from active work, and break the job down far enough to find the dominant cost: process start and scene load, asset hashing, depsgraph update, BVH preparation, path tracing and denoising, image write, movie encode and decode check, and idle or sleep gaps (confirm against system evidence).

A timer around `film.at()` plus `render.render(write_still=True)` includes update, preparation, denoise and write; it is not GPU path-tracing time. When a small render is unexpectedly slow, check this breakdown before lowering resolution again: loading, hashing and re-initialisation don't scale with pixels.

## Controlled tests

- Paired comparisons hold camera, scene state, seed, colour transform and quality fixed and change one factor. Resolution tests hold samples and caching; cache tests hold resolution and samples. Separate first frame from warm frames.
- Compare images at aligned dimensions with an absolute metric, and look at them; small aggregate differences at sharp edges show in motion.

## Animation stability

Before estimating or starting the full render, test about two seconds of the hardest shot at final resolution. Render every frame and play the sequence at the final frame rate. Check shaded plaster, fabric, glass, dark reflections and foliage with alpha masks. **Boiling** is a pattern of blotches that shifts independently of the material. A clean still or a preview that skips frames can hide it.

1. **Check the source frames.** If only the encoded movie flickers, check compression and frame timing. For a flashing seam, check for overlapping geometry before spending more samples.
2. **Test Cycles sampling first.** Compare the same passage at different sample counts (e.g. 32, 64, 128). If adaptive sampling stops early in shadows, raising Max Samples alone won't help. Try a lower Noise Threshold or higher Min Samples, one change at a time. Use the fastest settings that keep detail stable.
3. **Try temporal denoising only if boiling persists.** OpenImageDenoise in Cycles cleans each frame independently. A motion-aware temporal denoiser follows detail across neighbouring frames. Reset its history at cuts. Compare playback with and without the filter. Reject ghost trails, smeared highlights or loss of fabric weave or wood grain.

## Device, cache and chunks

- Verify the device actually used in Cycles preferences and render logs; a requested label is not evidence. On Metal, GPU selection, ray-tracing mode and denoise device are separate settings. Don't accept a silent CPU fallback when the estimate assumes GPU.
- Persistent scene data is a measured choice. One past crash justifies a bounded test, not a permanent ban; fast warm frames don't prove stability across the whole film.
- Classify a native crash by stack and phase first. Cycles persistent data and Metal shader binary archives are separate caches: one measured crash sat in archive-save URL construction (`intern/cycles/device/metal/kernel.mm`, which also reads `CYCLES_METAL_DISABLE_BINARY_ARCHIVES`), outside geometry/BVH. Test the specific cache; don't disable both or rerender everything at lower quality by reflex.
- One GPU owner per machine; overlapping GPU jobs invalidate timings and slow both.
- Chunks big enough to amortise load and validation, small enough to bound restarts. Never load Blender per frame.
- `caffeinate` prevents idle sleep only; it doesn't survive lid close. Check timestamp gaps.
- Hash every input needed for frame reuse, but measure it: re-hashing gigabytes per short chunk can dominate a preview. Amortise validation over a frozen batch; never skip it to improve the reported rate.

## Visibility and quality

- Culling must respect camera, reflection, shadow, transmission and volume dependencies. Render before and after.
- Black dense foliage is usually exhausted transparent-ray depth; raising every bounce limit isn't the fix. Trace the path, keep an explicit transparency budget, test the hardest view through glass.
- Don't switch engine, add global fill, raise all bounces, drop resolution or denoise harder because a job feels slow. Make the change that addresses the measured cost.
- Preview-only enlargements (snow, dust) are explicit factors; the same particle needs different enlargement per resolution. Final factor is one.

## Estimates

Count rendered frames separately from encoded ones (sampled stride plus any native-rate intervals). Weight measured per-scene costs by the film's scene mix, add chunk init, hashing, encode and verification, and report a range with the sample behind it. Don't extrapolate warm-cache rates for a runner that reloads, or cold rates for one that doesn't. Size disk from measured PNGs plus movie, lossless audio and replacements.
