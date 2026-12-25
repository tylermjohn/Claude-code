# Game progression reference

Everything gathered on how games progress from the first minute to replays: 20 games, rules by system, pacing worksheets, failure cases and sources.

## Contents

1. [Evidence and limits](#evidence-and-limits)
2. [Core model](#core-model)
3. [The 20 games](#the-20-games)
4. [Systems](#systems): story, difficulty, teaching, loot, leveling, economy, choice, failure and help, endgame, replay, resets
5. [Phases and pacing](#phases-and-pacing)
6. [Genre notes](#genre-notes)
7. [Failure cases](#failure-cases)
8. [Where the lessons conflict](#where-the-lessons-conflict)
9. [Worksheets](#worksheets)
10. [Testing and measurement](#testing-and-measurement)
11. [Psychology, and its limits](#psychology-and-its-limits)
12. [Glossary](#glossary)
13. [Sources](#sources)

---

## Evidence and limits

Labels used throughout:

- **[Read]** The full article, interview or page was read. The link is beside the claim.
- **[Excerpt]** Only a search excerpt was seen.
- **[Background]** General knowledge, not checked. Numbers may be wrong or changed by patches.
- **[Judgment]** An interpretation or rule of thumb. Not a finding.

What this can't show:

- All 20 games succeeded, so shared features may be common in failures too.
- Developers explain their decisions afterward, and memory flatters.
- Success also comes from budget, brand, timing and marketing.
- Nobody played or tested anything for this document.

The strongest evidence comes from **reversals**, where a studio shipped one thing, saw the result, and changed course: the Diablo III auction house, Destiny 2's sunsetting and Power climb, XCOM 2's easy build, Factorio's science packs, Celeste's Assist Mode wording, and Portal's rebuilt rooms.

---

## Core model

**[Judgment]** Progress feels good when four things move together.

| Strand | Question it answers | Goes wrong when |
|---|---|---|
| **Capability** | What can I do now that I couldn't before? | Only numbers change |
| **Challenge** | What is worth doing with that? | It lags (boring) or leaps (a wall) |
| **Understanding** | What do I know now? | Everything is explained, or nothing is |
| **Meaning** | Why does it matter to me? | Story and play run on separate tracks |

A strong moment moves at least two at once. Portal's companion cube scene moves all of them: it teaches the incinerator, tests it, hardens the player against the AI, and sets up the finale.

### Two sources of depth

- **Addition**: new pieces keep arriving (Factorio, Hollow Knight, Terraria). Each one must be taught, and complexity needs pruning.
- **Combination**: a few pieces interact in many ways (Breath of the Wild, Celeste, Portal). Depth is cheap to learn and hard to design.

Most games mix them. Know which carries the weight, because it decides whether players get their tools early.

### Three kinds of growth

- **In the character**: levels, gear. Easy to feel, easy to inflate.
- **In the player**: skill, knowledge. Lasting, but invisible unless the game shows it.
- **In the world**: opened routes, changed places, people who remember. Often the most memorable.

Show player growth deliberately: bring back an old challenge that has become easy, or an old room that can be solved a new way.

---

## The 20 games

Each entry lists what grows, how it is paced, what is documented, what went wrong, and what to borrow.

### 1. Elden Ring (soulslike action RPG)

- **Grows:** player skill, build, map knowledge.
- **[Read]** Miyazaki named two main challenges: extending freedom while balancing the order of bosses and events, and [the tempo of progression in an open map](https://blog.playstation.com/2022/01/28/an-interview-with-fromsoftwares-hidetaka-miyazki/).
- **[Read]** Players at an impasse can come back later and "not have to bang their head against a wall over and over." He said the difficulty was not intentionally lowered, yet he expected more players to finish, because of that freedom, stealth options and easier co-op.
- **[Read]** The aim is to encourage players to overcome adversity, not to be hard for its own sake. Failure should teach, and winning should always look possible.
- **[Read]** Weapon skills called Ashes of War were built to [increase freedom in how weapons are strengthened](https://news.xbox.com/en-us/2022/05/27/from-softwares-hidetaka-miyazaki-on-the-secrets-of-elden-rings-development/).
- **[Excerpt]** Attributes have soft caps with diminishing returns. Guides often cite 60 and 80 for damage stats and disagree on others.
- **[Background]** Early boss Margit teaches players to leave. Dropped runes can be recovered once. New Game Plus keeps the build.
- **Borrow:** freedom as the difficulty setting; diminishing returns that nudge players toward breadth.
- **Watch for:** players who never realise that leaving is allowed. Show an attractive alternative from the spot where they get stuck.

### 2. The Legend of Zelda: Breath of the Wild (open-world adventure)

- **Grows:** knowledge, health and stamina, gear.
- **[Read]** The team wanted to turn a passive game into an active one by [removing the gating of earlier entries](https://gamedeveloper.com/design/5-design-lessons-learned-from-i-the-legend-of-zelda-breath-of-the-wild-i-): walls became climbable, and the paraglider softened impulsive jumps.
- **[Read]** Its "triangle" rule uses three sizes of shape. Large ones are landmarks, medium ones hide what is behind them, and small ones set the tempo. Towers first reinforced a linear route, players disliked it, and they were moved to encourage detours.
- **[Read]** Its ["multiplicative" design](https://www.engadget.com/2017/03/12/breath-of-the-wild-gdc-talk/) lets objects affect one another, so players meet situations and goals instead of puzzles with one answer.
- **[Read]** Datamining shows [difficulty scaling from kills only](https://zeldamods.org/wiki/Difficulty_scaling/en). Each enemy type counts up to ten kills, and the total upgrades enemies and weapons. Because bosses count, it can't be avoided. It is switched off in special challenge areas such as Eventide Island.
- **[Excerpt]** The opening plateau takes roughly 90 minutes and condenses the game.
- **[Background]** Main powers come on the plateau; the final boss is reachable almost at once; weapon durability divides players.
- **Borrow:** most verbs early; a final goal visible from the start; enemies *and* rewards scaling together.

### 3. Hades (action roguelite)

- **Grows:** story, permanent upgrades, skill.
- **[Read]** Two internal phrases guided it: ["narrative roguelike" and "every run counts"](https://www.vice.com/en/article/how-hades-made-a-genre-known-for-being-impossibly-hard-accessible).
- **[Read]** The team focused on the moment of death from the start, asking whether it could be something players "almost look forward to, rather than dread." The reasoning: if the player learns from past deaths, the hero should remember them too.
- **[Read]** The game checks the situation, such as low health when meeting a character, and [picks from prewritten events](https://gamedeveloper.com/design/how-supergiant-weaves-narrative-rewards-into-i-hades-i-cycle-of-perpetual-death), weighting some to appear more often.
- **[Read]** God Mode adds a little damage resistance on each death. It keeps dying at the centre of the game while guaranteeing eventual progress. **[Excerpt]** It starts at 20% and adds 2% per death.
- **[Read]** Kasavin said the game has no systems "designed to drive repeated engagement," such as login bonuses. They wanted players back only for the story or to try new ability combinations.
- **[Read]** Soon after release, Steam showed 27.5% of players had finished it. The same article listed Spelunky at 8.1%, FTL at 4.0%, Rogue Legacy at 22.2% and Dead Cells at 37.3%. The author called the comparison unscientific.
- **[Background]** The first escape is a milestone; the main story takes about ten. The Pact of Punishment offers chosen difficulty.
- **Borrow:** put story at the point of failure; make help grow only as needed; let the hero know what the player knows.

### 4. Slay the Spire (roguelike deckbuilder)

- **Grows:** player judgment.
- **[Read]** Two full-time developers built a server that [logged every decision, even in the prototype](https://gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder). It began with three graphs and grew to at least 90.
- **[Read]** The two key measures: how often a card is picked when offered (too low and it is "basically not a card in our game"), and how often it appears in winning decks (too high means overpowered). They also logged what it was chosen over and the damage taken from each enemy.
- **[Read]** Worked example: Dual Wield was rarely picked, so it was strengthened, which made infinite combos easy. "Going infinite" is what they most tried to keep rare, because it makes play trivial. They then limited it.
- **[Read]** Data can't say how something feels. One well-argued post was worth more than many saying "nerf this." Being single-player, the game could favour fun over strict equality.
- **[Excerpt]** The original has 20 Ascension levels, tracked per character. The sequel launched in early access with 10, merging small steps.
- **[Background]** Early unlocks widen the card pool, so newcomers start simple.
- **Borrow:** unlocks as a disappearing tutorial; pick rate and win rate; one new constraint per difficulty step.

### 5. Vampire Survivors (survivors-like)

- **Grows:** power within a run; an unlock list across runs.
- **[Read]** Galante felt some big RPGs become fun only at the end: ["30 hours of story mode was actually the tutorial"](https://www.gamesradar.com/uk/games/roguelike/i-felt-like-playing-30-hours-of-story-mode-was-actually-the-tutorial-too-many-rpgs-and-jrpgs-end-after-their-combat-really-gets-good-vampire-survivors-creator-says-which-is-where-the-roguelike-formula-is-so-great/), and then the game stops. He sees the point of mastery as the perfect time for a roguelike mode.
- **[Read]** His gambling-software background influenced [the treasure chest openings, not the overall design](https://gamedeveloper.com/design/vampire-survivors-development-sounds-like-an-open-source-fueled-fever-dream). One character came from players' self-imposed "no movement" challenge.
- **[Excerpt]** Weapons evolve at level eight with the right partner item, through a chest. Permanent upgrades are fully refundable.
- **Borrow:** a full weak-to-absurd arc in one sitting; free respec; watching how players challenge themselves and building on it.

### 6. Diablo III, with Diablo IV (loot action RPG)

- **Grows:** gear and builds.
- **[Read]** The auction house made trading safe, but Kevin Martens said it had the "very bad unintended consequence" of [making trading the best way to get items](https://www.pcgamer.com/diablo-iii-interview-lead-designers-reflect-on-their-mistakes-look-ahead-to-reaper-of-souls). It "stole people's reward curve." Players "will find the golden path and do what is most efficient."
- **[Read]** The loop had flipped: play the game to get gear to kill monsters, not get gear and then be bored.
- **[Read]** The stated goal of Loot 2.0 was that ["the most fun way to play the game becomes the best way to play the game."](https://pcgamer.com/diablo-3-reaper-of-souls-loot-system-designed-to-cut-the-legs-out-from-the-auction-house) The intended order was find, then craft, then trade. For heavy traders it had become roughly 80% bought and 20% found.
- **[Read]** Removal had to wait for its replacements: enchanting, better legendaries and smarter drops.
- **[Read]** Jay Wilson said [over half of players used the auction houses regularly](https://pcgamer.com/diablo-3-auction-house-jay-wilson).
- **[Read]** Dynamic difficulty replaced replaying the whole game on Normal, Nightmare and so on. Adventure Mode opened the map.
- **[Excerpt]** Diablo IV's fourth season also moved to "fewer, but better, items."
- **Borrow:** make the fun path the efficient path. When a system must go, first build what replaces the good it did.

### 7. World of Warcraft (MMORPG)

- **Grows:** level, gear, group skill, status.
- **[Read]** The rest bonus began as reduced experience for long sessions, which testers hated. As [one retelling has it](https://www.psychologyofgames.com/2010/03/framing-and-world-of-warcrafts-rest-system/), Blizzard doubled the experience needed and described the same curve as a 200% bonus falling to 100%. Players loved it. This is second-hand, and another account says the revamp also removed real penalties.
- **[Excerpt]** Ion Hazzikostas said knowing that power was "just fleeting" soured "borrowed power" systems. He later defended some use of it, with a warning about tying it to character identity.
- **[Background]** Endgame splits into raids, dungeons, player combat and collecting, each with tiers. Weekly caps limit nonstop play.
- **Borrow:** describe a rule by what players gain; keep identity permanent and let gear be temporary.

### 8. Destiny 2 (looter shooter)

- **Grows:** gear, Power, activity mastery.
- **[Read]** Sunsetting, 2020 to 2021: Bungie still wanted a way to shift the strongest gear, but said infusion caps were not the answer. It wanted a plan that ["doesn't make our rewards feel like they have an expiration date."](https://www.gamesradar.com/destiny-2-is-killing-sunsetting-for-weapons-and-armor-our-execution-was-off-the-mark) Gear already retired stayed retired at the time.
- **[Read]** Crafting, 2024: seasonal weapons stopped being craftable at launch, because Bungie wanted crafting as [a catch-up route that supports the chase](https://thegamepost.com/destiny-2-bungie-weapon-crafting-episode-revenant/). It credited an earlier event's success to a targeted chase, where players could focus drops. **[Excerpt]** Many players objected.
- **[Read]** Edge of Fate, 2025: after a longer Power climb with tiered gear, Bungie wrote that ["grinding Power will never be a substitute for earning a trophy"](https://pcgamer.com/games/fps/this-was-the-wrong-path-for-destiny-after-4-months-of-dwindling-players-and-community-outrage-bungie-admits-that-the-edge-of-fates-bold-new-vision-for-destiny-2-was-a-mistake), that "climbing through throwaway tiers" isn't aspirational, and that its menu-based Portal gave up too much sense of place.
- **[Read]** Director Tyson Green: players ["don't want to chase a simple number that goes up, they want real rewards."](https://thegamepost.com/destiny-2-game-director-tyson-green-edge-of-fate-failed-bungie-hard-lessons/) He also noted that a satisfying finale gave many players a natural place to leave.
- **Borrow:** a targeted chase; rewards that carry a memory; a sense of place even in menus.
- **Watch for:** designing only for the most devoted players.

### 9. Call of Duty 4: Modern Warfare (competitive FPS)

- **Grows:** loadout options and rank.
- **[Read]** Unlocking guns was ["very divisive" inside the studio](https://www.gamesradar.com/call-of-duty-devs-wanted-perks-to-be-a-bit-like-fallout-and-with-modern-warfare-accepted-they-were-never-making-a-better-version-of-counter-strike), since shooters were expected to be equal. Perks came from Fallout, minus most of the drawbacks. Prestige was a "last-minute, untested idea."
- **[Read]** One analysis says players [ranked up and unlocked something roughly every two to three matches](https://gamedeveloper.com/business/the-call-of-duty-biopsy). Many of the easiest and best weapons were available by default. Prestige gave almost nothing, yet people repeated it because climbing was fun.
- **[Excerpt]** Modern Warfare 4 (2026) offers two prestige paths: one resets unlocks, the other keeps them.
- **Borrow:** strong starting options; sideways unlocks; a cadence measured in matches, not hours.

### 10. Stardew Valley (farming and life sim)

- **Grows:** farm, skills, relationships, town.
- **[Read]** Eric Barone regrets that the Community Center and Joja choice is ["black and white"](https://www.gamesradar.com/games/simulation/if-i-made-stardew-valley-again-i-would-try-to-be-a-little-more-nuanced-eric-barone-says-the-community-center-versus-jojamart-battle-was-too-black-and-white). Both routes lead to the same basic rewards by different journeys.
- **[Read]** He built it alone over about four and a half years to [recapture a feeling from early Harvest Moon](https://gamedeveloper.com/design/road-to-the-igf-concernedape-s-i-stardew-valley-i-) that had no equivalent on PC.
- **[Excerpt]** Pantry bundles restore the greenhouse. Finishing the centre or the Joja route opens the way to Ginger Island.
- **[Background]** Short days, crop timers, 28-day seasons and festivals overlap. The year-three evaluation is a soft ending.
- **Borrow:** overlapping timers; a checklist that pulls players across systems; automation that retires chores.

### 11. Factorio (automation)

- **Grows:** factory scale and complexity.
- **[Read]** Science pack 3 was ["a huge difficulty spike"](https://factorio.com/blog/post/fff-275). The team smoothed it by changing names, recipes and dependencies. The replacement cost less than half the ore, because the real hurdle was learning oil processing.
- **[Read]** They considered adding pipes to an earlier recipe so players would already have them automated when oil arrived: planting tomorrow's tool in today's task.
- **[Read]** Longer, dearer research gave players time to use intermediate upgrades instead of skipping them. Redundant damage upgrades were merged so each one mattered.
- **[Read]** Two late packs unlock separate branches, and the team tested that prioritising either one worked.
- **[Read]** For Space Age, two planets were ["way too repetitive"](https://factorio.com/blog/post/fff-373) and were overhauled. The game was "slow and grindy," so they cut recipe counts and costs but kept the mechanics. Because players are "quite omnipotent" by the old ending, some items were moved to later planets, which made the choice of where to go more meaningful.
- **Borrow:** each unlock solves a felt pain and creates a better one; the old ending becomes the midpoint; cut cost before cutting ideas.

### 12. Terraria (sandbox survival)

- **Grows:** gear, bosses, world, town.
- **[Read]** The community guide describes [a repeating cycle](https://terraria.wiki.gg/wiki/Guide:Game_progression): explore a new or changed area, gather, upgrade, fight a boss, and gain items or access that change the world again.
- **[Read]** Bosses arrive when players show readiness: the Eye of Cthulhu can appear once someone has 200 health, 10 defense and four townspeople. Players can hold back by not using health crystals.
- **[Read]** Before Hardmode, the player is "master of all you survey." Then the Wall of Flesh falls and the world turns more hostile, permanently.
- **[Read]** Plantera opens many locations at once. Moon Lord marks "beating the game," and play continues with optional challenges.
- **Borrow:** a comfortable plateau just before the rules change; readiness triggers; townspeople as a living progress bar.

### 13. Civilization VI, with VII (4X strategy)

- **Grows:** empire, technology, map knowledge.
- **[Read]** Ed Beach said the share of players who finished a game of Civ VI was ["less than 50 percent"](https://www.gamedeveloper.com/design/firaxis-big-swing-with-civilization-vii-convincing-players-to-actually-finish-their-games). A game takes 15 to 20 hours, and management grows until turns are full of dull clicks.
- **[Read]** Each system had a postmortem that separated big decisions every five to ten minutes from "tiresome" ones.
- **[Read]** Civ VII splits into three ages, resetting the board a little. It also spreads out exploration, because people restarted to relive the first 50 turns.
- **[Read]** Beach's budget for a sequel: a third new, a third changed, a third kept.
- **[Read]** Strategy designers describe [the same contradiction](https://www.pcgamesn.com/civilization-vi/strategy-game-endgame-design): smart play should be rewarded, but it snowballs. Attempts include Shogun 2's Realm Divide (everyone turns on the leader), Warhammer II's race for a shared goal, and Stellaris letting the player become the crisis.
- **[Excerpt]** Reaction to the ages was split, with some reviewers saying they broke continuity.
- **Borrow:** find out why people restart, then spread that feeling; count decisions per minute; let endings be arcs as well as climbs.

### 14. XCOM 2 (turn-based tactics)

- **Grows:** squad, technology, enemy threat.
- **[Read]** Normal had been planned as an "I want to see the story" mode. Then Jake Solomon realised that ["if we don't make the game hard, a lot of the design systems don't engage"](https://gamedeveloper.com/design/-i-xcom-2-s-i-difficulty-ramped-up-very-late-in-development). Raising it produced a "spark of life" and a mad rush to rebalance.
- **[Read]** The loop is [tense combat, then calm with a new toy, then back to combat](https://www.pcgamesn.com/xcom-2/xcom-jake-solomon-interview). Odds are shown openly, so success feels authentic, and permadeath creates attachment.
- **[Read]** A critical analysis argues that [falling behind early is so costly that experts restart](https://www.gamedeveloper.com/design/a-deep-dive-into-xcom-and-xcom-2), and that a best opening build narrows choice.
- **[Excerpt]** Solomon said difficulty in the previous game eventually "inverted."
- **Borrow:** a tense half and a restful half that feed each other; honest odds.
- **Watch for:** losing spirals.

### 15. Celeste (precision platformer)

- **Grows:** player skill.
- **[Read]** Maddy Thorson's stated aim: ["we have to teach them, challenge them, and support them through the failures along the way."](https://www.vice.com/en/article/celeste-difficulty-assist-mode) Strawberries, B-sides and Assist Mode all help players find their own level.
- **[Read]** Assist Mode was first called "Cheat Mode." Thorson said it breaks the game as designed, but "sometimes that means letting go."
- **[Read]** A player told them the word "intended" [made some people feel insulted for needing help](https://www.vice.com/en/article/celeste-assist-mode-change-and-accessibility). The text was rewritten with community input. Thorson called the overall response "overwhelmingly positive."
- **[Excerpt]** Chapters introduce a mechanic, develop it, and combine it with earlier ones.
- **Borrow:** optional difficulty right beside the main path; flexible help with careful wording; cheap retries.

### 16. Hollow Knight, with Silksong (metroidvania)

- **Grows:** movement, map knowledge, charms.
- **[Read]** Team Cherry first put abilities in a rough linear order, [then broke the line into sections](https://pcgamer.com/how-to-design-a-great-metroidvania-map) as the world grew. They added as many connections between areas as they could, both for practical backtracking and because finding one is a reward.
- **[Read]** A whole area was cut, partly because players could only hold so much of the map in their heads.
- **[Read]** Discovery "doesn't just mean finding 500 flags." It means unique sights, characters and systems. Someone who is lost should still stumble on something worthwhile.
- **[Read]** Unintended shortcuts stayed unless they could trap people.
- **[Read]** Silksong's first area was [added late](https://www.gamesradar.com/games/action/silksongs-first-area-was-only-added-after-team-cherry-realized-it-needed-a-softer-intro-were-trying-to-be-kind-of-respectful-to-the-player-were-not-trying-to-baby-them) because the original opening was too harsh. It teaches through spaces, not prompts.
- **Borrow:** keys that are fun to use; rewards for being lost; a gentle first space that later gains meaning.

### 17. Portal (puzzle)

- **Grows:** understanding.
- **[Read]** Robin Walker: ["Portal is effectively an extended player training exercise."](https://theportalwiki.com/wiki/Portal_developer_commentary) Lessons from the commentary:
  - **Gate on understanding.** Early players stumbled through without learning, so a room was rebuilt to need five portals in a set order. This "helped standardize the learning curve."
  - **One idea at a time.** A room that taught too much was split by adding two chambers before it.
  - **Close the clever bypass while teaching.** Later, leave skilful shortcuts in.
  - **Re-teach after a big reward.** Players forgot flinging once they had the full portal gun, so the next room brought it back.
  - **Consistent cues.** A pushed-out block over checkerboard tiles always meant "fling here," until a final test removed it.
  - **Associations are sticky.** Players hunted for a box because every big button had needed one, so the button's shape was changed.
  - **Break up fatigue** with simpler tasks under time pressure, and use more of them near the climax.
  - **Build anticipation.** The path circles the portal gun so that it stays in view.
  - **Old room, new rules.** After escaping, players re-solve a familiar chamber the "wrong" way.
  - **The finale must match the training.** A big gun battle was toned down because it tested the wrong skill.
- **[Read]** Playtests began [in the first week](https://www.gamedeveloper.com/design/thinking-with-portals-creating-valve-s-new-ip). After 15 to 30 minutes the puzzles alone felt dry, and the AI's announcements turned out to be what kept people going.
- **[Read]** One designer's analysis found [the hardest rooms introduce nothing new](https://gamedeveloper.com/design/analysis-of-game-concepts-and-player-learning-in-portal); they recombine what is known.
- **Borrow:** all of it, for any game that teaches.

### 18. Resident Evil 4 (survival horror action)

- **Grows:** weapons, resources, pressure.
- **[Read]** It reportedly [adjusts enemy damage and aggression to how well you play](https://www.engadget.com/2015-06-03-resident-evil-4-difficulty.html). The article says Capcom had never confirmed this; the evidence came from players.
- **[Read]** A producer said the hardest problem was [the second half](https://www.gamesradar.com/making-of-resident-evil-4): players got used to the main enemies, so the game needed new creatures without losing its atmosphere. Bigger groups made mastery come faster than in earlier games.
- **[Read]** The grid-based case turned inventory into choices about what to carry.
- **[Background]** The merchant gives safe pauses. New Game Plus turns fear into power.
- **Borrow:** plan the second half's novelty first; limited space as a source of choice.

### 19. Monster Hunter: World (hunting action RPG)

- **Grows:** gear, monster knowledge.
- **[Excerpt]** The loop is hunt, carve, craft, then hunt something bigger. The base story's last fight is at Hunter Rank 16, with later quest gates around 29 and 49.
- **[Read]** Kaname Fujioka, a lead on the later Wilds, never got the decoration he wanted: ["I ended up finishing the game without having completed my build."](https://www.gamesradar.com/games/monster-hunter/monster-hunter-wilds-lead-was-also-crushed-by-monster-hunter-worlds-brutal-decoration-rng-i-ended-up-finishing-the-game-without-having-completed-my-build) PC players used mods to get around it. Wilds lets players craft single-skill decorations.
- **[Background]** Characters have no ordinary combat levels. Parts come from specific monsters.
- **Borrow:** named targets ("I need that tail"); mostly predictable crafting with a little luck.

### 20. Baldur's Gate 3 (computer RPG)

- **Grows:** character, party, consequences.
- **[Read]** Levels stop at 12 because higher ones [need different antagonists and far more development](https://www.gamesradar.com/baldurs-gate-3-characters-are-capped-at-level-12-because-late-game-dandd-spells-are-too-op).
- **[Read]** Adam Smith on Act 2: ["if we'd done three big slices of space like we did in Act 1, I think it would get exhausting."](https://www.pcgamer.com/baldurs-gate-3-lead-writer-says-act-2-is-deliberately-lighter-on-exploration-for-pacings-sake) Act 1 asks what you are exploring, and Act 2 asks how you will handle specific things.
- **[Read]** Act 2 closes so strongly that [Act 3 can feel like starting again](https://www.pcgamer.com/baldurs-gate-3-designer-totally-gets-it-if-you-were-overwhelmed-by-the-shift-to-the-games-3rd-act-and-dont-worry-itll-be-less-drastic-in-future-games). Larian said it would be mindful of that in future.
- **[Excerpt]** Players on forums complain of reaching the cap well before Act 3 ends. By August 2024, Honour Mode had 141,600 wins and 1,223,305 failed runs, about 10%.
- **Borrow:** few, meaningful levels; acts with different questions.
- **Watch for:** a false ending two-thirds of the way in. Carry a live thread across the break.

---

## Systems

Unless marked, this section is **[Judgment]** drawn from the entries above. The advice on hints following the taught method, and on marking locks honestly, comes from building one small puzzle game with this skill (*Ringing Down*). In that game an automatic solver finished the last level with a sequence no player would remember, so its hints were changed to follow the pattern already taught. No players have tested either point.

### Story

- **Find the clock.** Attach story to the repeated action: death, day, mission, delivery.
- **State the end early**, then change what it means.
- **Turn the story and the rules together.** This is the most reliable way to make a midpoint land.
- **Let the hero know what the player knows.** Repetition stops feeling false when characters remember it.
- **Keep lines short and frequent** during play. Save length for rest points.
- **React to state.** A few conditional lines ("you did that without help") feel more alive than many fixed ones.
- **Avoid a single obviously right choice** if the theme is meant to be complex.
- **Do not end twice.** If an act closes strongly, open the next question before it does.

### Difficulty

Four approaches, which combine well:

| Approach | Example | Suits | Risk |
|---|---|---|---|
| Player picks the route | Elden Ring | Open worlds | Doesn't know that leaving is allowed |
| Player picks the rules | Celeste, Hades | Skill, replay | Wording that shames |
| Game adjusts quietly | Resident Evil 4 | Linear, broad audiences | Resentment when noticed |
| Fixed curve | Portal | Authored content | Spikes |

Ways to add difficulty, from best to worst:

1. Combine known ideas
2. Add a behavior that breaks a habit
3. Remove a cue or a comfort
4. Add a constraint: time, space, resources
5. Reduce tolerance for error
6. Multiply health and damage

Shape it as a sawtooth. After each peak, dip below the previous level, then climb past it. After a big upgrade, give a short stretch where old threats melt.

### Teaching

- **Meet, use, vary, combine, return.**
- Require understanding before moving on. If someone can pass by luck, some will, and they will get stuck later.
- When teaching, allow one solution. When testing, allow many.
- Cues must be consistent, then removed on purpose.
- Bring an old skill back right after a big new one, which tends to push it out of memory.
- Let players ask for the tool before giving it.
- Show the lock before the key: the obstacle, then the reason it can't be passed, then later the ability that answers it. Metroidvania maps do this with ledges and doors. It works for story too, when the obstacle is something a character wants.
- Mark a lock as a lock. An obstacle that looks like a solvable puzzle wastes the player's effort and trust.
- Text is the last resort. Order of preference: shape of the space, consequence, demonstration, a few words.

### Loot

- Sort by job: small, useful, transformative, trophy. A drop that fits none should not exist.
- Use early reliability, middle competition, late transformation.
- **Test:** can players describe their favourite item without a number?
- Protect against bad luck: guaranteed after N tries, tokens, targeted sources, or crafting that arrives later than luck.
- Sorting time is a cost. Track it.
- Never let trading or shopping beat playing.

### Leveling

- Early levels are fast; later ones may slow only if each means more.
- Merge filler levels. Twelve that matter beat sixty that don't.
- Stop where design space ends.
- Start the next form of progress before the cap.
- Prefer diminishing returns to hard walls.
- Respecs should be free early. Scarcity later is a choice about commitment, not a default.

### Economy

- Every source needs a sink that people *want*.
- Watch for one currency that buys everything, which flattens all goals into one.
- Players follow efficiency even when it bores them. Make the fun route the efficient one.
- Inflation late on usually means early sinks stopped mattering.

### Choice and builds

- A choice needs a trade-off, enough information, and consequences visible soon.
- Limited slots create builds without number growth.
- Watch pick rate and win rate together:

| | Wins a lot | Wins rarely |
|---|---|---|
| **Picked a lot** | Probably too strong | A trap, or simply fun |
| **Picked rarely** | Hidden gem: explain it better | Cut or rework |

### Failure and help

- Failing should cost seconds or teach something. Ideally both.
- Leave something behind: knowledge, currency, a line of story, a mark on the world.
- Offer several kinds of help, neutrally named, changeable at any time, with nothing withheld for using them.
- Offer help after signs of struggle, but let players ask first.
- Hints should follow the taught method. A correct step from another method gets players through one room and leaves them lost in the next.
- Give the idea first and the exact step second. If the current attempt can't succeed, say so and say how far to go back.
- Avoid double punishment, where losing makes the next attempt harder.

### Endgame

First give a true ending. Then offer one or more of these:

- **Mastery:** new rules on known content
- **Build chase:** a particular combination
- **Optimisation:** better, larger, cleaner systems
- **Expression:** making something of your own
- **Social:** shared challenge and status
- **Completion:** secrets, records, other endings

Small games need one done well. Live games need several so people can rotate.

### Replay

Four reasons to play again:

1. **It is different:** character, route, random elements
2. **I am different:** knowledge changes what I see
3. **The rules are different:** chosen constraints
4. **It is worth revisiting:** a mood, place or people

The second is cheap and underused. Write early scenes that mean something new once you know the end.

### Resets

People accept resets when:

1. They knew beforehand
2. The loss was small, or they chose it
3. Something carries over
4. The restart is fun and soon different

They resent them when earned things are taken for the designer's convenience.

---

## Phases and pacing

**[Judgment]** Starting points for playtests, not findings.

| Phase | 30–60 min game | 10 h game | 40 h+ game | Player should feel |
|---|---|---|---|---|
| Hook | 1 min | 5 min | 10 min | This is nice to touch |
| First full loop | 4 min | 30 min | 1 h | I see how it works |
| First real choice | 8 min | 1 h | 2–3 h | This is mine |
| First transformation | 25–35% | 25% | 15–20% | Now I can... |
| Rule change | 45–55% | 45–55% | 40–60% | Everything looks different |
| Last new idea | by 75% | by 80% | by 80% | I have what I need |
| Finale | last 10% | last 8% | last 5% | All of it mattered |
| Afterwards | 1 mode | 1–2 modes | 2–4 modes | I choose the challenge |

### Nested goals

At any moment a player should have something about to finish at most of these scales: the next few seconds, this encounter, this session, this week, the whole game. When one completes, another should already be partway along.

### Rhythm patterns

- **Sawtooth:** climb, peak, dip. The default.
- **Two-speed:** tense half, calm half (XCOM's missions and base).
- **Plateau, then break:** let players feel in charge, then change the world (Terraria).
- **Accelerating close:** shorter, quicker beats near the end (Portal's timed puzzles).

---

## Genre notes

**[Judgment]**

- **Puzzle:** the hardest rooms should introduce nothing. Give players several open puzzles at once so that one block doesn't stop them.
- **Platformer and action:** cheap retries; growth in the player; optional hard paths in view.
- **Roguelike or roguelite:** decide how much permanent power is allowed. Too much and early losses are just unpaid work.
- **RPG:** few, meaningful levels; let respecs carry experimentation; plan the last third's threats early.
- **Metroidvania:** every key is also a toy; many connections; something at each dead end.
- **Strategy:** cut busywork as scale grows; end when it's decided.
- **Survival and sandbox:** world changes as milestones; readiness triggers; a soft ending.
- **Life sim and cosy:** overlapping timers; no punishing deadlines; people as progress. Low threat still needs change, or calm becomes dull.
- **Competitive:** strong defaults; sideways unlocks; status as the long tail.
- **Live service:** targeted chases; permanent identity; an honourable place to stop.
- **Horror:** familiarity kills fear, so ration appearances and plan the second half.
- **Short narrative:** one mechanic whose meaning changes is enough.

---

## Failure cases

| Failure | Seen in | Early sign | Fix |
|---|---|---|---|
| Buying beats playing | Diablo III | Most gear comes from trade | Make play the best source |
| The number is the content | Destiny 2, 2025 | Players quote a score, not a memory | Trophies and new options |
| Earned gear expires | Destiny 2, 2020 | People stop investing | Attractive additions, rotating bonuses |
| Snowball | Civilization | Restarts after the opening | End sooner; new kind of contest |
| Difficulty inverts | XCOM: Enemy Unknown | Late missions are routine | New threats, less stacking |
| Too easy to matter | XCOM 2 mid-development | Systems ignored | Raise pressure until they engage |
| A cliff | Factorio science 3 | Many stop at one tier | Split it; plant the tool earlier |
| Two lessons at once | Portal's early rooms | Testers absorb neither | Insert a step |
| Last piece is luck | Monster Hunter: World | Players turn to mods | A guaranteed route |
| Dead experience bar | Baldur's Gate 3 | Side content feels pointless | Later cap or other rewards |
| False ending | Baldur's Gate 3 Act 2 | Long breaks after a climax | Carry an open thread over |
| Same shape again | Space Age prototypes | "Repetitive" in feedback | Rework the structure, not the look |
| Harsh first room | Silksong prototype | Early quits | Add a gentle space |
| Help that judges | Celeste's first wording | Players refuse it | Neutral language, nothing withheld |
| Dry after 20 minutes | Portal before GLaDOS | Attention drifts though puzzles work | A voice, a relationship |

---

## Where the lessons conflict

- **Tools early or spread out?** Early when depth comes from combining (Zelda). Spread out when it comes from adding (Factorio).
- **Show the numbers or hide them?** Show them when choice depends on them (XCOM). Hide small adjustments that only smooth the ride, and accept that they may be found.
- **Many routes or one?** Many for resilience. One while teaching.
- **Reset or keep?** Reset when runs are short and expected. Keep when players have invested in identity.
- **Data or taste?** Data shows where, people explain why.
- **Ending or endless?** An honest ending may cost some players, as Destiny's finale did. It also earns trust. Decide deliberately.
- **Assist or protect the vision?** Celeste shows that both can stand: a clear default, freely bendable.

---

## Worksheets

### One-page brief

```
By the end the player is better at ______ and cares about ______.
The thing they do fifty times is ______. Story happens there by ______.
Depth comes mainly from (adding / combining).
The rule that changes in the middle is ______, and in the story that is when ______.
A stuck player can ______ or ______.
The ending asks them to ______.
Afterwards the new question is ______.
```

### Idea schedule

| Idea | Felt need before it | Meet | Use | Vary | Combine with | Returns |
|---|---|---|---|---|---|---|

### Reward audit

For each reward: which job, which decision it creates, how a player describes it, and what happens if luck never delivers it.

### Simple experience curve

Start from time, not points. Choose how long each level should take, then derive the cost:

```
cost(level) = minutes(level) x expected points per minute at that level
```

Pick minutes per level by hand for the first five. After that, let it grow by 5 to 15% per level, and stop when a level has nothing new to offer. A formula that comes first hides droughts.

### Bad-luck protection

For a drop with chance `p`, the chance of having none after `n` tries is `(1 - p)^n`. At 5%, about 36% of players have nothing after 20 tries, and 8% after 50. Decide what share may be that unlucky, and guarantee the drop at that point.

### Snowball check

If each win adds a fraction `g` to strength, then after `n` wins strength is `(1 + g)^n`. At 10% per win, that is about 2.6 times after 10 wins and 6.7 times after 20. Threat must follow, or gains must flatten.

---

## Testing and measurement

- Start in the first week with something ugly. Portal did.
- Watch silently. Write down what people *believe*, not only what they do.
- If more than one tester sticks at the same place, split the step.
- Log every decision early. Slay the Spire's prototype did.
- Change one thing, and write the expected result first.

Useful measures:

| Measure | Tells you |
|---|---|
| Where the last session ended | Walls, dull stretches, satisfying exits |
| Longest gap between meaningful events | Droughts |
| Attempts per challenge, and variety between them | Learning or banging on a wall |
| Pick rate with win rate | Traps and dominant options |
| Power against challenge per quarter | Snowball or inversion |
| Share using help, and finishing after | Whether help works |
| "What do you want to do next?" | Whether goals are clear |
| "Tell a friend about one moment" | What is really memorable |

Completion figures for context:

- **[Read]** Civilization VI: under 50% finished one game.
- **[Excerpt]** 100 top-rated games from 2023–2024 averaged 38.8%, with only a weak link to length (r = -0.24). Baldur's Gate 3 was at 22.9%.
- **[Excerpt]** In a Steam study, 10% or fewer finished the main game in nearly half the titles measured.

So don't save the best idea for the end, and don't treat leaving as failure.

---

## Psychology, and its limits

- **Needs.** **[Excerpt]** Autonomy, competence and relatedness each [predicted enjoyment and intended future play](https://link.springer.com/content/pdf/10.1007%2Fs11031-006-9051-8.pdf) in a 2006 paper. Later work suggests that this explains healthy play better than problem play.
- **Head starts.** **[Excerpt]** 34% completed a loyalty card with two stamps already filled, against 19% with an equivalent blank one ([summary](https://siliconcanals.com/t-car-wash-loyalty-cards-endowed-progress/)). It was a car wash, not a game.
- **Framing.** **[Read]** WoW's rest bonus and Celeste's Assist Mode show wording changing how the same rule feels.
- **Ownership.** Players defend what they earned, which is why resets need consent.

**An ethical line.** The same knowledge can build compulsion: expiring rewards, streaks, paid randomness, near-misses. They raise return visits without raising enjoyment. A simple test is whether the player would thank you if they knew exactly how it worked. Hades left such systems out and still kept people coming back.

---

## Glossary

- **Core loop:** the cycle players repeat
- **Meta-progression:** gains that persist between runs
- **Gating:** requiring an ability, item or understanding to continue
- **Soft cap:** the point where returns shrink
- **Snowball:** advantage creating more advantage
- **Bad-luck protection (pity):** a guaranteed reward after enough tries
- **Prestige:** choosing to restart for status or bonus
- **New Game Plus:** replaying with some progress kept
- **Respec:** changing past build choices
- **Transformative reward:** one that changes how you play
- **Sideways unlock:** an option that is different, not stronger

---

## Sources

Links sit beside the claims they support. Forty-four pages were read in full. Two could not be opened: RPG Site's Monster Hunter: World interview and a Speedrun.com guide to Resident Evil 4's difficulty rank. Points resting on those are marked Excerpt, or left out.

Worth going to directly:

- [Portal developer commentary](https://theportalwiki.com/wiki/Portal_developer_commentary): the best single source on teaching
- [How Slay the Spire's developers use data](https://gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder)
- [How to design a great metroidvania map](https://pcgamer.com/how-to-design-a-great-metroidvania-map), with Team Cherry
- [Factorio Friday Facts 275](https://factorio.com/blog/post/fff-275) and [373](https://factorio.com/blog/post/fff-373)
- [Diablo III's leads on their mistakes](https://www.pcgamer.com/diablo-iii-interview-lead-designers-reflect-on-their-mistakes-look-ahead-to-reaper-of-souls)
- [Firaxis on unfinished games](https://www.gamedeveloper.com/design/firaxis-big-swing-with-civilization-vii-convincing-players-to-actually-finish-their-games)
- [Strategy designers on endgames](https://www.pcgamesn.com/civilization-vi/strategy-game-endgame-design)
- [Hades and accessibility](https://www.vice.com/en/article/how-hades-made-a-genre-known-for-being-impossibly-hard-accessible)
- [Celeste's Assist Mode](https://www.vice.com/en/article/celeste-difficulty-assist-mode) and [how its wording changed](https://www.vice.com/en/article/celeste-assist-mode-change-and-accessibility)

Not read, but likely valuable: GDC talks on Slay the Spire (2019), Designing Celeste (2017), Diablo III's "Against the Burning Hells" (2015), and Breath of the Wild (2017).
