---
title: Sky Skater
date: 2024-05-24
displayDate: May 2024
category: Game Development
description: A Game Boy-style 2D platformer about a fallen angel climbing back to the sky. Collect feathers and spend them to summon cloud platforms under your feet, across six levels that each teach one new idea.
status: Prototype
cover: ./cover.webp
coverAlt: Sky Skater gameplay. A small grey block character stands on a white cloud above a row of spikes, with a feather resting on a floating block nearby. The score reads 1700 and one life is left.
background: ./background.webp
backgroundPosition: center
skills:
  - Unity
  - C#
  - Pixel art
  - Level design
  - Tilemaps
  - Cinemachine
  - Game design documents
featured: false
draft: false
---

## Overview

Sky Skater is a 2D platformer I made at college. You play as Kiya, a fallen angel who lost her feathers when she fell from heaven, and climb back up through the skies to win them back. It's aimed at players aged 11 to 16, with simple controls: A and D to move, W to jump and Space to make a cloud.

The demo has six short levels, each introducing one new idea before the last one tests them all together.

https://www.youtube.com/watch?v=TPgUEx-NiRQ

## Feathers and clouds

The twist is the feather. Pick one up and you can spend it to summon a cloud platform right under your feet, to cross a gap that's too wide or reach a ledge that's too high. Each cloud lasts three seconds, then disappears and the feather it used comes back, ready to collect again. Collecting a feather sets off a small burst of particles and leaves an outline where it was. Feathers are limited, so they make you plan each climb rather than just jump.

When you're carrying at least one feather, Kiya grows a wing and leaves a trail behind her, and the trail gets longer the more feathers she holds. That way you can always tell whether a cloud is available without looking away from her.

The idea was shaped by feedback on my design document:

- **No double jump.** One classmate suggested a double jump or extra feathers. I turned down the double jump, because it would make the clouds pointless, and planned more feathers instead.
- **Spikes and one-way platforms.** Another suggested both, to make movement more precise and paths more of a puzzle. I added them.

## Six levels

All six levels are rooms in one connected world. Each room has its own checkpoint and its own camera, which follows Kiya smoothly and stops at the room's edges.

![The whole demo, from the first level at the bottom left to the open area at the top right](./level-map.webp)

1. **Jumping**, with no hazards at all, so players can get used to the controls.
2. **One-way platforms.** The level forces you to jump up through one from below, then shows ordinary platforms beside it, so you learn which tiles do what.
3. **Spikes and the first feather.** Spikes send you back to the last checkpoint, and the only way out is up, so you learn that a cloud adds height to a jump.
4. **Distance.** A safe place to practise using clouds to stretch a jump across a gap.
5. **Everything together.** Two feathers, long jumps and extra height, all over a pit of spikes. This is the level I blocked out in the design document.
6. **The end of the demo,** an open area to play around in.

![The Level 5 blockout from my design document](./level-5-blockout.webp)
![Level 5 built in Unity](./level-5-built.webp)

## Pixel art

Everything in the game is custom: over 50 sprites in a Game Boy-style palette of four tones (black, white and two greys), set against a blue sky. Kiya is a simple shaded block so she stays easy to see.

- **The tileset** has 48 tiles, enough that every edge and corner joins up cleanly, so levels look consistent whatever shape I build.
- **Kiya** has a run cycle, plus a separate flapping wing that appears when she's carrying a feather.
- **Pick-ups and hazards:** the feather (and the outline it leaves once collected), coins and spikes.

![The tileset: 48 tiles for platforms, walls, clouds and one-way platforms](./art-tileset.webp)
![Kiya's run cycle and wing flap, then the feather, a collected feather, a coin and a spike](./art-sprites.webp)
![A palette test in blue and white that didn't make it into the game](./art-palette-test.webp)

## Building it

I built it in Unity with the levels painted on Tilemaps. Kiya runs on a Rigidbody2D, and a short box cast under her feet checks whether she's on the ground before she can jump. She has three lives. Spikes cost a life and send her back to the room's checkpoint, and losing the last one restarts the game. Each coin adds 100 to the score.

Collected feathers go into a queue on the player. Pressing Space takes the oldest one, spawns a cloud under Kiya's feet and hands that feather to the cloud:

```csharp
List<Feather> feather_list = new List<Feather>();

public void add_feather(Feather feather)
{
    feather_list.Add(feather);
}

public void make_cloud()
{
    GameObject cloud_instance = Instantiate(Cloud, transform.position + spawnPosition, transform.rotation);
    cloud_instance.GetComponent<CloudDespawn>().feather = feather_list[0];
    feather_list.RemoveAt(0);
}

void Update()
{
    if (Input.GetKeyDown(KeyCode.Space) && feather_list.Count > 0)
    {
        make_cloud();
    }

    //wings on and off
    if (feather_list.Count > 0)
    {
        Wing.active= true;
        trail.emitting= true;
    }
    else
    {
        Wing.SetActive(false);
        trail.emitting= false;
    }
}
```

The cloud waits out its time, switches its feather back on so it can be collected again, and removes itself:

```csharp
private IEnumerator SpawnTime()
{
    yield return new WaitForSeconds(DespawnTime);
    GC.clouds = GC.clouds - 1;
    feather.GetComponent<Feather>().FeatherOn = true;

    Object.Destroy(this.gameObject);
}
```

Each room has a trigger that saves its checkpoint and switches on its own Cinemachine camera while Kiya is inside:

```csharp
private void OnTriggerEnter2D(Collider2D other)
{
    if (other.CompareTag("Player"))
    {
        CS.CheckpointUpdate(Checkpoint.position);
    }
    if (other.CompareTag("Player") && !other.isTrigger)
    {
        virtalCam.SetActive(true);
    }
}

private void OnTriggerExit2D(Collider2D other)
{
    if (other.CompareTag("Player") && !other.isTrigger)
    {
        virtalCam.SetActive(false);
    }
}
```

## Looking back

I'm especially happy with how the jumping feels: responsive and smooth, with the camera keeping everything in view. Playtesters picked out both.

Their main complaint was the feathers. A collected feather doesn't vanish but turns into a pale outline, so players weren't sure whether they'd picked it up. Making that clearer would be my first fix.

I also ran out of time for two things I'd planned. Palette swaps would have let players pick a more colourful look, which would suit a younger audience, and retro music and sound effects would have added to the Game Boy charm.

## Download

[Download Sky Skater for Windows](./sky-skater-windows.zip)

This is the six-level demo for 64-bit Windows. Unzip the folder and run `Sky Skater.exe`. The game isn't signed, so Windows may warn you before it opens: choose *More info*, then *Run anyway*. Use A and D to move, W to jump and Space to make a cloud.
