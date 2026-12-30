# Recolouring from render passes

Keep a scene-linear float master. An eight-bit display image has already lost highlight range. Record the working space, alpha convention and view transform. Convert paint values into the working space and apply the display transform once, after compositing.

## Choose the approximation

For a diffuse paint in Cycles, let `C` be Diffuse Color and `L` the sum of Diffuse Direct and Diffuse Indirect. Keep the other contributions unchanged.

```
rest = combined - C * L
preview = mix(C, new_diffuse_colour, mask) * L + rest
```

- **One render** lets you reuse the traced lighting. The light bouncing onto neighbouring objects still carries the original colour. Diffuse Color includes shader weights. A raw base colour can be a poor substitute on mixed, textured or glossy materials.
- **Four renders** can approximate how one paint changes the rest of the image. Render black and unit red, green and blue at the same paint input. For linear RGB paint `c`, interpolate radiance using `I(0) + Σ c[k] × (I(unit[k]) − I(0))`. This fits the endpoints but misses nonlinear responses such as repeated bounces involving that paint. Multiple independent paints can also interact.
- **Rerender** representative changes, including a difficult saturated colour or a bright adjacent wall. Use a full render for final work when the approximation changes the decision.

## Capture

- Match camera, frame, resolution, pixel alignment, motion blur and lighting. Hold sample count and seed constant for differences. Disable animated seed and adaptive sampling for a controlled basis test. Start without denoising, then compare any denoised version to the traced result.
- Inspect the node sockets in the installed version. In Blender 5.x check `scene.compositing_node_group`, the group output interface and `NodeGroupOutput`. A Render Layers node can expose `Diffuse Direct` after the pass is enabled. For a File Output node, inspect `directory` and `file_output_items.new(type, name)`. Check `image_settings.media_type` before choosing a multilayer EXR. Reopen an EXR to check the format, channels and paths. Blender's Python can load images with `bpy.data.images.load`.
- Set the image output's linear colour space explicitly when the recipient needs one. For example, check `color_management = 'OVERRIDE'` and `linear_colorspace_settings.name = 'Linear Rec.709'` against the active colour configuration. A display look cannot establish the file's linear space.
- Object and material indices give discrete IDs without anti-aliasing. Check ID Mask inputs for the installed version. For coverage at edges, transparency, focus blur or motion blur, prefer Cryptomatte where supported. Inspect a high-contrast boundary and match premultiplied or straight alpha throughout.

## Verify

If the neutral image matches but edges differ, put contrasting colours on either side. Inspect coverage, premultiplication and pixel alignment. If only a reflection or colour bleed stays wrong, compare a fresh path trace before editing the mask. Light transport may be the limitation.

- Reject mismatched sizes or views. Reconstruct the original beauty from separately exported passes. Returning the original colour with a residual computed from that same beauty only checks arithmetic. Test an independently traced **changed** colour too.
- Compare absolute luminance and colour errors in matched regions. If normalising, use a documented regional scale and handle near-black separately. Avoid dividing by each shadow pixel. Set tolerances from repeated renders, file precision and the use case.
- Check that every expected region survives and inspect unclaimed and overlapping pixels. A dropped narrow trim can otherwise disappear from the score. Test with deliberately contrasting adjacent colours before trying a harmonious palette.

## Deliver to a browser

Use an EXR decoder or pack the linear data explicitly. For WebGL2, matching half-float RGBA data can be uploaded from a `Uint16Array` to `RGBA16F` with `HALF_FLOAT`. This format supports linear filtering. Set a non-mipmap minification filter if only level zero exists. Check framebuffer support separately if rendering into the texture. Confirm row order with an asymmetric feature, check all four corners and compare a bright patch after the final display transform.
