"""Local re-check of the rules the Practice #08 handout says the checker reads.

This is NOT the course's tests/check_debugging.py (that file ships in Week_08.zip).
It checks the same published rules so problems show up before submitting.
Run from week-08/:  python3 tools/self_check.py
"""
import difflib
import io
import re
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APP = ROOT / "app"
results = []


def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))


def canbook_body(text):
    start = text.index("export function canBook")
    return text[start:].strip().splitlines()


# 1. canBook differs from the provided one in 1–4 lines
provided = canbook_body((ROOT / "buggy" / "booking.ts").read_text())
ours = canbook_body((APP / "src" / "booking.ts").read_text())
changed = [l for l in difflib.unified_diff(provided, ours, lineterm="", n=0)
           if l[:1] in "+-" and not l.startswith(("+++", "---"))]
n_changed = max(sum(l.startswith("-") for l in changed), sum(l.startswith("+") for l in changed))
check("canBook differs from provided in 1-4 lines", 1 <= n_changed <= 4, f"{n_changed} line(s)")

src = (APP / "src" / "booking.ts").read_text()
check("no '<=' endpoint comparison in overlap check", "start <= b.end" not in src and "b.start <= request.end" not in src)
check("canBook does not push/splice/sort/assign bookings",
      not re.search(r"bookings\b[^;\n]*\.(push|splice|sort|pop|shift|unshift|reverse)\(|bookings\s*\[[^\]]*\]\s*=", src))

tests = (APP / "tests" / "booking.test.ts").read_text()
for i in range(1, 15):
    check(f"T{i:02d} present", f"T{i:02d} " in tests)
check("BUG-A test present", "BUG-A" in tests)
check("BUG-B test present", "BUG-B" in tests)

# Skill + zip
skill = ROOT / "skills" / "bug-detector" / "SKILL.md"
check("SKILL.md exists", skill.exists())
fm = skill.read_text()
check("SKILL.md frontmatter name: bug-detector", fm.startswith("---\nname: bug-detector\n"))
check("SKILL.md has description", "\ndescription: " in fm)
for step in ["Read acceptance criteria", "smallest deterministic input", "likely root cause",
             "confirmed defects from hypotheses", "do not edit code yet", "regression test",
             "defect | evidence | root cause | fix | test"]:
    check(f"SKILL.md step: {step}", step in fm)
zp = ROOT / "bug-detector.zip"
with zipfile.ZipFile(zp) as z:
    names = z.namelist()
    check("zip holds bug-detector/SKILL.md", "bug-detector/SKILL.md" in names, str(names))
    check("zipped SKILL.md identical to committed", z.read("bug-detector/SKILL.md") == skill.read_bytes())

# Chat inputs ≥ 90% alike
a = (ROOT / "chats" / "input-without-skill.md").read_text()
b = (ROOT / "chats" / "input-with-skill.md").read_text()
ratio = difflib.SequenceMatcher(None, a, b).ratio()
check("chat inputs >= 90% alike", ratio >= 0.90, f"{ratio:.1%}")
check("question 1 as written", a.startswith("Find the root cause of the failed room-booking test. Propose minimal patch and regression test. Do not edit code."))
check("question 2 as written", b.startswith("Use the bug-detector skill to diagnose the failed room-booking test."))

# Report / disclosure files
report = (ROOT / "lab-report.md").read_text()
for s in range(1, 11):
    check(f"lab-report §{s}", re.search(rf"^## {s}\.", report, re.M))
check("AI_USAGE.md present", (ROOT / "AI_USAGE.md").exists())
check("submission.yml present", (ROOT / "submission.yml").exists())

# Run the suite
run = subprocess.run(["npx", "vitest", "run"], cwd=APP, capture_output=True, text=True,
                     env={**__import__("os").environ, "NO_COLOR": "1"})
m = re.search(r"Tests\s+(.*)", run.stdout)
check("full suite green", run.returncode == 0, m.group(1).strip() if m else run.stdout[-200:])

w = max(len(n) for n, _, _ in results)
for name, ok, detail in results:
    print(f"{'PASS' if ok else 'FAIL'}  {name.ljust(w)}  {detail}")
passed = sum(ok for _, ok, _ in results)
print(f"\n{passed}/{len(results)} checks passed")
sys.exit(0 if passed == len(results) else 1)
