---
title: Dark Souls TTRPG
date: 2026-07-01
displayDate: July 2026 – ongoing
category: Game and Systems Design
description: A passion project turning Dark Souls into a turn-based tabletop RPG, where every attribute point matters, stamina drives every action and armour is a second health bar. The rules are in Obsidian and the numbers come from a spreadsheet built on the games' own stats.
status: In Development
cover: ./cover.webp
coverAlt: "A dark cover with a glowing ember in one corner. On the left, \"Dark Souls, Tabletop RPG\" in serif capitals. On the right, a Knight's level-one character sheet: nine attributes with their values, and diamond pips that fill in for every six points."
background: ./background.webp
backgroundPosition: center bottom
backgroundOverlay: 0.75
skills:
  - Game design
  - Systems design
  - Tabletop RPG design
  - Balancing
  - Spreadsheets
  - Obsidian
featured: false
draft: false
---

> **Work in progress.** A passion project rather than coursework, started in July 2026. Nothing here is set in stone yet.

## Overview

I'm converting Dark Souls into a turn-based tabletop RPG. The aim is a game that feels like the Souls series at the table: a small pool of health, stamina spent on every swing and dodge, heavy armour that slows you down, and weapons that grow with the stats you invest in.

I also want it to be more reactive than most tabletop RPGs. Stamina isn't only for your own turn: you also spend it dodging and blocking when enemies attack.

Most of all, I want stats to mean something. In a system like D&D, an attribute usually needs two points before its modifier goes up, so half your increases do nothing on their own. Here every point counts the moment you spend it.

I write the rules in Obsidian, one note per system, and work the numbers out in a spreadsheet. Once the rules are settled and playtested, I'd like to turn them into a proper rulebook, then build the game as a system for Foundry VTT.

## Attributes where every point counts

Characters have the nine attributes from the games. Each level-up adds 1 point, up to 30 (items and spells can push an attribute higher). Each point adds directly to something, and every 6 points is a **tier** (0 to 5) that unlocks a bigger bonus:

| Attribute | Every point | Every tier (6 points) |
| --- | --- | --- |
| Vigor | +1 Health (3 + Vigor) | +3 Health |
| Attunement | +1 Focus for spells and weapon arts (3 + Attunement) | +2 spell slots |
| Endurance | +1 resistance (3 + Endurance) | +1 Stamina (10 + tier) |
| Vitality | +1 equip load (3 + Vitality) | +1 Evasion |
| Strength, Dexterity | Weapon requirements and skill checks | More damage from weapons that scale with it |
| Intelligence, Faith | Weapon and spell requirements, skill checks | More damage from weapons and spells that scale with it |
| Luck | Better item discovery | More status build-up, better item discovery, +1 to skill checks |

Skill checks are an attribute plus a d10. To set the difficulties, I worked out the average roll for a character at each tier (9, 15, 21, 27 and 33) and built the bands around them: Easy up to 12, Medium 13 to 18, Hard 19 to 24, Very Hard 25 to 30, and Impossible above that. A check that's Hard for most characters is routine for someone who has specialised.

Characters start from one of ten classes based on the games' starting classes, each with 54 points spread across the attributes:

| Class | Vgr | Att | End | Vit | Str | Dex | Int | Fth | Lck |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Knight | 7 | 5 | 6 | 11 | 8 | 7 | 4 | 4 | 2 |
| Mercenary | 6 | 8 | 6 | 5 | 5 | 12 | 5 | 3 | 4 |
| Warrior | 10 | 2 | 7 | 6 | 12 | 4 | 3 | 4 | 6 |
| Herald | 7 | 5 | 4 | 7 | 8 | 6 | 3 | 8 | 6 |
| Thief | 5 | 7 | 6 | 4 | 4 | 9 | 6 | 3 | 10 |
| Assassin | 5 | 9 | 6 | 5 | 5 | 9 | 6 | 3 | 6 |
| Sorcerer | 4 | 12 | 4 | 3 | 3 | 8 | 12 | 1 | 7 |
| Pyromancer | 6 | 7 | 5 | 3 | 7 | 4 | 10 | 10 | 2 |
| Cleric | 5 | 10 | 4 | 4 | 8 | 3 | 1 | 12 | 7 |
| Deprived | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 |

Each class starts with gear that suits it: the Knight a longsword and knight's shield, the Mercenary two scimitars, the Warrior a battle axe and round shield, the Herald a spear, kite shield, talisman and a healing spell, the Thief a bandit's knife and shortbow, the Assassin an estoc, target shield and a fall-control spell, the Sorcerer a staff and dagger, and the Pyromancer a hand axe and pyromancy glove. The Cleric's and Deprived's descriptions and gear are still to come.

Players can also build a custom class from the same 54 points, with at least 1 and at most 15 in each attribute.

## Combat runs on stamina

Initiative depends on how much you're carrying: a d12 with a light load, a d8 with medium and a d4 with heavy, plus Vitality. In a boss fight, the boss takes a turn after every player's turn.

On your turn you can move (35, 30 or 25 feet depending on load) and spend as much stamina as you like:

- **Attack:** pay the weapon's stamina cost and roll a d10 plus your Strength or Dexterity tier against the target's evasion. If you hit, you deal the weapon's damage dice plus its scaling bonus.
- **Heavy attack:** costs 1 more stamina and lands next turn, or immediately for extra stamina. It deals the weapon's maximum damage plus another die, which also hits the target's stamina.
- **Dodge:** when attacked, pay stamina (more under a heavier load) for +3 evasion and step one space.
- **Block, switch stance, swap weapon and use an item:** cheap actions that cost 1 stamina each. Using an item is free if you haven't spent any stamina yet that turn.
- **Cast a spell** for its Focus cost, or **use a weapon art** for stamina plus Focus. Focus is the system's version of FP.

