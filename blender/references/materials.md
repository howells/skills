# Materials that hold up in close-up

Choose the part the viewer must recognise. Keep the shot and a known comparison patch. Render one small region at final pixel density. Move a broad light or rotate the object for a second view. Observe what stays painted in place, what crosses the face as a reflection and what changes the silhouette.

## Establish what is real

- Compare the **actual item** with a clear face view, side or section and an example in use where available. Confirm variant, dimensions, thickness, repeat, construction and finish. An installation photograph may show a joint between products. Check before cutting that joint into every piece.
- Match physical size first. If a 600 mm span contains three repeats, each occupies 200 mm in the model. Check the UVs after scaling, rotating, mirroring or folding. A single finite sample has boundaries. Don't tile it, mirror distinctive marks or invent its reverse to fill a larger frame. Reframe or report the missing evidence.
- For a creative interpretation, say which details are invented. For an exact reproduction, keep measured data separate from estimates. Lighting can flatter the product without changing its identity.
- Choose relief by its size in the shot. Model the outline, panels and broad folds. Build an open joint in geometry. Use displacement where relief must cast a shadow, bump for shallow pores and restrained shading for distant weave. Reassess at the closest approach.

## Follow the symptom

**Looks printed.** Move the light. If highlights and shadows stay stuck to the pattern, inspect the base colour for baked lighting. Use a clean colour source. Compare a neutral override to the textured version. If the source photograph catches light across a groove but the model stays flat, inspect the section and model the recess or use displacement with enough geometry. Use bump or normals for fine relief that needn't change an outline.

**Looks embossed when it should be smooth.** Disconnect relief temporarily. Dark flecks in polished aggregate or ink on paper are poor height measurements. Check for a reversed normal axis or the same ridges applied through both bump and normals. Compare at a low light angle and keep the smooth face smooth.

**Looks like plastic.** Watch the reflected light travel. Its shape depends on the light's size and the environment as well as roughness. Test a broader source or a dark flag, then adjust roughness against a known finish under the same light. Preserve the distinction between a conductor, a coated substrate and a plain dielectric. Keep roughness variation tied to the way the object was made or handled.

**Looks like a decal on a block.** Compare an oblique view with the side photograph. A cut through solid stone, a thin veneer over a core, a glazed tile with an unglazed edge and a textile with a backing need different side faces. Continue only the material that actually runs through. Inspect bevel width, chips, seams and pile at the scale they'll be seen. Don't distress a pristine object by default.

**Looks too regular.** Look for cloned knots, identical folds and evenly spaced scuffs. On a timber floor, vary the grain sample board by board while keeping its scale and direction. Keep a designed repeat in register. In cloth, use a few folds explained by support and stiffness. Check whether light passes through the gaps in an open weave.

**Glass disappears or reads as a mirror.** Check the cross-section, normals, overlapping shells and what the camera can see through the object. Put a recognisable light and dark shape in reflection. Trace one sightline through the layers and inspect transmission, roughness, absorption distance and bounce limits before tinting the glass.

## Check the Blender inputs

1. Identify the source colour space and the project's working space. A typical colour photograph uses sRGB. Load scalar masks, height, roughness, metallic and normal data as `Non-Color` when supplied as data. Check packed channels and whether a source encodes gloss rather than roughness.
2. Use a [Normal Map node](https://docs.blender.org/manual/en/5.2/render/shader_nodes/vector/normal_map.html) with the same UVs as the tangent-space texture. Box projection places the image but leaves the node's tangent direction tied to the UVs. A ridge can catch light sideways. Check a known ridge on adjoining faces. Use matching UVs, reorient each projection's normals into a common space before blending, or feed a height map to Bump.
3. Check the green channel convention. Convert a DirectX-style Y-down map once when an OpenGL-style Y-up map is expected. Verify with a known raised feature. Check scene units, scale and midlevel for real displacement.
4. Compare under neutral light and in the final shot. Inspect view transform, look, exposure, gamma, white balance, output profile and any grade. A display hex value cannot be compared directly to a scene-linear socket. If whites and several unrelated samples shift together, check the shared colour pipeline before repainting individual materials.
5. Check the final crop at viewing size and full resolution. If several products show the same defect, fix the shared cause where authorised. Retest a contrasting case, such as a real groove alongside a printed stripe.
