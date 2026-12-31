"""Read-only checks for stills, UDIMs and numbered image sequences in a saved file."""
import argparse
from pathlib import Path
import re
import sys


def present(path):
    return path.is_file() and path.stat().st_size > 0


def check_tiles(image, expected, packed_only, path):
    declared = {tile.number for tile in image.tiles}
    packed = {item.tile_number for item in image.packed_files
              if item.packed_file and item.packed_file.size > 0}
    if not declared:
        yield "no declared tiles"
    if expected - declared:
        yield f"tiles absent from the image {sorted(expected - declared)}"
    for number in sorted(declared - packed):
        if packed_only:
            yield f"tile {number} is not packed"
            continue
        if "<UDIM>" not in path.name and "<UVTILE>" not in path.name:
            yield f"cannot resolve tile {number} without a <UDIM> or <UVTILE> token"
            continue
        v, u = divmod(number - 1001, 10)
        file = path.with_name(path.name.replace("<UDIM>", str(number)).replace("<UVTILE>", f"u{u+1}_v{v+1}"))
        if not present(file):
            yield f"missing or empty tile {number} at {file}"


def check_sequence(path, frames):
    match = re.fullmatch(r"(.*?)([0-9]+)(\.[^.]+)", path.name)
    if not match:
        yield "expected a frame number immediately before the file extension"
        return
    prefix, digits, suffix = match.groups()
    for frame in frames:
        file = path.with_name(f"{prefix}{frame:0{len(digits)}d}{suffix}")
        if not present(file):
            yield f"missing or empty source frame {frame} at {file}"


def check(image, path, sequence, tiles, packed_only):
    if image.use_multiview:
        yield "check each view separately"
    elif image.source == "TILED":
        yield from check_tiles(image, tiles, packed_only, path)
    elif image.source == "SEQUENCE":
        if packed_only:
            yield "a sequence needs its external media"
        elif not sequence:
            yield "give --sequence NAME FIRST LAST in source file numbers"
        else:
            yield from check_sequence(path, sequence)
    elif image.source == "MOVIE":
        yield "check movie dependencies and decode them separately"
    elif not (image.packed_file and image.packed_file.size > 0):
        if packed_only:
            yield "image is not packed"
        elif not present(path):
            yield f"missing or empty file at {path}"


def main(argv):
    import bpy

    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    parser.add_argument("--packed", action="store_true", help="Require embedded images and reject moving media")
    parser.add_argument("--sequence", nargs=3, action="append", default=[], metavar=("NAME", "FIRST", "LAST"))
    parser.add_argument("--tiles", nargs="+", action="append", default=[], help="Image name and required tile IDs")
    args = parser.parse_args(argv)
    if not bpy.data.filepath:
        parser.error("Open a saved .blend first")
    images = [i for i in bpy.data.images if i.source in {"FILE", "SEQUENCE", "TILED", "MOVIE"}]

    def unique(name, source):
        if sum(i.name == name and i.source == source for i in images) != 1:
            parser.error(f"Expected one {source} image named {name!r}")

    sequences, required = {}, {}
    for name, start, end in args.sequence:
        unique(name, "SEQUENCE")
        if name in sequences or not start.isdecimal() or not end.isdecimal() or int(end) < int(start):
            parser.error(f"Supply one ascending source range for {name!r}")
        sequences[name] = range(int(start), int(end) + 1)
    for name, *numbers in args.tiles:
        unique(name, "TILED")
        if name in required or not numbers or not all(n.isdecimal() and int(n) >= 1001 for n in numbers):
            parser.error(f"Supply the required tile numbers once for {name!r}")
        required[name] = set(map(int, numbers))

    failures = 0
    for image in images:
        path = Path(bpy.path.abspath(image.filepath, library=image.library))
        for error in check(image, path, sequences.get(image.name), required.get(image.name, set()), args.packed):
            failures += 1
            if failures <= 20:
                print(f"{image.name_full} — {error}", flush=True)
    if failures:
        raise RuntimeError(f"{failures} image issues across {len(images)} images. Showing the first 20 at most.")
    print(f"Checked {len(images)} image data-blocks for file presence and nonzero size.")


if __name__ == "__main__":
    main(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])
