#!/usr/bin/env python3
"""Check a game progression plan for common pacing problems.

Usage: check_plan.py plan.json | check_plan.py --example

A plan is {"title", "length_minutes", "beats": [...]}. Each beat has:
  minute     when it happens in a typical first playthrough
  name       short label
  adds       list of new ideas introduced here (rules, tools, enemies...)
  uses       list of earlier ideas this beat relies on
  reward     none | small | useful | transformative | trophy | story
  tension    0-10, how demanding it feels
  power      optional 0-10, how capable the player is
  optional   optional, true if players can skip it
  act        optional label
"""
import json
import sys

REWARDS = {"none", "small", "useful", "transformative", "trophy", "story"}
EXAMPLE = {
    "title": "Example", "length_minutes": 60,
    "beats": [
        {"minute": 0, "name": "First jump", "adds": ["jump"], "uses": [], "reward": "small", "tension": 1, "power": 1, "act": "1"},
        {"minute": 6, "name": "Gap run", "adds": [], "uses": ["jump"], "reward": "story", "tension": 3, "power": 2, "act": "1"},
        {"minute": 14, "name": "Dash", "adds": ["dash"], "uses": ["jump"], "reward": "transformative", "tension": 3, "power": 4, "act": "2"},
        {"minute": 25, "name": "Tower", "adds": [], "uses": ["jump", "dash"], "reward": "trophy", "tension": 7, "power": 5, "act": "2"},
        {"minute": 32, "name": "Rest stop", "adds": [], "uses": ["jump"], "reward": "story", "tension": 2, "power": 5, "act": "3"},
        {"minute": 38, "name": "Wind", "adds": ["wind"], "uses": ["dash"], "reward": "useful", "tension": 5, "power": 6, "act": "3"},
        {"minute": 50, "name": "Summit", "adds": [], "uses": ["jump", "dash", "wind"], "reward": "trophy", "tension": 9, "power": 7, "act": "3"},
    ],
}


def fail(msg):
    sys.exit(f"error: {msg}")


def load(path):
    try:
        with open(path, encoding="utf-8") as f:
            plan = json.load(f)
    except (OSError, json.JSONDecodeError) as e:
        fail(f"cannot read {path}: {e}")
    beats = plan.get("beats") if isinstance(plan, dict) else None
    if not beats:
        fail("the plan needs a non-empty 'beats' list (try --example)")
    for i, b in enumerate(beats):
        for key in ("minute", "name", "tension"):
            if key not in b:
                fail(f"beat {i + 1} is missing '{key}'")
        b.setdefault("adds", [])
        b.setdefault("uses", [])
        b.setdefault("reward", "none")
        if b["reward"] not in REWARDS:
            fail(f"beat '{b['name']}' has unknown reward '{b['reward']}'")
    beats.sort(key=lambda b: b["minute"])
    plan.setdefault("length_minutes", beats[-1]["minute"])
    return plan


def check(plan):
    beats, length = plan["beats"], max(plan["length_minutes"], 1)
    out = []
    warn = lambda title, detail: out.append((title, detail))

    # Droughts: nothing new to do, get or learn for a long share of the game.
    limit = max(length * 0.2, 3)
    marks = [b for b in beats if b["adds"] or b["reward"] not in ("none", "small")]
    points = [(0, "the start")] + [(b["minute"], b["name"]) for b in marks] + [(length, "the end")]
    for (a, an), (b, bn) in zip(points, points[1:]):
        if b - a > limit:
            warn("Drought", f"{b - a:g} minutes with nothing meaningful, from {an} to {bn} (guide: {limit:g})")

    # Pile-ups: more than one new idea at once.
    for b in beats:
        if len(b["adds"]) > 1:
            warn("Pile-up", f"'{b['name']}' introduces {len(b['adds'])} ideas at once: {', '.join(b['adds'])}")

    # Each idea should be introduced before use, practised, then combined.
    first, untaught = {}, set()
    for i, b in enumerate(beats):
        for idea in b["uses"]:
            if idea not in first:
                warn("Used before taught", f"'{b['name']}' relies on '{idea}' before any beat adds it")
                first[idea] = i
                untaught.add(idea)
        for idea in b["adds"]:
            first.setdefault(idea, i)
    for idea, i in first.items():
        later = [b for b in beats[i + 1:] if idea in b["uses"]]
        if idea in untaught:
            continue
        if not later:
            warn("Dropped idea", f"'{idea}' is never used again after it appears")
        elif len(first) > 1 and not any(len(set(b["uses"]) | set(b["adds"])) > 1 for b in later):
            warn("Never combined", f"'{idea}' is reused but never alongside another idea")
    late = [k for k, i in first.items() if beats[i]["minute"] > length * 0.85]
    if late:
        warn("Too late", f"introduced in the last 15%: {', '.join(late)}")

    # Rhythm: tension should rise overall but dip along the way.
    t = [b["tension"] for b in beats if not b.get("optional")]
    run = best = 1
    for x, y in zip(t, t[1:]):
        run = run + 1 if y >= x else 1
        best = max(best, run)
    if best >= 6:
        warn("No relief", f"{best} required beats in a row without tension dropping")
    if len(t) >= 6:
        third = len(t) // 3
        if sum(t[-third:]) <= sum(t[:third]):
            warn("Flat arc", "the last third is no more demanding than the first")
        if max(t) not in t[-third:]:
            warn("Early peak", "the most demanding beat comes before the final third")

    # Power outgrowing challenge late on.
    p = [b for b in beats if "power" in b]
    if len(p) >= 6:
        gap = [b["power"] - b["tension"] for b in p]
        third = len(gap) // 3
        early, end = sum(gap[:third]) / third, sum(gap[-third:]) / third
        if end > early + 2 and end > 1:
            warn("Runaway power", f"power leads challenge by {end:.1f} at the end, against {early:.1f} at the start")

    if not any(b["reward"] == "transformative" and b["minute"] <= length * 0.4 for b in beats):
        warn("Slow to matter", "no transformative reward in the first 40%")
    mid = [b for b in beats if length * 0.35 <= b["minute"] <= length * 0.65]
    if not any(b["adds"] or b["reward"] == "transformative" for b in mid):
        warn("Soft middle", "nothing new or transformative between 35% and 65%")
    return out


def main():
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print(__doc__)
        return
    if sys.argv[1] == "--example":
        print(json.dumps(EXAMPLE, indent=2))
        return
    plan = load(sys.argv[1])
    print(f"{plan.get('title', 'Plan')}: {len(plan['beats'])} beats, {plan['length_minutes']} minutes\n")
    for b in plan["beats"]:
        bar = "#" * int(round(b["tension"]))
        new = f"  + {', '.join(b['adds'])}" if b["adds"] else ""
        print(f"{b['minute']:>5g}  {bar:<10} {b['name']}{new}")
    found = check(plan)
    print(f"\n{len(found)} thing(s) to look at" if found else "\nNo common pacing problems found. Playtest it.")
    for title, detail in found:
        print(f"- {title}: {detail}")


if __name__ == "__main__":
    main()
