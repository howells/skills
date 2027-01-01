---
name: blender
description: "Create, inspect and improve Blender scenes, stills and animations. Use for modelling, materials, lighting, cameras, rendering and troubleshooting .blend files with Python, the CLI or MCP."
---

# Blender

For visual work, establish what should catch the eye, what must stay accurate and which features already work. Save matching views of the starting point before editing. Include a second angle or shot that might suffer from the change.

## Choose the relevant guide

Read only the guides that apply, each separately.

- For a new shot, matching a photograph, visual critique, “make it feel less CG”, or any interior or evening frame with lit lamps, read [Direct the image](references/art-direction.md). Before showing such a frame, pass its lit-lamp and cosy-or-gloomy checks.
- For architectural stills and walkthroughs, use [Photograph a building](references/architecture.md) to edit the set, diagnose glass and contact, and choose what needs rendering.
- For look development, textures, product identity or a finish that looks wrong, read [Materials](references/materials.md).
- For a mismatch between viewport and render, bounds, instances, clearance, site lighting or asset export, read [Scene checks](references/scene-checks.md).
- For a single animation or a film, check [animation stability](references/render-performance.md#animation-stability) before final rendering.
- For camera moves, shot review, multiple scenes, cues, sound or delivery, use [Film production](references/film-production.md).
- For estimates, slow or stalled renders, multiple machines and cache decisions, use [Render performance](references/render-performance.md).
- For recolouring, comparing passes or sending linear images to a browser, use [Recolouring](references/recolouring.md).
- For isolated headless profiles, independent image checks and vetted authoring extensions, read [Repeatable setup and extensions](references/extensions.md).

## Start with the right scene

Find the authoritative scene, requested output, Blender version, engine, camera, frame and view layer. Check project instructions for where to run Blender. For a simple inspection, answer from the scene without changing it or rendering unnecessarily. Use a live connection only for inspection or requested work in the open scene. Use a separate headless process on a copy for batch work and long renders.

**Open the actual output before judging it.** A clean viewport, a successful command and the right dimensions can all coexist with a visibly wrong image. Name what you inspected, what still looks wrong and what you could not verify.

## Protect the work

- Confirm the working file and who is editing it. Leave the open file, unsaved edits, viewport and originals intact. Stop using the live connection when the user takes over. `bpy.data.is_dirty` can't tell who changed what. Never save, open, revert or reload the user's file without authorisation.
- Where the Blender Lab MCP is available, read [Live sessions](references/mcp-server.md) before use or troubleshooting. Otherwise say which saved copy you can inspect. A saved file can be behind the live scene.
- For an authorised snapshot, use a fresh absolute path with `bpy.ops.wm.save_as_mainfile(filepath=path, copy=True)`. Check `'FINISHED'`, the saved copy and the unchanged live filepath. Don't replace a working file with a later render copy.
- A second process can still write to shared files. Resolve `//` paths from the owning blend file. Check libraries, fonts, textures, sounds, caches, render paths and compositor File Output nodes. Remap or preserve the folder layout. Give each attempt its own outputs. Reopen a deliverable copy in a fresh process. Verify every required UDIM tile and image sequence frame with `scripts/check_images.py`, even when an image reports packed data or a packer clears the scene.

## Headless

For a reviewed script on a disposable copy, process arguments in order.

```sh
blender --factory-startup -b --disable-autoexec scene-copy.blend --python-exit-code 1 --python render.py -- output-dir
```

- `--factory-startup` skips the user's startup file, though new scenes still inherit external factory brush paths until `bpy.ops.wm.read_factory_settings(use_empty=True)` runs. Set the required engine, device and settings explicitly. `--disable-autoexec` can suppress scripted drivers. Check for missing behaviour before judging the result. Treat downloaded scripts as untrusted.
- Parse `sys.argv[sys.argv.index("--") + 1:]`. Use `scene.frame_set(frame)` to evaluate animation. Set `scene.render.filepath` to a fresh absolute destination and require `'FINISHED' in bpy.ops.render.render(write_still=True)`. Raise `RuntimeError` when a required check fails.
- Keep a log and track the process through completion. Check exit status and decode the **new** output. Check dimensions, expected frames and channels, then look. An old file can survive a failed job.

If another person or agent helps, pass on the approved scene, current live edits, owned paths, checks and views to open. Review changes in the assembled result.
