# Render performance

## Animation stability

Before a full animation render, test a short continuous stretch of the hardest shot at final resolution, often about two seconds. Include soft shadows, patterned cloth, glass, dark reflections or alpha foliage where relevant. Render **every frame** and watch at delivery speed. A clean still or a preview that skips frames can hide **boiling**, blotches that shift independently of the material.

1. **Locate the first bad frame.** Compare the source frames with the encoded movie. If only the encode flickers, check timing and compression. At a flashing seam, check for overlapping faces, gaps, clipping and animated visibility before spending samples.
2. **Separate shimmer from noise.** If a fine pattern crawls as the camera moves, compare a short render with only that pattern or its bump disabled on a copy. If the shimmer follows the weave, check texture interpolation and scale. Try a slightly wider [Cycles pixel filter](https://docs.blender.org/manual/en/5.2/render/cycles/render_settings/film.html) or render larger and downsample. Compare at delivery size and reject softness that loses the design. If the silhouette moves too, check deformation and the simulation cache with a plain material.
3. **For noisy Cycles frames, test sampling.** Compare the same passage at increasing sample counts, for example 32, 64 and 128. Keep the production seed behaviour. If adaptive sampling stops in shadows, Max Samples may never be reached. Test a lower Noise Threshold or higher Min Samples one change at a time. Compare raw and denoised frames to see whether the denoiser erased real detail.
4. **Try temporal denoising only if boiling persists.** Standard Cycles OpenImageDenoise works per frame. A motion-aware filter can follow detail through neighbouring frames. Supply its required passes and reset history at cuts. Compare playback with and without the filter. Reject ghost trails, smeared highlights or loss of fabric weave or wood grain.
5. Keep the least costly settings that pass. Recheck the finished encode at speed, including transitions.

## Is the job stuck?

Check the queue and the actual process before restarting. Compare two observations of the last valid frame, current frame, sample or tile progress, log timestamps and disk writes. Use the slowest comparable frame to judge the interval. A growing sample count with no new file means the frame is still rendering. An idle device might be waiting on scene setup, a file transfer or another job. If progress has stopped, save the error, check free space and memory and confirm the original process has ended before retrying an isolated frame.

## Measure before changing quality

- Separate elapsed time from work. Account for start and load, asset checks, scene evaluation, acceleration structures, tracing, denoising, writing, encoding, verification and idle gaps. A timer around a render call includes several phases. Loading and setup can dominate a small image.
- Change one factor. Hold the camera, scene, frame, colour transform, seed and other settings fixed. Separate first frames from warm frames. Repeat on a quiet device. Open matched images at delivery size and compare aligned pixels. A small average error can hide a moving edge.
- Check the device actually used in preferences and render logs. For a Cycles GPU job, discover available devices, enable the intended backend and devices, set the scene device and confirm the selection. Denoising can use a different device. Recalculate an estimate if the actual device changes.

## Splitting work across machines

Use the project's scheduler when available. Match Blender build, engine, colour configuration, dependencies, seed policy and baked caches. Render the **same difficult frame** on each machine first. Compare at native size and in neighbouring frames for differences in light, noise and detail. Keep a shot together if machines disagree. Only split frames that can be evaluated independently. Give each worker a distinct frame range and output path, then verify completeness and ordering before encoding.

## Long runs

- Test persistent scene data on a representative sequence. Compare a later warm frame against a fresh process at that frame. Check dark patches and missing materials as well as crashes. Classify a crash by stack and phase. A device shader cache and cached scene data are different suspects.
- Measure chunk sizes that amortise loading while limiting lost work on restart. Check log gaps for idle sleep, contention and interrupted processes. Verify all inputs for frame reuse. Hash a frozen batch once if repeated validation dominates.
- Before culling, test dependencies through reflections, shadows, transmission and volumes. For black layers of cut-out foliage, check the alpha map and transparent bounce limit through the actual glazing. Be explicit about any proxy enlargement for fine particles and restore final scale.
- Count rendered frames separately from encoded frames. Exclude reused frames from render timings. For each shot report the median and number of fresh frames, plus the 95th percentile for larger samples. Weight by the shots remaining. Include cold starts, validation, encoding and playback checks. Report a range. Estimate storage from representative frames, replacements, master and audio.
