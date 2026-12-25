# Ringing Down

A puzzle game about bell ringing in a valley that is about to be flooded. Open `index.html` in a browser; there is nothing to install or build.

You have been sent to count the church bells of Low Marren. Each bell belongs to someone. You cross neighbours past each other, never ring the same order twice, and bring everyone home. Every ring weaves a ribbon that you keep.

The rules come from change ringing, a real practice in English church towers: bells move one place at a time, rows never repeat, and a touch ends in the order it began. The village and its people are invented.

*The rest of this page gives away the story.*

## How it uses what the research found

| Lesson | From | In this game |
|---|---|---|
| Growth should be in the player | Celeste, Slay the Spire | No points, levels or stats. The first chapter rings all 6 orders of three bells; the last rings all 24 of four. |
| Hang the story on the repeated action | Hades | Ringing is the only thing you do, and each person's trouble is written as a ringing rule. |
| Meet, use, vary, combine, return | Portal, Celeste | One new idea at a time, each used alone before it is mixed. |
| Change the story and the rules together | Terraria | Edda dies at the midpoint. Her place goes silent, and bells can now cross over it. |
| Show the lock before the key | Hollow Knight | Tam asks for something that cannot be rung. It becomes possible only in the place where Edda stood. |
| New tools should retire old chores | Factorio | "Again" repeats what you have rung, just as patterns get long. |
| Vary the shape, and give relief | Baldur's Gate 3, Portal | The third chapter is about people who won't meet; the supper has no goal at all. |
| Give stuck players another way | Elden Ring | Several houses are lit at once, and some can be skipped. |
| Help without judgment | Celeste, Hades | Hints, unlimited light and closed-crossing marks are always there and cost nothing. |
| Rewards that mean something | Destiny 2's reversal | Each ribbon is the exact pattern you rang. Three tools change how you play. Nothing expires. |
| The finale tests everything taught | Portal | All 24 orders, using every rule and tool. Then one thing you have never been allowed to touch. |
| Avoid one obviously right choice | Stardew Valley | The last form has two answers, and neither is marked as correct. |
| Endgame asks a new question | Slay the Spire | Evenings are endless new rings with difficulty you choose; the loom is for making your own. |
| A second run should differ at once | Hades | Edda's notebook retells the story from her side, starting with what she hid. |
| No tricks to bring people back | Hades | No streaks, timers or daily rewards. |

The music follows the story too. The bells are the first five notes of a major scale, and Edda's is the third, the note that makes a chord sound major. It is missing from her death until the final scene.

## Files

- `core.js`: rules, solver, hints and the generator for evenings
- `story.js`: people, chapters, rings and text
- `audio.js`, `art.js`: bells and pictures, all made in code
- `game.js`: screens, input and saving
- `plan.json`: the pacing plan, for the `game-progression` skill's checker; its minutes are estimates

## Tests

```
node test/rules.test.js                  every ring can be finished, one provably can't
node test/play.js                        plays the whole game in a browser (needs Playwright)
node test/play.js - phone                the same at phone size
node test/play.js - phone second         Edda's telling
```

These show that it works, not that it is fun. No person has playtested it yet. Worth watching for: whether people notice they can cross over the empty place, whether "The turn" is too big a step, and where they stop.
