---
title: Gamifying Cheating
date: 2026-05-23
displayDate: May 2026
category: Hybrid Game Design
description: A physical-digital card game where you play real cards against Victor, a computer opponent that watches through a webcam and enforces the rules with a YOLO model. Cheating isn't only allowed, it's the point.
status: Prototype
cover: ./cover.webp
coverAlt: A desk with a green felt board holding two playing cards under a webcam, in front of a monitor showing the game window with Victor's card, the player's card and the result of the round.
background: ./background.webp
backgroundPosition: center
skills:
  - Python
  - OpenCV
  - YOLO (Ultralytics)
  - Training a detection model
  - Game design
  - Physical prototyping
  - Playtesting
links:
  - label: The code on GitLab
    url: https://gitlab.com/cm10g24/gamifying-cheating
featured: false
draft: false
---

## Overview

Gamifying Cheating is a card game played with real cards on a felt board against Victor, a computer opponent that watches the table through a webcam. Victor follows the rules exactly. You don't have to. You can hide cards, reuse them, or confuse the camera, and Victor only catches what it can see.

I made it for the Interactivity and Play module (ARTD2144) at Winchester School of Art, around one question:

> How much can a player break or manipulate a system before the system notices?

## The idea

I started by comparing physical and digital games. In physical games, players agree the rules and bend them all the time: money on Free Parking in Monopoly, stacking Draw 2s in Uno, a Dungeon Master changing a rule to suit the table. In digital games, the code enforces the rules, and changing them means modding or hacking. I wanted to put a physical game under digital enforcement and invite the player to cheat.

That ties into Johan Huizinga's "magic circle", the space of agreed rules that play happens inside, and Mary Flanagan's idea of critical play, where games question the systems and authority around them. Here, cheating isn't a failure of play. It's how the player tests the machine.

I considered a fully digital card game, cards marked with QR codes and a camera-watched tabletop game. The hybrid won, because a computer that can only partly see what the player's hands are doing creates exactly the tension I was after.

![My early mock-up of the screen and play space, with Victor's lives on the left and the player's on the right](./concept-mockup.webp)
![The suit advantage: hearts beat diamonds, diamonds beat clubs, clubs beat hearts, and spades beat them all](./suit-advantage.webp)

## How it plays

You and Victor each start with three lives. Every round has five phases:

1. **Draw** three real cards from the deck.
2. **Victor chooses** a hidden card from those that haven't been played yet.
3. **Play** a card from your hand into the play zone.
4. **Compare** the two cards. Hearts beat diamonds, diamonds beat clubs, clubs beat hearts, and spades beat every other suit. If the suits match, the higher card wins. The loser loses a life.
5. **Discard** both cards.

Play a card that's already been discarded, or the same card as Victor, and you're caught cheating and lose a life instead. The first to lose all three lives loses the game.

The rules are simple on purpose. They're quick to learn but still make some cards worth having, which gives players a reason to cheat.

