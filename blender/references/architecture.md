# Photograph a building

Start with the pictures already made. Make a contact sheet in route order, with the camera or frame under each picture. Keep the full gate visible, including the edges. Mark the view that sells the idea, the one that explains the plan and the one most likely to expose a fault. Sometimes they are three different pictures.

## Choose what earns a frame

- Write one caption per view. Two identical captions usually mean one picture can go. Keep the reverse if it explains how two places join. Keep a plain elevation or aerial for reference even if unfinished neighbours rule it out as the opening picture.
- Try a sequence of approach, room, use and detail. Let one recognisable thing change size between views. A coloured cushion in a wide room can lead to a close view of the seam. Watch the whole sheet for the same vase, open book, chair angle or tree silhouette turning up everywhere.
- For depth, try a near edge in shade, a subject in light and a small view beyond. Check whether the far opening contains a destination or just a white hole. Move sideways to separate a chair from a column. Show the top of the table if what lies on it matters. An upright lamp or branch gives a tabletop height. Check its shadow and what it hides.
- At dusk, give the eye a nearby pool of light, something legible across the middle distance and a far edge against the sky. Try changing the crop before lifting the entire night.
- Use a plan or cheap projection of the actual camera frustum to reject positions inside furniture and views blocked by partitions. Check the route between poses too. A clear lens can still leave a person's shoulders inside a wall.

## Decide where the light is allowed to come from

For a design check, start with the oriented site, openings, sky and specified fittings. Lock the light across stills and expose each camera for its subject. Record white balance and any special treatment of the exterior through glass. A dark core may need a real fitting. Changing its exposure cannot show that a proposed fitting works.

For a staged photograph, sketch the path from opening to subject. Try a broad return from the window side, then a narrower source broken up with a flag between source and subject. Change the scale and distance of the cutout until its shadow reveals a fold or edge without becoming the main pattern. Compare with the unflagged picture. Reject shadows that could not enter through the opening. Keep extra lights, visibility tricks, open doors and moved objects in a shot copy. Disclose them on any image used to judge daylight or layout.

For a continuous walk, mark the bright and dark thresholds on the route. Ease exposure through them with flat tangents at the joins. Check both ends and the middle by seeking directly in the reopened file. Scrub backwards for lamps or reflections that switch suddenly. Use the [lamp and white checks](art-direction.md) again on the brightest and darkest views.

A task lamp can light the paper while its opaque hood looks dead. Before turning up the source, lower the eye until a sliver of lining appears and use lens shift to restore the composition. A fabric shade and an opal globe need different checks. Look for weave on the first and a rounded gradient with a distinct rim on the second.

When a wall has lost all texture after denoising, compare the noisy and clean passes. If mixing back a small share, limit the noisy values around the clean ones first. A bright outlier survives even a small mix. Keep the threshold for bloom tied to the print exposure. Check a lamp edge, a plain wall and a moving shadow before accepting the result.

## Give glass a specific job

| Symptom | First check | What to keep |
| --- | --- | --- |
| A dark ring appears at an angle | Check both faces, normals and the inside/outside ratio on the return crossing. Count the panes along the ray and check bounce limits. | A plausible change from looking through to seeing a reflection as you turn. |
| The window reads as a hole | Look for something across the street to reflect. For a close exterior view, try a slight long bow in reflected lines before adding fine surface marks. | Straight frames, a legible pane and a clear room behind it. Check the reverse. |
| The garden has gone milky | Inspect the reflected room and the transmitted view separately. Compare a near-normal and a grazing angle. | Keep the physical reference intact. Record any camera-only reduction of reflection separately. |
| The mirror adds nothing | Trace the reflected camera view. Try a sideways step or open a real door in the study. | A second view into the same building, with the same furniture, sky and moving water. |

For a numerical glass check, use the actual assembly in a black world with a uniform source on each side. Light one side at a time. Use black and white controls, an interior crop clear of edges and linear undenoised values. Keep the production ray limits. Compare transmission and reflection separately at the documented angle. This checks the renderer against a reference. It cannot establish the performance of an unknown glazing assembly.

For a camera passing through glass, inspect approach, closest focus and arrival. Let the eye find the pane, then the room. Test the transition in motion before adding any step in visibility. A screen-space ripple bends the frame and view along with the pane.

## Inspect what touches what

- Use bounds to find candidates. On evaluated meshes, inspect the actual foot against the surface directly below it. A raised rim, inset top, curved saucer or rolled rug edge defeats a single height. Check each foot, then recheck after a change of rug thickness. Check hangers against the crown of the rail and stems against soil.
- A white speck that travels with a fold may be the lower cloth breaking through. For a spread resting on a duvet, cast down onto the top face. Nearest-surface wrapping can select the underside. Sample signed gaps across the finished fold after modifiers. Inspect the hanging sides separately. Keep the bed frame and mattress when changing only the dressing.
- Check the swept space of a door, drawn chair or gathered curtain. Compare a moving curtain's developed width at several heights. A pleasing silhouette can hide fabric stretching through a desk.
- Check each cut of timber against the available sheet, including the back, returns and grain. For tile, decide whether the image contains glaze alone or a full module with joints. On a bend, measure the piece and the opening joint separately. Compare a few visible joint intervals in the final picture.
- Inspect image data blocks shared by multiple shaders. Changing a reused colour image to Non-Color for relief can change the whole room. Separate incompatible roles and verify both after loading. See [Materials](materials.md).

## Spend the next render only where it answers a question

1. **Edit first.** Compare existing cameras, crops, neighbours in time and any saved linear plates. Reproduce the approved print before changing its development. A crop cannot recover a hidden face or change perspective.
2. **Diagnose together.** If two unrelated finishes boil at once, inspect actual sample counts, adaptive stopping, denoising and encoding. Compare a quiet patch against its immediate neighbours, allowing for camera movement. A sample cap alone says little. If only one repeated motif jumps, inspect mapping first.
3. **Test the cheapest discriminating view when rendering is in scope.** Use a native-density crop for a seam, a full frame for light balance and a few adjacent frames for shimmer. Keep one reverse angle as a control. Compare like for like and stop when the question is answered.
4. **Keep the picture and its evidence together.** Match scene revision, camera, frame, light state, grade, object IDs and labels. Reject masks from another build even when the image sizes match. Check the final crop and encoded frame. A finish can be assigned correctly and occupy no visible pixels.
