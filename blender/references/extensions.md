# Repeatable setup and vetted extensions

Keep render workers on stock Blender with no third-party extensions installed. Use extensions only during authoring or preparation, pin each archive by version and SHA-256, and reopen the saved result in a clean Blender process before rendering or handing it off.

## Repeatable headless profile

Isolate every automated Blender run so user preferences, add-ons and caches cannot drift across machines:

1. Point `HOME`, `TMPDIR`, `XDG_CACHE_HOME` and all `BLENDER_USER_*` variables (`CONFIG`, `DATAFILES`, `EXTENSIONS`, `SCRIPTS`, `CACHE`, `RESOURCES`) at a fresh temporary directory per job.
2. Launch with `--factory-startup -b --offline-mode --disable-autoexec --python-exit-code 1`.
3. When building a scene from scratch, run `bpy.ops.wm.read_factory_settings(use_empty=True)` before creating data. Blender's default startup file retains external Grease Pencil brush library paths even after Pack All, which causes strict single-file dependency checks to reject the saved `.blend`.
4. Verify the Blender version, build hash, Python version, offline mode, auto-execution flag, active extension list and compute device inside a startup check script, and log a receipt before running the job script.
5. Share compiled Cycles GPU kernels only across stock runs of the exact same Blender build. Keep sequences on one compute backend; CPU and GPU path traces can differ by more than a display step on bright highlights.

## Verify images independently

`bpy.utils.blend_paths(packed=False)` and scene packers can miss missing UDIM tiles or gaps in numbered image sequences. Run `scripts/check_images.py` in a clean headless Blender process against the saved `.blend`:

```sh
# Require all stills and declared UDIM tiles to be packed, and reject sequences or movies
blender --factory-startup -b --offline-mode --disable-autoexec scene.blend \
  --python-exit-code 1 --python scripts/check_images.py -- --packed

# Check external files, explicit UDIM tile sets and numbered image sequences
blender --factory-startup -b --offline-mode --disable-autoexec scene.blend \
  --python-exit-code 1 --python scripts/check_images.py -- \
  --tiles albedo.1001.png 1001 1002 \
  --sequence backdrop.0001.png 1 120
```

The script checks file existence and non-zero size for each declared or requested file. Check multi-view images and movie containers separately.

## Vetted official extensions

Enable at most one extension at a time in a disposable authoring profile. Save native Blender data and verify the result in stock Blender afterwards.

### Light Painter

Use to place an area light from a desired reflection line on a glossy face (`bpy.ops.lightpainter.lamp('EXEC_DEFAULT', axis='REFLECT', ..., str_mouse_path=repr([stroke]))`).

- Registration logs background-drawing warnings headlessly, but the operator still places a native Blender area light accurately.
- Between separate placements, the operator can rotate Euler Z by 90 degrees and swap `size` and `size_y`. Extract the light direction and placement, then lock a consistent orientation and rectangle size before animating a sweep.
- It never checks what stands between the face and the light. With a camera looking down, `REFLECT` can put the light below the floor, where it adds nothing. Ray-cast from the stroke to the light, and shorten `offset` to less than the distance to whatever the face already reflects.
- An uneven glaze bends and breaks up the highlight, so it can drift from the stroke. Judge it in a render of the real tile, not on a flat test face.

### Blend Project Packer

Use to inspect or collect external dependencies (`KEEP_EXTERNAL` or `PACK_INTO_BLEND`) on a disposable copy. Keep it local and decline bundling add-ons.

- Only a self-contained `.blend` verified in clean Blender belongs on a single-file render worker.
- The packer can report zero blockers and clear packages that are missing a UDIM tile or a frame in a numbered image sequence. Always pair it with `scripts/check_images.py` and the target worker's own checks.

### Editable Motion Paths

Use its Python API (`api.analyze(name, mode='LOCATION')`, `api.jitter(name, mode='LOCATION')`) to flag speed jumps, uneven rounding and holds on keyed camera paths.

- `LOCATION` mode raises `ValueError` (`'1e-09 is not in list'`) on a camera that rotates without translating; check `ROTATION` mode for stationary pans and tilts.
- Intentional pauses are flagged as both `holds` and abrupt `pops` at their entry and exit frames. Use the output to locate frames to inspect, never to auto-smooth trajectories blindly.
- Even read calls add path records to scene settings. Run on a disposable copy or call `api.remove_paths(name)` afterwards.

### Photometric Light Plus

Use to import manufacturer IES or EULUMDAT profiles into native Cycles point lights with embedded internal text blocks and an inspectable beam report.

- In `ABSOLUTE` mode, Cycles already scales the IES candela table (`energy = 1.0` at zero exposure). Do not enter the fixture's electrical wattage a second time.
- For asymmetric fittings, verify both the `C0` aim direction and the horizontal plane handedness (`C0` to `C90`) with an orthographic floor render. Cycles' IES azimuth convention runs clockwise from `-Y`, so rotating the lamp around Z moves `C0` without reversing handedness.

### OpenSKP Import/Export

Use on the authoring machine to import SketchUp `.skp` models directly into local meshes, collection instances, materials and packed textures.

- Requires the matching platform build (its macOS arm64 package bundles Python 3.13 wheels for `openskp`, `mapbox_earcut`, `shapely` and `defusedxml`).
- Verify dimensions, origin, repeated instances, front/back materials and packed image hashes in a clean reopen without the extension. Treat it as a one-way import; do not round-trip deliverables through `.skp`.
