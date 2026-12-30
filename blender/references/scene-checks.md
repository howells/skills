# Scene checks

## The camera disagrees with the viewport

1. Confirm the exact file, scene, view layer, frame, camera and camera overrides. Inspect a fresh render before and after the compositor. Check any render border and the actual output path.
2. Compare viewport and render visibility on the object, parent instancer, collections and view layer. Check modifier toggles, subdivision levels, particle counts and render simplify. In Cycles, test the affected ray type. Hiding a prop from camera rays can leave it visible in glass or in a shadow.
3. Check the shot at the affected frame with a temporary mask or diagnostic material on a copy. Identify the actual object, then remove the diagnostic. A viewport ray cast finds a first hit, which might be glazing or a proxy. Inspect what the camera sees through it.

## Measure evaluated geometry

Update after edits. For a quick mesh bounds check, copy out values inside the iterator. This includes ordinary mesh objects and instances. Handle curves, points and volumes separately.

```python
import bpy
from mathutils import Vector

graph = bpy.context.evaluated_depsgraph_get()
bounds = []
for inst in graph.object_instances:
    obj = inst.object
    if not inst.show_self or obj.type != 'MESH':
        continue
    if all(tuple(p) == (-1, -1, -1) for p in obj.bound_box):
        raise RuntimeError(f'No bounds for {obj.name}')
    corners = [inst.matrix_world @ Vector(p) for p in obj.bound_box]
    lo = tuple(min(p[i] for p in corners) for i in range(3))
    hi = tuple(max(p[i] for p in corners) for i in range(3))
    bounds.append((obj.name, inst.is_instance, lo, hi))
```

- Check `graph.mode`. A `VIEWPORT` result describes that evaluation only. For a render-time count, use a render dependency graph when available, such as the one supplied to a render engine's `render(depsgraph)`, and verify `graph.mode == 'RENDER'`. Keep those counts distinct from what is visible in the image. If only the viewport graph is accessible, report that limit. For visibility use a diagnostic render, checking `hide_render`, `visible_shadow` and `visible_glossy` as appropriate.
- Axis-aligned bounds screen for overlap. Disjoint valid bounds rule it out for that geometry. Overlap on all three axes only finds candidates. Check the actual meshes and containment, allowing for intended contact. Include movement, deformation and any displacement missing from the bounds.
- Check units, origins, parenting, constraints and shared mesh or material data before edits. Move an imported assembly at its own root, preserving child transforms. Check the used UV map when an unconnected Image Texture node looks flat.
- Check whether object scale changes a bevel, thickness, procedural coordinate or simulation. Avoid blindly applying transforms to rigs, shared data and animated objects.

## Light and location

- For site lighting verify time zone, date, north and sun direction against a known shadow. Blender Python takes sky angles in radians. Inspect the installed sky node's properties. Blender 5.2 offers `MULTIPLE_SCATTERING` and `aerosol_density`. Trace the path through glazing, overhangs and curtains before promising direct sun.
- Test the actual opening at the requested extremes of the day. If the beam cannot get there, report the constraint. For an illustrative study, label a cheated sun position.

## The model looks different after export

Reopen the exported asset in the target viewer. Compare the same angle at a known scale. Check axes, parent transforms, material slots, normals, transparency, UV sets and animation. For a lightmap, inspect overlaps and padding on the bake UVs and check whether the viewer lights the baked contribution twice. For unsupported shader nodes, bake the needed channels or disclose the difference. Preserve the editable source.
