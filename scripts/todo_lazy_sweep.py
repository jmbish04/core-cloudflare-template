#!/usr/bin/env python3
"""
todo_sweep.py — Repo-wide "lazy placeholder" scanner

Scans a codebase for TODO/FIXME/FUTURE/OPTIONAL/etc. style placeholders and
prints a report with file:line, matched keyword, and the matching line.

Usage:
  python3 todo_sweep.py
  python3 todo_sweep.py --root .
  python3 todo_sweep.py --root backend --json out.json
  python3 todo_sweep.py --exclude node_modules --exclude dist --exclude .wrangler
  python3 todo_sweep.py --include-ext .ts --include-ext .py
  python3 todo_sweep.py --code-only
  python3 todo_sweep.py --fail-on-findings
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from dataclasses import dataclass, asdict
from pathlib import Path
from typing import Iterable, List, Optional, Sequence, Tuple


DEFAULT_KEYWORDS = [
    "TODO",
    "FIXME",
    "HACK",
    "WORKAROUND",
    "TEMP",
    "TEMPORARY",
    "FOR NOW",
    "LATER",
    "FUTURE",
    "OPTIONAL",
    "TBD",
    "WIP",
    "STUB",
    "PLACEHOLDER",
    # common phrases
    "left as an exercise",
    "wire this up later",
    "not implemented yet",
]

DEFAULT_EXCLUDE_DIRS = {
    ".git",
    "node_modules",
    "dist",
    "build",
    "out",
    ".wrangler",
    ".turbo",
    ".next",
    ".cache",
    ".venv",
    "venv",
    "__pycache__",
    ".pytest_cache",
    ".idea",
    ".vscode",
    ".DS_Store",
    "coverage",
    "vendor",
}

# Treat these directories as "code" by default for --code-only
DEFAULT_CODE_DIR_HINTS = (
    "src",
    "backend",
    "frontend/src",
    "workers",
    "packages",
    "apps",
    "services",
)

TEXT_FILE_EXT_HINTS = {
    ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs",
    ".py", ".go", ".rs", ".java", ".kt",
    ".c", ".h", ".cpp", ".hpp",
    ".cs", ".php", ".rb", ".swift",
    ".json", ".yaml", ".yml", ".toml", ".ini",
    ".md", ".txt", ".sh", ".bash", ".zsh",
    ".sql", ".prisma",
    ".env", ".env.example", ".dev.vars", ".dev.vars.example",
}


@dataclass
class Finding:
    path: str
    line: int
    column: int
    keyword: str
    match: str
    text: str


def build_pattern(keywords: Sequence[str]) -> re.Pattern[str]:
    """
    Build a regex that matches any keyword/phrase, case-insensitive.
    - For single tokens like TODO/FIXME: match as a whole word.
    - For phrases like 'FOR NOW': match phrase anywhere.
    """
    parts = []
    for kw in keywords:
        kw = kw.strip()
        if not kw:
            continue
        if re.fullmatch(r"[A-Za-z0-9_]+", kw):
            # whole-word token match
            parts.append(rf"\b{re.escape(kw)}\b")
        else:
            # phrase match
            parts.append(re.escape(kw))
    # also catch comment-style TODO: / FIXME:
    # (kept by matching TODO and FIXME tokens above)
    joined = "|".join(parts) if parts else r"$^"
    return re.compile(joined, re.IGNORECASE)


def is_probably_text(path: Path, max_probe: int = 4096) -> bool:
    """
    Heuristic: attempt to read a small chunk; reject likely-binary files.
    """
    try:
        with path.open("rb") as f:
            chunk = f.read(max_probe)
        if b"\x00" in chunk:
            return False
        # If it decodes as UTF-8 with replacement, treat as text.
        chunk.decode("utf-8", errors="replace")
        return True
    except Exception:
        return False


def should_exclude(path: Path, exclude_dirs: set[str]) -> bool:
    """
    Exclude if any path component is in exclude_dirs.
    """
    return any(part in exclude_dirs for part in path.parts)


def under_any_dir(path: Path, dir_hints: Sequence[str], root: Path) -> bool:
    """
    Return True if path is under one of the dir hints relative to root.
    """
    rel = path.relative_to(root)
    rel_str = rel.as_posix()
    return any(rel_str == hint or rel_str.startswith(hint.rstrip("/") + "/") for hint in dir_hints)


def iter_files(
    root: Path,
    exclude_dirs: set[str],
    include_exts: Optional[set[str]],
    code_only: bool,
) -> Iterable[Path]:
    """
    Yield candidate files under root.
    """
    for p in root.rglob("*"):
        if not p.is_file():
            continue
        if should_exclude(p, exclude_dirs):
            continue
        if code_only and not under_any_dir(p, DEFAULT_CODE_DIR_HINTS, root):
            continue

        if include_exts is not None:
            if p.suffix.lower() not in include_exts:
                continue
        else:
            # If no include filter, skip obviously non-text by extension when possible
            # (still probe unknowns as fallback).
            if p.suffix and (p.suffix.lower() not in TEXT_FILE_EXT_HINTS):
                # probe unknown extension files; skip if likely binary
                if not is_probably_text(p):
                    continue
            else:
                # known extension -> treat as text
                pass

        # Final binary check for safety
        if not is_probably_text(p):
            continue

        yield p


def scan_file(path: Path, pattern: re.Pattern[str]) -> List[Finding]:
    findings: List[Finding] = []
    try:
        text = path.read_text(encoding="utf-8", errors="replace")
    except Exception:
        return findings

    for i, line in enumerate(text.splitlines(), start=1):
        for m in pattern.finditer(line):
            keyword = m.group(0)
            findings.append(
                Finding(
                    path=str(path),
                    line=i,
                    column=m.start() + 1,
                    keyword=keyword,
                    match=keyword,
                    text=line.rstrip("\n"),
                )
            )
    return findings


def summarize(findings: Sequence[Finding]) -> Tuple[dict, dict]:
    """
    Return (by_keyword, by_file) counts.
    """
    by_keyword: dict[str, int] = {}
    by_file: dict[str, int] = {}
    for f in findings:
        by_file[f.path] = by_file.get(f.path, 0) + 1
        # normalize keyword to upper for grouping
        k = f.keyword.upper()
        by_keyword[k] = by_keyword.get(k, 0) + 1
    return by_keyword, by_file


def print_report(findings: Sequence[Finding], max_per_file: int = 200) -> None:
    if not findings:
        print("✅ No findings.")
        return

    print(f"⚠️  Findings: {len(findings)}")
    by_keyword, by_file = summarize(findings)

    print("\n=== By keyword ===")
    for k, c in sorted(by_keyword.items(), key=lambda x: (-x[1], x[0])):
        print(f"{c:5d}  {k}")

    print("\n=== By file ===")
    for fp, c in sorted(by_file.items(), key=lambda x: (-x[1], x[0])):
        print(f"{c:5d}  {fp}")

    print("\n=== Details (file:line:col) ===")
    # Group by file for readability
    grouped: dict[str, List[Finding]] = {}
    for f in findings:
        grouped.setdefault(f.path, []).append(f)

    for fp in sorted(grouped.keys()):
        items = grouped[fp]
        print(f"\n--- {fp} ({len(items)} matches) ---")
        for f in items[:max_per_file]:
            print(f"{fp}:{f.line}:{f.column}  [{f.keyword}]  {f.text}")
        if len(items) > max_per_file:
            print(f"... {len(items) - max_per_file} more in this file (increase --max-per-file to show)")


def parse_args(argv: Optional[Sequence[str]] = None) -> argparse.Namespace:
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=".", help="Root directory to scan")
    ap.add_argument(
        "--exclude",
        action="append",
        default=[],
        help="Directory name to exclude (repeatable). Example: --exclude node_modules",
    )
    ap.add_argument(
        "--include-ext",
        action="append",
        default=[],
        help="Only scan these file extensions (repeatable). Example: --include-ext .ts --include-ext .py",
    )
    ap.add_argument(
        "--keyword",
        action="append",
        default=[],
        help="Add additional keyword/phrase to search (repeatable).",
    )
    ap.add_argument(
        "--code-only",
        action="store_true",
        help="Only scan typical code directories (src/, backend/, frontend/src/, etc.)",
    )
    ap.add_argument(
        "--json",
        default=None,
        help="Write findings as JSON to this path",
    )
    ap.add_argument(
        "--max-per-file",
        type=int,
        default=200,
        help="Max detail lines to print per file",
    )
    ap.add_argument(
        "--fail-on-findings",
        action="store_true",
        help="Exit with non-zero code if any findings are present",
    )
    return ap.parse_args(argv)


def main(argv: Optional[Sequence[str]] = None) -> int:
    args = parse_args(argv)
    root = Path(args.root).resolve()

    exclude_dirs = set(DEFAULT_EXCLUDE_DIRS)
    exclude_dirs.update(x.strip() for x in args.exclude if x.strip())

    include_exts: Optional[set[str]] = None
    if args.include_ext:
        include_exts = {x.lower() if x.startswith(".") else "." + x.lower() for x in args.include_ext}

    keywords = list(DEFAULT_KEYWORDS)
    keywords.extend(args.keyword)

    pattern = build_pattern(keywords)

    findings: List[Finding] = []
    for f in iter_files(root, exclude_dirs, include_exts, args.code_only):
        findings.extend(scan_file(f, pattern))

    # Stable ordering
    findings.sort(key=lambda x: (x.path, x.line, x.column))

    print_report(findings, max_per_file=args.max_per_file)

    if args.json:
        out_path = Path(args.json)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        payload = {
            "root": str(root),
            "count": len(findings),
            "findings": [asdict(f) for f in findings],
        }
        out_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
        print(f"\n📝 Wrote JSON report to: {out_path}")

    if args.fail_on_findings and findings:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())