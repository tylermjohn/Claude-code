---
name: game-progression
description: Design, diagnose or review how a game progresses - story, difficulty, mechanics, loot, leveling, economy, endgame and replay - using lessons from 20 well-known games. Use this whenever someone is designing or building a game of any size, or says things like "my game gets boring after an hour", "how should leveling work", "players quit at the second boss", "what should the endgame be", "balance my unlocks", "make this more replayable", "is my tutorial too long", or asks for a loot table, XP curve, skill tree, difficulty curve, unlock order, prestige, roguelite meta-progression or New Game Plus. Also use it before writing code for a new game, even if the person never says "progression", because the order in which things arrive decides most of whether the game works.
---

# Game progression

Help someone decide **what arrives, in what order, and why the player still cares**. The working principle: progress is worth something when it gives the player a new decision, ability, place or understanding. A bigger number alone does not.

`references/reference.md` holds the evidence: 20 games, developer statements, failure cases and sources. It is long, so read the part you need:

| You need | Read |
|---|---|
| A game to compare against | "The 20 games", then the matching entry |
| Rules for one system (loot, leveling, story...) | "Systems" and that heading |
| Numbers and pacing | "Phases and pacing" and "Worksheets" |
| Why something feels bad | "Failure cases" |
| Whether a claim is solid | "Evidence and limits" |

## Work out which job this is

- **Design**: there is an idea, or nothing yet. Follow the design steps.
- **Diagnose**: a game exists and something feels wrong. Go to "Diagnose".
- **Build**: the person wants a playable game. Do a short design pass first, then write code. Skipping it tends to produce a good first five minutes and nothing after.

Get what you can from the conversation and the code before asking anything. The facts that change the answer most are genre, total length, session length, solo or multiplayer, one-off or live, and what the player should *feel* at the end. If one is missing, assume something sensible, say so, and carry on.

## Design steps

### 1. Name the thing that grows

Finish this sentence: "By the end, the player is better at ___ and cares about ___." If the first blank is only a stat, look again. Then choose one main source of growth, and at most two supporting ones, because each extra track competes for attention:

- **Player skill** (Celeste, Portal)
- **Knowledge** (Slay the Spire, Hollow Knight)
- **Toolset** (Factorio, Hollow Knight)
- **Build** (Diablo, Baldur's Gate 3)
- **World** (Terraria, Stardew Valley)
- **Relationships and story** (Hades)

### 2. Find the repeated action and hang the story on it

List what the player does fifty times: die, sleep, craft, travel. That is the story's clock. Hades works because its most frequent event, dying, is also when characters talk. If story only happens in between the repeated action, players experience it as an interruption.

### 3. Order the ideas

List every mechanic. For each: what does the player already feel the lack of when it arrives? A tool that answers a felt problem needs little explaining. Then give each one this arc:

1. **Meet** it somewhere safe, with one possible solution
2. **Use** it on its own
3. **Vary** it so the first habit stops working
4. **Combine** it with one older idea
5. **Bring it back** later without its hints

Introduce one idea at a time. When Portal's testers met two at once, they absorbed neither, and Valve split the lesson into extra rooms.

Show the lock before the key. Let players meet something they can't do yet, and understand why, before the ability that answers it arrives. The ability then resolves a question they already hold. Say honestly that it can't be done yet and give them a clear way to set it down, or they will take it for a puzzle they are failing. Then make sure they pass it again once they can do it.

### 4. Shape the whole

Give each act a different *structure*, not only new scenery: for example open, then focused, then converging. Around the middle, change a rule and the story in the same moment. Between peaks, give relief: something short, easy and different.

### 5. Decide what happens to a stuck player

Pick at least two: another route, a different build, optional help, a hint, or a way to skip. Word help neutrally. Celeste dropped the name "Cheat Mode" and later reworded its description, because the framing itself put players off.

Make hints teach the intended idea, not just any correct answer. A solver, a walkthrough or the shortest route can give a next step that works and teaches nothing, which leaves the player stuck again in the next room. While the player is on the taught path, hint along it. If they have left it but can still finish, help from where they are. If they can't, say how far to step back. Start with the idea, and give the exact move only if they ask again.

### 6. Design rewards by job

- **Small**: steady, expected, never needs sorting
- **Useful**: solves a current problem
- **Transformative**: changes how the player plays
- **Trophy**: proof of something they did

Pair any important random reward with a slower guaranteed route. Check that no shop, trade or craft is a better source than the best part of the game.

### 7. End it, then extend it

Write the ending first, and make stopping there feel complete. Then add an endgame that asks a new question. Hard mode with more health is the weakest version; a new rule, constraint or goal is stronger. For replay, decide what carries over and what is different within the first fifteen minutes.

### 8. Check the plan

Write the plan as beats and run the checker. It catches long droughts, pile-ups of new ideas, flat stretches and late-game collapse, which are hard to see in prose:

```bash
python3 scripts/check_plan.py plan.json
python3 scripts/check_plan.py --example   # prints a sample plan to copy
```

Its thresholds are rules of thumb. Explain a warning or fix it; don't contort a good design to silence it.

## Diagnose

Ask what players *do* before asking what they say: where they stop, what happened just before, and what they tried. Then match:

| Symptom | Likely cause | First thing to try |
|---|---|---|
| Quit in the first session | No complete loop, or too much explaining | Reach challenge, reward and upgrade within the first hour, or the first few minutes of a short game |
| Bored in the middle | Same shape repeating | Change the structure of the next act; add a rule change |
| Stuck and angry | One route, or two ideas at once | Split the step; add another path |
| The ending is a formality | Power compounds | Limit stacking, add new kinds of threat, or end sooner |
| "It's a grind" | The reward is only a number | Attach a decision or a trophy; cut steps |
| Ignoring loot | Too many near-identical drops | Fewer items with clearer differences |
| Won't experiment | Mistakes are permanent | Free or cheap respec |
| Nobody replays | Second run opens like the first | Change the start; skip the tutorial |
| Leaves after a reset | Earned things were taken away | Make it opt-in, or carry something over |

Give the likeliest cause, the smallest change that would test it, and what result would prove you wrong.

## What to hand back

Match the length to the question. For a full plan, use this shape:

```markdown
# [Game]: progression plan
**The player gets better at** ... **and comes to care about** ...
**Assumptions**: genre, length, session, platform

## The loop            (seconds / minutes / session / whole game)
## Order of ideas      (table: when, idea, felt need, met / varied / combined / returns)
## Acts                (structure, tension, story turn, rule change)
## Rewards             (small / useful / transformative / trophy)
## When players get stuck
## Ending, endgame, replay
## Risks and how to test them   (each with a number that would change your mind)
```

Tie each recommendation to a reason, and name the game it comes from when that helps the reader picture it. Say plainly when something is your judgment and not evidence.

## Things to be careful about

- **Successful games are not proof.** They also had budgets, brands and timing. The strongest evidence is a developer reversing a decision; prefer those examples.
- **Some rules conflict on purpose.** Breath of the Wild gives its tools early; Factorio spreads them out. Choose by where depth comes from: combination or addition.
- **Keeping players is not the same as pleasing them.** Avoid recommending daily chores, expiring rewards, paid randomness or manufactured near-misses. If asked for them, say what they cost the player and offer something that earns the return visit.
- **Players can't be simulated in your head.** Finish with what to playtest.