![My how-to-play guide: setting up the board and the goal of each round](./rules-1.webp)
![How a round plays out, from drawing three cards to Victor's hidden card](./rules-2.webp)

## The board

I built the play space from a corkboard covered in green felt, which gives the game a casino feel and makes the cards stand out clearly for the camera. I marked three zones on it in marker pen, **Discard**, **Play** and **Deck**, inspired by the zones on a Yu-Gi-Oh! playmat. The zones guide players, and the board itself invites cheating: there's room to hide, tilt and slide cards around.

![Cutting the felt for the corkboard](./build-felt.webp)
![Trying cards on the board](./build-board.webp)
![The finished board, with Discard, Play and Deck zones](./build-zones.webp)

## Teaching the computer to see cards

To recognise cards, I trained a YOLO object detection model using Edje Electronics' Google Colab notebook, which walks through labelling images, training a model and running it on a webcam. I trained YOLO11s for 60 epochs on 640-pixel images. By the end it scored 0.84 mAP50 on its validation photos, and 0.90 at its best epoch.

The first prototype was only a detection test, written in Python with OpenCV and Ultralytics: point the webcam at a card and draw a box with the card's name and how confident the model is. It worked, but it struggled with cards that were shuffled, moving fast or at odd angles. At first I saw that as a technical problem. Later I realised those weaknesses were what players would exploit.

![The first detection test: a 3 of spades, read as the 3 of clubs at 44% confidence](./detect-first.webp)
![The trained model checking its own validation photos. It gets most right, but reads a 4 of diamonds as a 6 and misses a 7 of hearts](./detect-validation.webp)

## The game

The second prototype added the whole game: phases, lives, card comparison, discard tracking and cheat detection, all drawn over the live camera feed. The left half of the picture is the discard zone and the right half is the play zone. When you confirm your card, the game takes the most confident card it can see on the right, then checks it against everything already discarded:

```python
chosen_card = right_card["name"]

if chosen_card in discarded_cards:
    player_lives -= 1
    player_card = chosen_card
    result_text = f"Cheating! {chosen_card} was already discarded."
    phase = "RESULT"
    print(result_text)
    continue

if chosen_card == computer_card:
    player_lives -= 1
    player_card = chosen_card
    result_text = f"Cheating! You matched Victor's card."
    phase = "RESULT"
    print(result_text)
    continue
```

Some of the biggest changes were things I took out:

- **The computer drawing cards.** In earlier versions it handled too much, so the game felt like a normal digital card game. Now you draw real cards yourself, which makes the physical side matter and gives you more chances to cheat.
- **Showing your hand on screen.** It made the game less physical, so the real cards stayed the main thing.
- **QR codes on the cards.** They made recognition more reliable, but also made the cards feel unnatural and cheating almost impossible. They gave the computer too much control.

![Choosing a card: the king of diamonds is in the play zone, though the model reads it as the jack of spades (JS)](./game-player.webp)
![A card played face down: "No card in play zone"](./game-hidden.webp)
![Caught reusing a card: the same king of diamonds, still read as JS, has already been played](./game-cheating.webp)
![The discard phase, with the round's cards moving to the pile](./game-discard.webp)

## Playtesting

I tested the game with people who weren't involved in making it, through observation, think-aloud sessions, gameplay recordings, notes and a chat after each game. I told them the cards were tracked by a camera, but not that cheating was encouraged, to see whether they'd test the system on their own.

They did, straight away. Players reused discarded cards, hid cards from the camera, moved cards quickly, drew extra cards and tried fake or damaged ones. Several described it as trying to outsmart "a digital referee".

Players got more involved once they found the system could fail, and treated its mistakes as opportunities. But when it failed too often, the game turned frustrating and they stopped trusting it. The camera had to be reliable most of the time and beatable some of the time.

Testing led to clearer phase instructions, larger prompts on screen, better-marked zones, a simpler flow and more focus on cheating as the main experience.

![A playtest at the board](./playtest.webp)
![A hand-drawn ace of spades, accepted as the real card](./test-drawn-ace.webp)
![A torn queen of diamonds is read correctly, but the half next to it passes for the ace of spades](./test-torn-queen.webp)
![A folded ten of clubs, still recognised](./test-folded.webp)

## Looking back

The prototype runs a complete loop and shows that cheating can be a real mechanic, and that imperfect computer vision can be used creatively instead of being treated only as a weakness.

The main limitation is reliability: lighting, card angle and camera position all affect what the model sees. The card game itself is also thinner than the cheating, since most players cared more about beating the camera than playing well. Next time I'd make the card mechanics deeper while keeping cheating at the centre, use a fixed overhead camera with better lighting, and make getting caught more dramatic, with sound, animation or a harsher punishment.

The biggest lesson was that an imperfect system can be playful, but it still has to be reliable enough to feel intentional.

## See the code

[View the code](https://gitlab.com/cm10g24/gamifying-cheating)

The repository has the game, both prototypes, the trained model and its training results. Its README explains how to run it with a webcam and a deck of cards.
