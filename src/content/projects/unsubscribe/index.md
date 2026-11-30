---
title: Unsubscribe
date: 2026-11-06
displayDate: Autumn 2026 – ongoing
category: Game Development
description: A satirical, time-pressured multitasking game about escaping deliberately frustrating subscriptions so you can pay your rent. Deceptive websites, phone menus and paper cancellation forms turn real dark patterns into gameplay. Work in progress.
status: In Development
cover: ./cover.webp
coverAlt: My overview sheet for Unsubscribe, hand-drawn in marker. The pitch at the top, a five-step game loop drawn as a circle, and a sketch of the player's desk with a computer, phone and letters.
background: ./background.webp
backgroundPosition: center
skills:
  - Unity
  - Game design
  - Storyboarding
  - Sketching
  - Dark-pattern research
featured: true
draft: false
---

> **Work in progress.** This page follows the project as it develops. Last updated after my week 7 presentation in November 2026.

## Overview

*Unsubscribe* is a time-pressured multitasking game where you escape deliberately frustrating subscription services so you can afford your rent. You navigate deceptive websites, automated phone systems and paper cancellation forms while the number of subscriptions keeps growing.

Each day you survive brings new risks and rewards, tempting you to take on more subscriptions, until the systems built to keep you subscribed finally overwhelm you.

It's my third-year project, and it's still early: so far there are sketches, a game loop and a first Unity prototype.

## The question

> Can a game turn manipulative design practices into entertaining mechanics while encouraging players to question their everyday digital experiences?

I believe interactive experiences can show the effects of manipulative design better than explaining them, because the player has to deal with the systems themselves.

## Why subscriptions

Subscription services can use manipulative interface design and unnecessary friction to stop people cancelling. One real cancellation screen I collected leads with an early termination fee and a list of what you'll lose. Unsubscribe is a satirical roguelike that turns tricks like these into mechanics.

It's aimed at players who enjoy fast multitasking, a challenge and satire, especially anyone who has fought a cancellation page. I want the game to be fun in its own right rather than a lesson. If manipulation is part of the gameplay, players should start to recognise and question it from their own experience.

## The game loop

1. **Start the day** with a list of active subscriptions and a deadline.
2. **Cancel subscriptions** by multitasking between the computer, the phone and letters, getting past the dark patterns in each.
3. **Beat the clock**: cancel enough before time runs out.
4. **Pay the rent** with whatever money is left after the charges.
5. **Risk and reward**: buy upgrades that earn more money but bring more subscriptions.

In the storyboard, a good day ends with a screen showing how much you saved. Then you pick one power, each with a catch, like double the money but hidden passwords, or half the money but shorter passwords. Then the next rent bill arrives.

![My overview sheet: the pitch, the game loop and the desk layout](./sketch-overview.webp)
![The storyboard, from "rent is due" to picking a power](./sketch-storyboard.webp)

## Three ways to cancel

You sit at a desk with a computer in front, a phone on one side and letters on the other. Each one hides a different kind of friction:

- **The computer.** Tabs switch between different subscription sites. Flavour text and images make them feel like real websites and sometimes hide hints to the password. Checkboxes are worded to confuse, so not every box should be ticked ("Don't unsubscribe"), and the password is a sequence of arrow keys. My sketched example, *Add-OH-Bee*, has boxes for Unsub, Unsub and Resub.
- **The phone.** You dial the number from the website, wait on hold for 3 to 20 seconds and may need to pick menu options to reach the right place. Then you're given a code to enter on the phone or the website.
- **Letters.** You trace the words between the lines, write the postcode and stamp the letter.

Some cancellations combine stations, such as a code from the phone typed into the website.

![The desk layout, with the phone, computer, envelope, paper and pen around the player's chair](./sketch-layout.webp)
![A website, with tabs, flavour text, confusing checkboxes and an arrow-key password](./sketch-website.webp)
![Notes on the computer and the Add-OH-Bee cancel page](./sketch-pc.webp)
![The phone: dial, hold, pick options, get a code](./sketch-phone.webp)
![The letter: trace the words, add the postcode, stamp it](./sketch-letter.webp)

## Prototypes

I haven't settled the final form yet. It could be a 3D video game, an interactive web experience or a physical tabletop piece, and I'm testing whether a hybrid of digital and physical could work.

The first Unity prototype blocks out the desk to try camera movement and to see what a fully digital version could look like. The camera turns between the phone and letter tray and the computer. The computer's screen is still blank. Next I want to show working websites on it, using Render Textures and materials, so I learn what's technically possible before building further.

![My first Unity prototype: the camera turns between the phone and letter tray and the computer](./prototype.mp4)

The second prototype will use an Arduino with a 4×4 keypad as the game's phone, to learn how physical inputs could talk to the game. Once that works, I'd like to design a more realistic phone housing and possibly 3D print it.

## Open questions

The most promising part so far is turning frustrating cancellations into chaotic, fun multitasking, with real risk and reward. What I'm still unsure about:

- How to balance frustration with enjoyment, so the game is annoying in the right way.
- Whether players will recognise the dark patterns being explored.
- Whether it becomes more satirical, more strategic or more educational. That depends on feedback and playtesting.
