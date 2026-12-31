#!/usr/bin/env python3
"""Regression checks for scan coverage, typography evidence and API outcomes.

Run from any directory: python3 scripts/test-skill-helpers.py.
Fixtures are temporary; no provider, account or production repository is used.
"""
import json
import os
from pathlib import Path
import runpy
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent.parent


def cli(path, *args, body=None):
    return subprocess.run([sys.executable, str(ROOT / path), *map(str, args)],
                          input=body, capture_output=True, text=True, timeout=10)


class ScannerCoverage(unittest.TestCase):
    def test_test_directory_policy_is_the_same_at_root_and_nested(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            for prefix in (Path(), Path('src')):
                for name in ('test', 'tests', '__tests__', 'fixture', 'fixtures', 'mock', 'mocks'):
                    path = root / prefix / name / 'fixture.ts'
                    path.parent.mkdir(parents=True, exist_ok=True)
                    path.write_text('const key = process.env.KEY || "fallback";')
            (root / 'tests-data').mkdir()
            (root / 'tests-data/config.ts').write_text('const key = process.env.KEY || "fallback";')
            (root / 'screen.test.ts').write_text('const key = process.env.KEY || "fallback";')
            script = 'failfast/scripts/scan-fallbacks.py'
            default = cli(script, root, '--json')
            included = cli(script, root, '--json', '--include-tests')
            self.assertEqual(default.returncode, 0, default.stderr)
            self.assertEqual(included.returncode, 0, included.stderr)
            self.assertEqual(len({item['file'] for item in json.loads(default.stdout)}), 1)
            self.assertEqual(len({item['file'] for item in json.loads(included.stdout)}), 16)

    def test_component_json_is_complete_beyond_every_text_limit(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            for group in range(27):
                body = '\n'.join(f'const group_{group}_line_{line} = source_{group}({line});' for line in range(9))
                for copy in range(12 if group == 0 else 2):
                    (root / f'group_{group}_copy_{copy}.ts').write_text(body)
            script = 'componentize/scripts/find-god-files.py'
            result = cli(script, root, '--min-score', 0, '--max-files', 1, '--json')
            self.assertEqual(result.returncode, 0, result.stderr)
            data = json.loads(result.stdout)
            self.assertEqual(data['candidateCount'], 64)
            self.assertEqual(len(data['candidates']), 64)
            self.assertEqual(data['duplicateGroupCount'], 27)
            self.assertEqual(len(data['duplicateBlocks']), 27)
            self.assertEqual(max(len(g['matches']) for g in data['duplicateBlocks']), 12)
            text = cli(script, root, '--min-score', 0, '--max-files', 1)
            self.assertIn('63 more candidates', text.stdout)
            self.assertIn('17 more groups', text.stdout)
            self.assertIn('8 more matches', text.stdout)

    def test_regular_file_and_empty_directory_are_not_clean_scans(self):
        for script in ["componentize/scripts/find-god-files.py", "failfast/scripts/scan-fallbacks.py", "typecase/scripts/census-typography.py"]:
            with self.subTest(script=script), tempfile.TemporaryDirectory() as directory:
                self.assertNotEqual(cli(script, ROOT / "README.md", "--json").returncode, 0)
                self.assertNotEqual(cli(script, directory, "--json").returncode, 0)

    def test_real_scans_report_coverage_and_find_a_fallback(self):
        with tempfile.TemporaryDirectory() as directory:
            Path(directory, "config.ts").write_text('export const key = process.env.KEY || "fallback";')
            fallback = cli("failfast/scripts/scan-fallbacks.py", directory, "--json", "--min-severity", "high")
            self.assertEqual(fallback.returncode, 0, fallback.stderr)
            self.assertTrue(any(item["rule"] == "env-default" for item in json.loads(fallback.stdout)))
            self.assertIn("Scanned 1", fallback.stderr)
            component = cli("componentize/scripts/find-god-files.py", directory, "--json")
            self.assertEqual(component.returncode, 0, component.stderr)
            self.assertEqual(json.loads(component.stdout)["scannedFileCount"], 1)

    def test_partial_scan_preserves_findings_without_a_clean_exit(self):
        with tempfile.TemporaryDirectory() as directory:
            Path(directory, "config.ts").write_text('const key = process.env.KEY || "fallback";')
            Path(directory, "binary.js").write_bytes(b"\0")
            result = cli("failfast/scripts/scan-fallbacks.py", directory, "--json")
            self.assertEqual(result.returncode, 2)
            self.assertTrue(any(item["rule"] == "env-default" for item in json.loads(result.stdout)))
            self.assertIn("incomplete", result.stderr)

    def test_unreadable_subdirectory_never_reports_clean(self):
        with tempfile.TemporaryDirectory() as directory:
            Path(directory, "readable.ts").write_text('const text = "text-sm";')
            Path(directory, "README.md").write_text('# Readable\n')
            locked = Path(directory, "locked")
            locked.mkdir()
            Path(locked, "hidden.ts").write_text('const key = process.env.KEY || "default";')
            Path(locked, "hidden.md").write_text('[broken](missing.md)')
            locked.chmod(0)
            try:
                if os.access(locked, os.R_OK):
                    self.skipTest("Process can read mode-000 directories")
                for script in ["componentize/scripts/find-god-files.py", "failfast/scripts/scan-fallbacks.py", "typecase/scripts/census-typography.py"]:
                    with self.subTest(script=script):
                        self.assertNotEqual(cli(script, directory).returncode, 0)
            finally:
                locked.chmod(0o700)


class Typography(unittest.TestCase):
    def test_migration_inventory_retains_variants_leading_and_locations(self):
        with tempfile.TemporaryDirectory() as directory:
            Path(directory, "screen.tsx").write_text('<p className="text-sm md:text-lg" />\n<p className="text-lg md:text-sm" />\n<p className="text-sm/6" />\n<p className="text-sm/8" />\nconst sizes: Record<Size, string> = {small: "text-xs", large: "text-xl"};\n// <p className="text-9xl" />\n<p className="leading-(--height) leading-[calc(1em+2px)] tracking-(--space) -tracking-2" />\n')
            result = cli("typecase/scripts/census-typography.py", directory, "--json")
            self.assertEqual(result.returncode, 0, result.stderr)
            data = json.loads(result.stdout)
            combinations = {tuple(item["tokens"]): item for item in data["combinations"]}
            for tokens in [("md:text-lg", "text-sm"), ("md:text-sm", "text-lg"), ("text-sm/6",), ("text-sm/8",), ("text-xs",), ("text-xl",)]:
                self.assertIn(tokens, combinations)
            self.assertNotIn("text-9xl", data["sizes"])
            self.assertEqual(combinations[("text-sm/8",)]["locations"], [{"file": "screen.tsx", "line": 4}])
            self.assertTrue(any("leading-(--height)" in tokens for tokens in combinations))

    def test_colours_stay_outside_typography(self):
        module = runpy.run_path(str(ROOT / "typecase/scripts/census-typography.py"))
        for token in ["text-[#fff]", "text-[var(--ink)]", "text-[color:var(--ink)]", "text-[oklch(0.5_0.2_20)]"]:
            self.assertFalse(module["is_shape"](token), token)

    def test_missing_requested_root_is_not_partial_success(self):
        with tempfile.TemporaryDirectory() as directory:
            Path(directory, "screen.tsx").write_text('<p className="text-sm" />')
            result = cli("typecase/scripts/census-typography.py", directory, "--roots", ".", "missing", "--json")
            self.assertNotEqual(result.returncode, 0)


class SkillGateContracts(unittest.TestCase):
    def setUp(self):
        self.module = runpy.run_path(str(ROOT / 'scripts/check-skills.py'))
        self.globals = self.module['read_openai_yaml'].__globals__
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.root = Path(self.temporary.name)
        self.globals['REPO_ROOT'] = self.root
        self.skill = self.root / 'fixture'
        self.skill.mkdir()
        (self.skill / 'SKILL.md').write_text('# Fixture\n')

    def test_model_names_are_checked_in_nested_references(self):
        path = self.skill / 'references/interface/guide.md'
        path.parent.mkdir(parents=True)
        path.write_text('Use a frontier model.\n')
        self.module['check_model_names']()
        self.assertEqual(self.module['errors'], [])
        path.write_text('Use Opus.\n')
        self.module['check_model_names']()
        self.assertTrue(any('references/interface/guide.md:1' in e for e in self.module['errors']))

    def test_markdown_link_cannot_resolve_by_basename_elsewhere(self):
        path = self.skill / 'references/interface/guide.md'
        path.parent.mkdir(parents=True)
        path.write_text('# Guide\n')
        entry = self.skill / 'SKILL.md'
        entry.write_text('[Guide](references/guide.md)\n')
        self.module['check_links']()
        self.assertTrue(any('broken .md reference' in e for e in self.module['errors']))
        self.module['errors'].clear()
        entry.write_text('[Guide](references/interface/guide.md) and prose shorthand `guide.md`\n')
        self.module['check_links']()
        self.assertEqual(self.module['errors'], [])

    def test_openai_schema_checks_boolean_types_and_scalar_depth(self):
        path = self.skill / 'agents/openai.yaml'
        path.parent.mkdir()
        valid = 'interface:\n  display_name: "Fixture"\n  short_description: "A useful fixture description"\npolicy:\n  allow_implicit_invocation: false\n'
        cases = [
            (valid, None),
            (valid.replace(': false', ': "false"'), 'Boolean'),
            (valid.replace('  short_description:', '    short_description:'), 'indentation'),
            (valid + 'dependencies:\n  tools:\n    - type: "mcp"\n      value: "fixture"\n      description: "Fixture tool"\n', None),
            (valid + 'dependencies:\n  tools:\n    - type: "mcp"\n        value: "fixture"\n', 'indentation'),
        ]
        for body, error in cases:
            with self.subTest(body=body):
                self.module['errors'].clear()
                path.write_text(body)
                self.module['read_openai_yaml'](path, report=True)
                if error:
                    self.assertTrue(any(error in e for e in self.module['errors']), self.module['errors'])
                else:
                    self.assertEqual(self.module['errors'], [])


class BlenderImageChecks(unittest.TestCase):
    def setUp(self):
        self.module = runpy.run_path(str(ROOT / "blender/scripts/check_images.py"))

    def fake_image(self, source, *, packed_size=0, tiles=(), packed_tiles=(), multiview=False):
        class Packed:
            def __init__(self, size):
                self.size = size

        class PackedItem:
            def __init__(self, number, size):
                self.tile_number = number
                self.packed_file = Packed(size)

        class Tile:
            def __init__(self, number):
                self.number = number

        class Image:
            pass

        image = Image()
        image.source = source
        image.use_multiview = multiview
        image.packed_file = Packed(packed_size) if packed_size else None
        image.tiles = [Tile(n) for n in tiles]
        image.packed_files = [PackedItem(n, sz) for n, sz in packed_tiles]
        return image

    def test_udim_detects_missing_packed_and_external_tiles(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "tex.1001.png").write_bytes(b"ok")
            token = root / "tex.<UDIM>.png"
            image = self.fake_image("TILED", tiles=(1001, 1002), packed_tiles=((1001, 10),))
            packed_errors = list(self.module["check"](image, token, None, {1001, 1002}, True))
            self.assertEqual(packed_errors, ["tile 1002 is not packed"])
            external_errors = list(self.module["check"](image, token, None, {1001, 1002}, False))
            self.assertEqual(len(external_errors), 1)
            self.assertIn("missing or empty tile 1002", external_errors[0])

    def test_sequence_detects_frame_gap_and_packed_rejection(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "seq.0001.png").write_bytes(b"1")
            (root / "seq.0003.png").write_bytes(b"3")
            image = self.fake_image("SEQUENCE")
            self.assertEqual(
                list(self.module["check"](image, root / "seq.0001.png", range(1, 4), set(), True)),
                ["a sequence needs its external media"],
            )
            gap = list(self.module["check"](image, root / "seq.0001.png", range(1, 4), set(), False))
            self.assertEqual(len(gap), 1)
            self.assertIn("missing or empty source frame 2", gap[0])
            self.assertEqual(
                list(self.module["check"](image, root / "seq.0001.png", range(1, 2), set(), False)),
                [],
            )


def load_tests(loader, tests, pattern):
    sys.dont_write_bytecode = True
    tests.addTests(loader.discover(str(ROOT / "scripts"), pattern="test_*.py"))
    return tests


if __name__ == "__main__":
    unittest.main()
