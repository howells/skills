# Film production and delivery

## Decide what moves and why

Watch the rough cut at speed before refining a single frame. For each shot, name what we should learn, feel or notice. If the point is the scale of a space, show its relationships before dwelling on an accessory. If it is the thickness of a translucent object, check the angle where it turns edge-on. A beautiful still can disappear during a pan.

- **Show the change.** Establish the original state, direct attention to the part that will change, let it happen, then hold the result long enough to recognise it. If a finish swap reads as a glitch, try a fixed view and light with a travelling reveal or a matched cut. A caption helps only if the format allows it and the difference is visible. Play it once without commentary. Can a new viewer point to what changed?
- **Check the whole path.** Compare the start, middle, closest approach, turn and end, then scrub between them. Look for clipped objects, sudden reveals, a focus jump, a reflected crew light or a background edge crossing the subject. A near plane passing through glass can read as a flash. Decide how to cross or cut before polishing the move.
- **Look at speed on screen.** Equal keyframe intervals can produce a rush past the near object and a crawl in the distance. Inspect the motion curve and the actual distance travelled per frame. Ease a stop that should settle. Carry velocity through a continuous move. Look for accidental reversals and a duplicated endpoint on loops.
- **Keep physical causes local.** Watch where an object starts to bend, what supports it and how motion dies away. A touch at one corner shouldn't instantly move an entire heavy cloth. If a figure serves only as a scale cue, test whether its movement helps. Respect intentional stillness, stepped animation and cuts.
- **Separate motion errors from rendering errors.** Examine adjacent source frames at the first bad moment. Check visibility keys, clipping, geometry and simulation caches for a pop. Check fast repeated detail for aliasing. For migrating patches in shade, follow the [animation stability check](render-performance.md#animation-stability).

## Before the full render

Render and time one representative frame. Settle the look before applying it across a set. Then compare a still from every shot with the matching photograph, drawing or approved frame. If an independent reviewer is available and authorised, ask what looks wrong before explaining the edits. [Track defects by view](art-direction.md#decide-whether-to-keep-the-change). Resolve serious mismatches, repeat the affected stills and [test the hardest move](render-performance.md#animation-stability) before committing the sequence.

When identity matters, render the actual model through the move. Keep video generated from a rough proxy for concept work. Check furniture, hardware and finishes across cuts.

## Assemble and time

- Identify the current assembly, route and clock. Merge changes into that version. Review each asset under the film's lighting, visibility and moving camera. Keep its source, licence and identity. A concept or proxy needs separate approval to become a production asset.
- Give each event a time, target and resulting state in one timeline. Keep picture and sound tied to the same events. Separate elapsed time from remapped action when cloth, dust, reels or audio should continue through a hold.
- Evaluate from known base values. Set the frame before reading driven transforms. Bake or pre-roll history-dependent simulations as required. Check that a direct seek and a chunk restart match continuous playback. Check curve extrapolation and actual loop joins.

## Camera and light continuity

- View through the delivery camera. For a guided move, give the viewer time to notice the destination. A walk needs forward translation. Match bob and footfalls to speed and inspect the eye line.
- Check a shifting silhouette against focal length, clipping, focus, target interpolation and parent transforms before rebuilding anything.
- Verify light contribution with a matched render with and without the light. Inspect the colour, strength, animation, shader and light linking of a copied fixture. In Blender 5.2 toggling `Light.use_nodes` does not reset the emission graph. A visible emitter and its separate light can get out of sync. Check shadows and reflections independently of camera visibility.

## Sound and delivery

- Respect the approved takes and permitted processing. Keep ambience continuous across connected shots where appropriate. Recheck steps and other synchronised events after retiming. Listen with picture for timing, continuity and balance.
- For a resumable render, record the scene, assets, caches, camera, frame range and rate, timing, effective settings, Blender build and audio version. Check the running job and logs before restarting. Write frames to temporary files on the destination filesystem, validate and rename atomically. Match hashes of the inputs and verified outputs before reusing frames.
- Follow the delivery specification for frame rate, colour, codec, audio and alpha. H.264 in MP4 with yuv420p, fast-start and AAC is a common opaque web copy. Preserve the requested master separately. Label proxies, upscales and repeated frames.
- Verify frame count, duration, dimensions, channels and decode. Watch the finished encode through at delivery speed on the target device where possible, with sound if present. Check cuts and loop seams. At every restart, play through the join and step across it for a flash, jump or repeated frame. If in doubt, render the same passage continuously and compare matching frames. Say which playback checks were unavailable.
