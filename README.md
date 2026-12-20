# SCCT Campaign VR

**Play the single-player campaign of *Splinter Cell: Chaos Theory* (2005) in VR, with your own hands.**

This is a native PC VR mod, not a flat screen in a headset. The world is rendered once per eye, you see through Sam's
eyes, you have his body and arms, and the gun fires where your hand points it. No motion-controller mouse emulation.

> **Status: in development, no download yet.** Everything in "What works" runs today on a real headset. Watch the
> repository (Watch → Custom → Releases) to hear about the first alpha.

## What works

**See**
- True stereo: both eyes rendered every frame, with full head rotation and position (6DoF)
- First person with a visible full body; Sam's arms follow your hands
- Room-scale: step or lean in your room and Sam moves with you, with collision
- Night, thermal and electromagnetic vision, shared with the screens on your arms

**Fight and sneak**
- Holsters on your body: pistol at the hip, SC-20K over the shoulder. Reach, grip, draw
- Two-handed rifle; swap its attachment and launcher ammo with your left hand
- Iron sights on the pistol that line up with where the bullet goes
- Frag, flash and smoke grenades on your chest: take one and throw it
- A knife you draw from your chest, and real punches
- Pick up bottles and cans and throw them to distract guards
- Analog movement: how far you push the stick is how much noise you make

**Use your gear**
- Pull your goggles down with your hand to switch vision modes
- A screen on your forearm for the OPSAT, the map, sticky cameras, the optic cable and laptops. Press it with your finger
- Menus on a large screen with a laser pointer

## In progress

- Climbing with your hands: ladders and ledges
- Pipes, rappel and zip lines by hand
- Opening doors by hand, grabbing guards by hand
- A physical scope for the rifle
- In-headset settings menu, left-handed mode

## Requirements

- Windows 10 or 11 and the **Steam** version of *Splinter Cell: Chaos Theory*. You need your own copy; no game files are
  included.
- A PC VR headset with Touch-style controllers and an OpenXR runtime that supports 32-bit apps.
- Tested on: Meta Quest 3 with Virtual Desktop (VDXR), RTX 4070 Ti SUPER. Other setups are untested so far. If you would
  like to help test one, open an issue.

## How it works

One `d3d9.dll` placed next to the game, plus the OpenXR loader. It hooks the game's Unreal Engine 2.5 code in memory and
presents through OpenXR. No game file is modified: delete the mod's files and the game is as it was.

Single player only.

## FAQ

**Does it work with Versus or co-op?** No. For Versus there is another project,
[SCCT Versus VR](https://github.com/damian3k/scct-versus-vr) by damian3k.

**Which versions of the game?** Only the Steam release has been tested.

**When can I play it?** No date yet. The trailer comes first, then a download on a mod site.

**Will it cost anything?** No. It is and will stay free.

**Is the source code available?** No, the mod is closed source for now. This repository is its home page: news, downloads and
issues.

## Credits

- Mod by **stefan0704**, developed with the help of AI (Claude Code).
- [SCCT Versus VR](https://github.com/damian3k/scct-versus-vr) by damian3k, which showed that this engine could be taken
  to OpenXR. It was studied as a reference; no code from it is used.
- OpenXR loader and headers: Khronos Group, Apache-2.0.

## Legal

Unofficial, free fan project, not affiliated with or endorsed by Ubisoft. *Tom Clancy's Splinter Cell* and
*Chaos Theory* are trademarks of Ubisoft Entertainment. No game code or assets are distributed here.
