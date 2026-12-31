# Direct the image

Start with the actual frame at the size and crop the viewer will see. Put the strongest relevant photograph, drawing or approved frame beside it. Compare the two before proposing a fix. A request for “less CGI” might mean the subject is tiny, the sofa looks built from boards, or the whole room seems to be lit from every direction. These call for different edits.

## Decide what leads

- Finish the sentence “The viewer should notice ___ first, then ___.” Look away and back at a small version. Where does your eye actually land? A bright window, sharp background label or prop that looks like a second product can steal the shot. Reframe, change the contrast or separate the shapes.
- Give each visual source a job. One may establish the camera and light, another the exact profile, finish or pattern. Keep the specified design when a mood image invents details. Follow the style of the brief, including deliberate simplification.
- When the direction is open, try a few distinct, inexpensive compositions before polishing. A close view of a cut edge, a whole object in use and a graphic arrangement tell different stories. Compare them at the same size. When the direction is settled, keep it and work on the named defect.

## Match a photograph

Check for renovations or different product variants before treating photographs as matching views. Set scale from a known length. Mark uncertain dimensions.

Fit a camera to each view before reshaping the model. Match the crop, horizon, vanishing lines and any lens shift. Overlay edges at different depths. If the back wall matches but a nearer chair looks too large, check camera distance and focal length together. Test the fit from another view before moving the chair or stretching the room.

## Work from the large shapes in

**Camera.** Set the aspect ratio and intended crops first. Move the camera to change perspective, relative size and overlap. At the same position, focal length changes framing. Check eye height and horizon against a known dimension. Scan all four corners and edges for slivers or touching outlines. Leave clear air around an important edge or crop decisively through the form. Losing just the tip often looks accidental. Keep the defining feature legible through the focus range. Start a little wider in focus if blur hides the weave, print or joint that matters.

**Staging.** Follow a hand to the handle. Swing the door, open the drawer and pull out the chair. Walk the route with the furniture in use. Measure the narrowest gap against the space the intended user needs. Check where weight lands and what stops a stack falling. Inspect gaps and intersections from a second angle. A door under an arch can fit the bounding box and still have the wrong profile. When a repeated detail fails, check its siblings and fix the source if they share the fault.

**Composition.** Look for the gap or alignment that makes an object feel stranded. Group by use, vary the intervals deliberately and leave room around the important silhouette. For a flat lay, try a change of height, a turned edge or a fold before adding more objects. Keep each important piece identifiable. A prop should explain size, use or place. Remove it from a trial if it confuses the subject.

**Light.** Decide what casts the main shadow and what the glossy parts reflect. In a daylight interior, try the lamps off first. Inspect a neutral material override on a copy to isolate form and light, preserving glass, cut-outs and emitters that affect the picture. Move or enlarge the source to change its reflection or soften a harsh shadow. Try a dark card to define a pale edge. A visible emitter and a separate light may need adjusting together. Verify the change by switching just that source off and on.

**Low light.** Pick what must stay dark. Lock the view transform and exposure for the comparison. With the key alone, move the source until the shadow falls on the intended plane. Change its apparent size to control the softness. Restore the other lights one at a time. Add only enough bounce to separate the forms that matter. Compare the shadow, bright reflections and a protected dark area from both views.

**Exposure.** Check the whole image and a known neutral under the same light. A uniformly dark view may need exposure. If the background is right but the subject looks muddy, check for blocked or tinted bounce. Test a local change. Keep the shadow that describes the form. If the brief requires physically faithful lighting, work with the allowed sources and disclose any cheats.

**Lit lamps.** A shade that prints as one flat white shape gives a render away faster than almost anything else. In a photograph the cloth glows brightest near the bulb, falls away towards the rims and keeps its weave and colour. Build it that way:

- Put a small emitting bulb inside the shade. Give the cloth a woven colour and mix in a Translucent BSDF, starting at 35–60%. Replace any emission on the shade itself, which is what flattens it.
- If the bulb is too weak or noisy to light the room, add area lights just outside the open rims, aimed up and down within the cone the shade would cut. Keep their strength separate from the bulb's.
- Set the room's exposure first, then the bulb. Raising exposure by one stop means halving the bulb to hold the same shade.
- Crop the lamp at native pixels in every shot that shows it. Pass it when you can see a gradient, some weave and an edge against the wall. Check the wall behind for a hot patch, then look for spill around the brightest parts: a trace of bloom is right, a halo is too much.

**Cosy or gloomy.** Judge every interior and evening frame for this, and again after dimming a lamp, because taming the shade often darkens the room.

| | Cosy | Gloomy |
| --- | --- | --- |
| Whites | Towels, linen and china still read as white | They print grey, brown or pink |
| Walls | Keep their own colour between the pools of light | Go muddy or take the floor's colour |
| Shadows | You can name what is in them | Large areas hold nothing |
| Light | Warm pools with a clear source | An even, dim brown over everything |

Put the frame beside the one it replaces and a photograph of the same mood. Compare median brightness as a prompt to look, since a night exterior can be dark and right. To fix gloom, lift the room and hold the shade: raise exposure, turn the bulb down to match, then correct white balance until a known white looks white. When shaded walls turn pink or brown beside low sun, try more sky against less, paler sun before adding hidden lights.

Try exposure and white balance on the saved scene-linear EXR before rendering again. Reproduce the existing print first to prove the view transform and look match. A new print can't fix a shade that was rendered flat, so that needs a render.

**Too smooth.** Heavy denoising airbrushes plain walls. Check that paint texture is large enough to survive at delivery size, then add samples. If you blend back some of the undenoised pass, inspect it at native pixels, because stray bright samples come back as white speckles.

**Construction.** Compare the silhouette with an object of the same construction. Measure thickness, reveals, radii and seam placement. A sharp highlight should follow a real edge. Use bevels at the object's scale where there is rounding. For soft goods, locate support, gravity, tension and compression. Form broad folds first, then seams and smaller creases near restraints. Uniform noise won't soften a rigid cushion.

**Finish.** Sweep a highlight across the face and check the cut edge. Compare light, relief and print separately with the [material tests](materials.md).

## Decide whether to keep the change

Render the same frame with one suspected cause changed. Compare the whole image at delivery size, then the affected area at native pixels. If a lamp now casts the right shadow, check the glass and reverse angle for glare. If the close-up is excellent but the object disappears in the wide view, the wide view still needs work.

For several views, keep a short list of defects. Record the view, visible fault, evidence, likely cause, edit and confirming render. Close each fault from the view that exposed it. Revert a change that costs more than it adds. Show the strongest frame and any unresolved weakness. Use a matched pair when the difference is the decision.