You regain half your stamina at the start of each turn. As long as you have some stamina left, you can overspend into negative, but if you start a turn at 0 or below you only get a quarter back. Going all in now costs you next turn.

**Armour is a second health bar.** Physical damage comes off your armour first, and only once it's gone does it reach your health. Armour comes back after combat, and half of it returns if you get through a turn without losing health. Resistances cut magic, dark, fire and lightning damage (always to a minimum of 1), and poise reduces stamina damage.

Status effects build up until your resistance runs out. Bleed then deals 2d10 damage straight past armour. Poison deals 1d6 a turn, and it only ends when you roll a number you've already rolled, so nobody knows quite how long it will last.

## Weapons, scaling and upgrades

Weapons grow with your stats through **scaling**. Each scaling grade has a value (S 4, A 3, B 2, C 1), multiplied by the tier of the matching attribute:

| Stat tier | S | A | B | C |
| --- | --- | --- | --- | --- |
| Tier 5 (30) | 20 | 15 | 10 | 5 |
| Tier 4 (24) | 16 | 12 | 8 | 4 |
| Tier 3 (18) | 12 | 9 | 6 | 3 |
| Tier 2 (12) | 8 | 6 | 4 | 2 |
| Tier 1 (6) | 4 | 3 | 2 | 1 |

A weapon with two damage types scales each one separately: Strength and Dexterity add physical damage, Intelligence and Faith add magic and fire, Faith adds lightning, and Luck adds poison and bleed.

**Upgrading adds a damage die.** A 1d4 dagger becomes 2d4 at +1, all the way to 5d4 at +4, using a shard, large shard, chunk and slab for each step. Unique boss weapons use twinkling titanite instead and stop at +3. Twelve gems shift a weapon's scaling or add an element, like the games' infusions: a Sharp Gem favours Dexterity, a Chaos Gem trades everything else for Intelligence, Faith and fire.

Each weapon type also has a keyword that gives it a personality:

| Weapon type | Keyword |
| --- | --- |
| Daggers | Critical hits deal maximum damage plus 1d4 |
| Spears and pikes | Reach of two spaces, and can attack and block together for less stamina |
| Axes and greataxes | Ignore 2 (or 4) points of block |
| Hammers and great hammers | Every hit also deals stamina damage |
| Whips | Can't be parried |
| Greatbows | Slow to load, but push the target back 15 feet |

To balance light weapons against heavy ones, I compared their total damage over a full bar of stamina. Fully upgraded, a weapon on d4s gets seven swings and one on d12s gets three, but every weapon class averages between about 80 and 100 damage over a full stamina bar. Bigger weapons don't deal more over a fight. They're swingier, and they hit hardest in a single blow.

## Armour and carrying weight

There are 94 armour sets, converted from the chest pieces in Dark Souls 3. Each set has an armour value, magic, elemental and status resistance, poise and a weight:

| Armour set | Armour | Magic | Elemental | Status | Poise | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| Sorcerer Robe | 0 | 4 | 4 | 2 | 0 | 0 (light) |
| Leather Armor | 2 | 0 | 0 | 3 | 1 | 1 (light) |
| Knight Armor | 7 | 0 | 0 | 2 | 2 | 7 (medium) |
| Black Knight Armor | 9 | 3 | 3 | 2 | 3 | 9 (heavy) |
| Havel's Armor | 13 | 5 | 6 | 5 | 5 | 18 (very heavy) |

Everything you equip counts towards your equip load (3 + Vitality), and the share of it you're using sets your load:

| Load | Equip load used | Evasion | Dodge cost | Movement |
| --- | --- | --- | --- | --- |
| Light | Up to 50% | +0 | 2 | 35 feet |
| Medium | 51 to 75% | −1 | 3 | 30 feet |
| Heavy | 76 to 100% | −3 | 4 | 25 feet |

Robes keep you fast and evasive. Heavy plate soaks up hits but makes every dodge expensive.

## From the games to the table

Rather than invent numbers from scratch, I started from the games' own stats and converted them in a spreadsheet:

- **Armour** comes from the Dark Souls 3 chest pieces: I scaled the absorption values down and subtracted a baseline so the weakest sets start at 0.
- **Shields** are the games' block and absorption values divided by 10.
- **Weapon requirements** are the games' requirements multiplied by 0.6, so a stat of 50 in the games lines up with this system's 30.
- **Classes** keep each starting class's shape, rebalanced to 54 points. I also compared each class's stats with its starting weapon's requirements.
- **Levelling** follows a soul cost curve like the games': each level costs 50 souls more than the last, plus 5%. Level 2 costs 100 souls, and level 30 about 3,300.
- **Health** is charted for every Vigor from 1 to 30, to check the jump at each tier.

## What's next

- Fill in the weapons table. The format is ready, but the weapons still need converting.
- Finish the rules that are still empty: parrying, spells, feats (Stealth and Athletics are started) and item discovery.
- Settle a rock-paper-scissors balance between builds: Dexterity beats magic, magic beats Strength, and Strength beats Dexterity.
- Playtest, adjust, and write it up as a rulebook.
- Build it as a game system for Foundry VTT.
