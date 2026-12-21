# Splinter Cell Chaos Theory VR

**The *Splinter Cell: Chaos Theory* campaign in VR, played with your own hands.**

<a href="https://stefan0704.github.io/SplinterCellChaosTheoryVR/"><img src="img/visions.webp" width="100%" alt="Splinter Cell Chaos Theory VR. A dark stone room with one lamp. It looks empty. Night vision comes down over it and a guard is standing in a doorway. Then thermal vision, where his heat stands out, and electromagnetic vision."></a>

<p align="center">
  <a href="https://stefan0704.github.io/SplinterCellChaosTheoryVR/"><b>Website</b></a> ·
  <a href="https://stefan0704.github.io/SplinterCellChaosTheoryVR/es/"><b>Web en español</b></a> ·
  <a href="#what-works">What works</a> ·
  <a href="#in-progress">In progress</a> ·
  <a href="#requirements">Requirements</a> ·
  <a href="#faq">FAQ</a>
</p>

This is a native PC VR mod, not a flat screen in a headset. The world is rendered once per eye, you see through Sam's
eyes, you have his body and arms, and the gun fires where your hand points it. No motion-controller mouse emulation.

> **Status: in development, no download yet.** Everything in "What works" runs today on a real headset. Watch the
> repository (Watch → Custom → Releases) to hear about the first alpha.

https://github.com/user-attachments/assets/1c2b31bc-68cb-42af-9940-fd2194017c24

<p align="center">One minute of the first mission. <b><a href="https://youtu.be/EhYKCkojESA">Watch it in 1080p on YouTube</a></b></p>

Every picture here was taken in the game, with the mod running. You can try the goggles yourself on the [website](https://stefan0704.github.io/SplinterCellChaosTheoryVR/).

<table>
  <tr>
    <td width="50%"><img src="img/lean-dark.webp" alt="Your hand on a wall as you lean out. Past the corner, a guard stands in a room lit by fire."><br><b>Lean past the corner.</b> Step or lean in your room and Sam moves with you.</td>
    <td width="50%"><img src="img/screen-dark.webp" alt="The screen strapped to your left forearm shows a camera view of a pair of boots."><br><b>Press the screen on your arm.</b> Map, cameras and OPSAT.</td>
  </tr>
  <tr>
    <td><img src="img/throw-dark.webp" alt="Your raised hand holds a glass bottle, ready to throw it down a dark passage."><br><b>Throw a bottle the other way.</b> Bottles and cans distract guards.</td>
    <td><img src="img/lean-thermal.webp" alt="The same corner in thermal vision: your hand and the guard glow."><br><b>The same corner in thermal.</b> Pull the goggles down with your hand.</td>
  </tr>
</table>

<img src="img/sneak-thermal.webp" width="100%" alt="Thermal vision inside a tent: a guard with his back to you glows red, and your open hand is right behind him.">

<p align="center"><b>Get this close.</b> How far you push the stick is how much noise you make.</p>

## What works

**See**
- True stereo: both eyes rendered every frame, with full head rotation and position (6DoF)
- First person with a visible full body; Sam's arms follow your hands
- Sam's own hands and fingers grip every weapon, grenade and object
- Room-scale: step or lean in your room and Sam moves with you, with collision
- Night, thermal and electromagnetic vision, shared with the screens on your arms

**Fight and sneak**
- Holsters on your body: pistol at the hip, SC-20K over the shoulder. Reach, grip, draw
- Two-handed rifle; swap its attachment and launcher ammo with your left hand
- Iron sights on the pistol that line up with where the bullet goes
- Frag, flash and smoke grenades on your chest: take one and throw it with your arm, or put it back
- A knife you draw from your chest and flip in your hand, and real punches
- Pick up bottles, cans and bricks and throw them with your own arm to distract guards
- Analog movement: how far you push the stick is how much noise you make

**Use your gear**
- Pull your goggles down with your hand to switch vision modes, or reach for them with your right hand for the EEV scanner
- A device on your right forearm with your health, light and noise
- A screen on your left forearm for the OPSAT, the map, sticky cameras, the optic cable and laptops. Press it with your finger
- Menus on a large screen with a laser pointer

## In progress

None of this is finished yet.

<img src="img/climb-night.webp" width="60%" alt="Night vision: both gloved hands grip a ledge at the top of the lighthouse, under a stormy sky.">

**Being worked on now**
- Climbing with your hands: ladders and ledges
- Pipes, rappel and zip lines by hand

**Planned**
- Open doors by hand: ease them open slowly, or push them fast
- Grab guards from behind, then knock them out or use the knife, with a hint when one is in reach
- Drag knocked-out bodies by hand
- Whistle by raising a hand to your mouth
- Cut through cloth and tarps with the knife
- Pick locks by twisting your wrist, and use the optic cable by hand
- Reload by hand: drop the empty magazine and slot in a new one
- A laser sight on the pistol, which you can switch off
- A physical scope: raise the rifle to your eye to zoom
- Knife or objects in either hand, the knife and the pistol at once, punches with the pistol drawn, and a two-handed pistol grip
- Gestures for most actions, and a radial menu for the rest
- Objectives on your arm screen, and the ammo count on the weapon itself
- More natural arms and elbows, and visible feet
- A sharper, cleaner image
- Settings inside the headset, and a left-handed mode
- Support for more headsets' controllers
- An intro video with the mod's logo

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

**Does it work with Versus or co-op?** No, it is for the single-player campaign only.

**Which versions of the game?** Only the Steam release has been tested.

**When can I play it?** No date yet. The [teaser](https://youtu.be/EhYKCkojESA) is out, and the download will come later.

**Will it cost anything?** No. It is and will stay free.

**Is the source code available?** No, the mod is closed source for now. This repository is its home page: news, downloads and
issues.

## Credits

- Mod by **stefan0704**, developed with the help of AI (Claude Code).
- OpenXR loader and headers: Khronos Group, Apache-2.0.

## Legal

Unofficial, free fan project, not affiliated with or endorsed by Ubisoft. *Tom Clancy's Splinter Cell* and
*Chaos Theory* are trademarks of Ubisoft Entertainment. The logo is the original game's, with "VR" added for this mod. No game files are distributed here.
The pictures were taken while playing with the mod.
