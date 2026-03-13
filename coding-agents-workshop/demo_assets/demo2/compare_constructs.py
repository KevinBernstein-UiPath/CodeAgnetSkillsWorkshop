#!/usr/bin/env python3
import json
import sys
from pathlib import Path


def load_json(path_str):
    path = Path(path_str)
    return json.loads(path.read_text())


def normalize(value):
    if isinstance(value, str):
        return value.strip()
    return str(value)


def compare(left, right):
    keys = sorted(set(left.keys()) | set(right.keys()))
    rows = []
    deltas = []
    for key in keys:
        lval = normalize(left.get(key, ""))
        rval = normalize(right.get(key, ""))
        changed = lval != rval
        rows.append((key, lval, rval, "Yes" if changed else "No"))
        if changed and key != "name":
            deltas.append(f"- `{key}`: `{left.get('name', 'A')}` = {lval}; `{right.get('name', 'B')}` = {rval}")
    return rows, deltas


def to_markdown(rows, deltas, left_name, right_name):
    lines = [
        f"# Comparison: {left_name} vs {right_name}",
        "",
        "| Field | Left | Right | Changed |",
        "| --- | --- | --- | --- |",
    ]
    for field, left, right, changed in rows:
        lines.append(f"| {field} | {left} | {right} | {changed} |")
    lines.append("")
    lines.append("## Meaningful deltas")
    lines.extend(deltas or ["- No meaningful deltas detected."])
    return "\n".join(lines) + "\n"


def main():
    if len(sys.argv) != 3:
        print("Usage: compare_constructs.py left.json right.json")
        raise SystemExit(1)

    left = load_json(sys.argv[1])
    right = load_json(sys.argv[2])
    rows, deltas = compare(left, right)
    print(to_markdown(rows, deltas, left.get("name", "Left"), right.get("name", "Right")))


if __name__ == "__main__":
    main()
