# Pinecil SKÅDIS case

A case for a [Pinecil V2](https://pine64.org/documentation/Pinecil/) soldering iron that hangs on an IKEA SKÅDIS pegboard. The lid is held shut with magnets. Push down on it with your thumb and it swings around one screw and hangs beside the case, so you can grab the iron. The two hooks fold flat into the back when you want to take it with you.

It holds the iron, one short tip taken off the iron, and the [CNC Kitchen adapter](https://www.prusa3d.com/product/ts100-101-soldering-adapter-tips-set) for heat-set inserts.

**I haven't printed this yet.** The numbers below come from the model, some hand math and simulation. I'll update this when I have one on the wall.

[![PINE64](docs/pine64-logo.svg)](https://pine64.org)

This is a community project. PINE64 and Pine Store Ltd. don't own it or run it.

![The case open, with the lid hanging at the left and the tip, the iron and the insert adapter each on a shelf behind blue pads](docs/open.png)

![The case closed, in white with a green pinecone, green lettering and four green buttons](docs/case.png)

![The back of the case with both green hooks folded out](docs/back.png)

The pinecone on the lid is PINE64's logo, a trademark of Pine Store Ltd. Their [brand policy](https://pine64.org/community/Brand_and_logo/) allows it on 3D files that are shared free of charge, and that's what this is. If you want to sell prints or anything else with the logo on it, you need their permission first.

## Watch the magnets

Small magnets are dangerous if a kid or a pet swallows them, two or more can pinch the gut and that's an emergency. The pockets are meant to hold them in even if the glue lets go, but nobody has tested that. Count all eight and keep the spares locked up. Keep them away from pacemakers too.

## What you need

- About 127 g of PETG and 3 g of TPU. Mine will be white with green for the lettering, logo, hooks and buttons, and blue for the pads.
- Eight 6 x 2 mm neodymium disc magnets, the plain kind with one pole on each face. I did the math with N35, the weakest common grade.
- Two 3 x 24 mm light-duty slotted spring pins, [McMaster-Carr 97161A136](https://www.mcmaster.com/97161A136/). Get the light ones with the 0.3 mm wall. I think the heavy ones would push too hard on PETG.
- One M3 x 16 button head screw. Don't use a longer one, it would come out the back.
- 5-minute two-part epoxy. E6000 should work too, but it needs air to dry so give it three days.
- 2 mm hex key, calipers, a small hammer or a vise with soft jaws, fine sandpaper, isopropyl alcohol and eye protection. A 2.5 mm hex key with a long arm pushes the pins back out.

## The parts

| Part | Count | File |
| --- | --- | --- |
| Pin test block, not part of the case | 1 | [`stl/pin-test-block.stl`](stl/pin-test-block.stl) |
| Tray | 1 | [`stl/base.stl`](stl/base.stl) |
| Lid | 1 | [`stl/lid.stl`](stl/lid.stl) |
| Lettering, prints inside the lid | 1 | [`stl/lettering.stl`](stl/lettering.stl) |
| Logo, prints inside the lid | 1 | [`stl/logo.stl`](stl/logo.stl) |
| Hook, right and left | 1 each | [`stl/hook-right.stl`](stl/hook-right.stl), [`stl/hook-left.stl`](stl/hook-left.stl) |
| Upper pad, TPU | 2 | [`stl/pad-upper.stl`](stl/pad-upper.stl) |
| Lower pad, TPU | 2 | [`stl/pad-lower.stl`](stl/pad-lower.stl) |
| Friction ring, TPU | 1 | [`stl/ring.stl`](stl/ring.stl) |
| Screw cap, TPU | 1 | [`stl/screw-cap.stl`](stl/screw-cap.stl) |
| Corner button, TPU | 3 | [`stl/corner-button.stl`](stl/corner-button.stl) |

The case is about 142 x 71 x 23 mm closed, and that includes the buttons.

## Before you print the whole thing

1. Print the [pin test block](print/pinecil-skadis-case-pin-test-block.3mf) in the same PETG and settings as the tray. It has holes marked 3.0, 3.1, 3.2 and 3.3, and a loose one marked HOOK. Wear eye protection and tap a pin into each, starting with the biggest. You want the one that takes a pin with firm pressure, doesn't crack and won't let you slide it out by hand. Leave it overnight and check again. The tray is drawn with 3.2 mm holes, so if a different one wins the tray needs to change.
2. Measure your adapter. I couldn't find a published size, so the shelf is a guess at 110 mm long and 12 mm across.
3. Measure a few magnets. The slots are drawn for discs up to about 6.1 x 2.1 mm.
4. Print a hook and try it in your board. I [measured my SKÅDIS at 6.0 mm thick](https://github.com/mhuot/skadis-bench-frame-mount#measured-not-assumed) and the hooks have about 1 mm to spare behind that.

## Printing

The 3MF files in [`print/`](print/) are laid out for a Prusa MK4 and have the walls and infill already set. Start there, the STLs aren't turned the right way up for the bed. Nothing should need supports.

### Two colors

- [Plate 1](print/pinecil-skadis-case-plate-1-petg.3mf) has the tray, and the lid with its lettering and pinecone. Load the lid color as filament 1 and the lettering and logo color as filament 2. The letters and the pinecone are only in the first three layers.
- [Just the lid](print/pinecil-skadis-case-lid.3mf) is the same lid by itself, set up for an MK4S with the MMU3. If you print this one, delete the lid from plate 1 and print only the tray.
- [Plate 2](print/pinecil-skadis-case-plate-2-petg.3mf) has the hooks.
- [Plate 3](print/pinecil-skadis-case-plate-3-tpu.3mf) has the pads and the ring, print them with a brim.
- [Plate 4](print/pinecil-skadis-case-plate-4-tpu.3mf) has the screw cap and the three buttons.

### One color

![The one-color case, with the pinecone and lettering engraved into the lid](docs/one-color.png)

- [One plate](print/pinecil-skadis-case-one-color-petg.3mf) has all the PETG parts, about 126 g, with no filament changes.
- [One more](print/pinecil-skadis-case-one-color-tpu.3mf) has all the TPU parts.

The pinecone and the lettering are cut 0.6 mm into the lid instead of filled with a second color. They only show as shadow, so I think a mid-tone like gray or green will read better than white or black. Everything else is the same and the parts swap between the two versions.

## Putting it together

1. Set the hooks in the back of the tray with the barrel at the outer end and press them down until they click flat.
2. Put your eye protection on. Stand the tray on its bottom edge and press a spring pin down through each hook from the hole in the top edge. Stop about 1.5 mm below the edge, there's a step there. Check that the hook still swings.
3. Stack all eight magnets so they grip each other. Pen mark the top face, slide that one off and mark the next the same way until they're all done. Every one goes in with its mark toward the front of the case.
4. Try the magnets dry, four in the tray and four in the lid, two at each spot. Hold the lid over the tray and make sure each pair pulls together. If one pushes, turn it over. One backward magnet cancels its pair.
5. Scuff the magnets, wipe them and the slots with alcohol, and glue them in with a tiny dab of epoxy at the closed end of each slot. Push each one past the small ridge. Keep the lid off the tray until the glue has fully cured, often about a day.
6. Push the pads into the slots in the tray. The two with the straight-ended long leaf go in the lower slots with that leaf toward the bottom row, the other two go in the upper slots with the bent leaf toward the top row.
7. Drop the ring in the round seat at the top left with its narrow side down.
8. Hold the lid hanging down at the left and lower it onto the tray. It won't go on in the closed position because the right edge tucks in behind the frame.
9. Drive the screw until the lid turns with a light even drag. The ring is what slows the lid, so take your time here.
10. Press the screw cap and the three buttons in last. The cap is the one with the hollow ring on the back, and it lifts off at the notch if you need to get back to the screw. Don't glue that one.

To hang it, swing the hooks out and push them into two slots 120 mm apart in the same row, then slide the case down until it stops. Leave about 60 mm clear to the left and 90 mm below for the lid.

## Using it

**Guide the lid down, don't flick it.** The magnets catch it when it's all the way open. If you flick it, it can hit the stop hard enough to throw the tools out.

**Let the tip cool first.** PETG goes soft around a hot tip and magnets don't like heat. The tray says STOW TIPS COLD, but that is only a reminder.

**Don't lean on the open lid.** That's the weak spot. It only just makes my target on a typical print, and one with poor layer bonding could break.

To take a tool out, lift it about 4 mm to clear the lip on its shelf and pull.

## What I know so far

All of this is estimated, none of it is measured on a real one.

| | Status |
| --- | --- |
| Magnets holding the lid shut | Hand math, about 7 times what the lid's weight needs |
| Magnets holding the lid open | Hand math, about 3.6 times |
| One hook, pulled off the board with 40 N | Simulated, 5.1 times stronger than it needs to be |
| Pulling the far end of the open lid with 10 N | Simulated, 2.1 times on a typical print. A poor print comes out at 0.8, so it would break |
| Sitting flat on any of its six sides, lid shut | Simulated, it does. It tips easily on a short end |
| Bumped from below by a 500 g mug, lid open | Simulated up to 2 m/s and the tools stayed in. The whole case came off its hooks in one of the hard ones |
| Lid flicked open | Simulated 15 ways, the tools stayed in for 11 of them |
| Pins, magnets, pads and buttons fitting | Not printed yet |
| Adapter fitting its shelf | Not checked, the size is a guess |
| Dropping it | Not tested |

I treated the iron as plastic. In a simulation with an all-steel iron the magnets grabbed it and the lid stopped halfway. I don't think the real one will do that, but I do wonder.

Have somebody who knows this stuff look it over before you count on it.

## Changing it

- [`cad/`](cad/) has a STEP file for each part and one for the [whole case](cad/pinecil-skadis-case.step). Use those in your own CAD.
- [`source/`](source/) has the files it was designed in. I made this with Claude's 3D Builds, and those files only open there. The logo was added in Fusion and brought back in as a STEP file.
- The first version had a hinged lid that folded down, with a latch and five M3 x 25 screws. This one has fewer screws and sits flat on any side, but the old one is still here at commit [`c155de1`](https://github.com/mhuot/pinecil-skadis-case/tree/c155de1).

## License

[Apache 2.0](LICENSE). That covers this design, not the PINE64, IKEA or CNC Kitchen names, and not the PINE64 pinecone logo.
