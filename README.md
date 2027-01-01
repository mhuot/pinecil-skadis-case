# Pinecil SKÅDIS case

A case for a [Pinecil V2](https://pine64.org/documentation/Pinecil/) soldering iron that hangs on an IKEA SKÅDIS pegboard. The lid is held shut with magnets. Push down on it with your thumb and it swings around one screw and hangs beside the case, so you can grab the iron. The two hooks fold flat into the back when you want to take it with you.

It holds the iron, one short tip taken off the iron, and the [CNC Kitchen adapter](https://www.prusa3d.com/product/ts100-101-soldering-adapter-tips-set) for heat-set inserts.

**I haven't printed this yet.** The numbers below come from the model, some hand math and simulation. I'll update this when I have one on the wall.

[![PINE64](docs/pine64-logo.svg)](https://pine64.org)

This is a community project. PINE64 and Pine Store Ltd. don't own it or run it.
There's a [page with a 3D model you can turn and take apart](https://mhuot.github.io/pinecil-skadis-case/), and I think that's the easiest way to see how it all works together.

![The case open, with the lid hanging at the left and the tip, the iron and the insert adapter each on a shelf behind blue pads](docs/open.png)

![The case closed, in white with a green pinecone, green lettering and four green buttons](docs/case.png)

![The back of the case with both green hooks folded out](docs/back.png)

The pinecone on the lid is PINE64's logo, a trademark of Pine Store Ltd. Their [brand policy](https://pine64.org/community/Brand_and_logo/) allows it on 3D files that are shared free of charge, and that's what this is. If you want to sell prints or anything else with the logo on it, you need their permission first.

## New to this?

A Pinecil is a small soldering iron from PINE64 with its own temperature control. You use it to join wires and electronic parts with melted solder, and it runs from a USB-C charger or a DC plug.

Heat-set inserts are little metal sleeves with screw threads inside. You melt them into a 3D print with a soldering iron so screws have metal to grab instead of plastic. The adapter lets the Pinecil do that, and this case only stores it, it doesn't use any inserts itself.

The [project page](https://mhuot.github.io/pinecil-skadis-case/#new) goes through how to use both. Either way, let the iron cool all the way before it goes in the case.

## Watch the magnets

Small magnets are dangerous if a kid or a pet swallows them, two or more can pinch the gut and that's an emergency. Each one sits in a small printed carrier, trapped between a lip and a thin skin of plastic, and that's meant to keep it in even if the glue lets go. Nobody has tested that. Count all twelve when you start and lock up the four you take back off. Keep them away from pacemakers too.

## What you need

- About 133 g of PETG and 2 g of TPU. Mine will be white with green for the lettering, logo, hooks and buttons, and blue for the pads.
- Twelve 6 x 2 mm neodymium disc magnets, the plain kind with one pole on each face. Eight stay in the case and four hold the carriers in place while the glue sets. I did the math with N35, the weakest common grade.
- Two 3 x 24 mm light-duty slotted spring pins, [McMaster-Carr 97161A136](https://www.mcmaster.com/97161A136/). Get the light ones with the 0.3 mm wall. I think the heavy ones would push too hard on PETG. For the screw version get two M3 x 24 or M3 x 25 button head screws instead.
- One M3 x 16 button head screw for the lid. Don't use a longer one, it would come out the back.
- 5-minute two-part epoxy. Don't use E6000 for the magnets or carriers, it needs air to cure and the slots shut it in.
- 2 mm hex key, calipers, a small hammer or a vise with soft jaws, fine sandpaper, isopropyl alcohol, a marker, toothpicks, baking paper and eye protection. A 2.5 mm hex key with a long arm pushes the pins back out. The screw version doesn't need the hammer, the eye protection or the 2.5 mm key.

## Pins or screws

The hooks swing on two spring pins, and there's a version that uses two M3 x 24 button head screws instead. I think the pins look cleaner, so that's still the main design. The screws are the ones to pick if you don't want to order pins, most people who print things already have M3 screws around. M3 x 25 also fits and it's easier to find.

Only the tray and the two hooks are different. They're in [`options/m3-screws/`](options/m3-screws/) with their own plates, and everything else comes from the main folders. The screw tray says M3 SCREWS on the back so you can tell them apart.

Don't put screws in the pin tray. Its holes are 3.2 mm for the pins, so an M3 thread has almost nothing to bite, and there's no pocket for the head so it would stick out of the top edge.

Whichever one you pick, print its test block first. There's one for the pins and a different one for the screws.

## The parts

| Part | Count | File |
| --- | --- | --- |
| Pin test block, not part of the case | 1 | [`stl/pin-test-block.stl`](stl/pin-test-block.stl), or [for screws](options/m3-screws/stl/m3-screws-test-block.stl) |
| Carrier test block, not part of the case | 1 | [`stl/carrier-test-block.stl`](stl/carrier-test-block.stl) |
| Tray | 1 | [`stl/base.stl`](stl/base.stl), or [for screws](options/m3-screws/stl/m3-screws-tray.stl) |
| Lid | 1 | [`stl/lid.stl`](stl/lid.stl) |
| Lettering, prints inside the lid | 1 | [`stl/lettering.stl`](stl/lettering.stl) |
| Logo, prints inside the lid | 1 | [`stl/logo.stl`](stl/logo.stl) |
| Magnet carriers 1, 2, 3 and 4 | 1 each | [`1`](stl/carrier-1.stl), [`2`](stl/carrier-2.stl), [`3`](stl/carrier-3.stl), [`4`](stl/carrier-4.stl) |
| Hook, right and left | 1 each | [`stl/hook-right.stl`](stl/hook-right.stl), [`stl/hook-left.stl`](stl/hook-left.stl), or for screws [right](options/m3-screws/stl/m3-screws-hook-right.stl) and [left](options/m3-screws/stl/m3-screws-hook-left.stl) |
| Upper pad, TPU | 2 | [`stl/pad-upper.stl`](stl/pad-upper.stl) |
| Lower pad, TPU | 2 | [`stl/pad-lower.stl`](stl/pad-lower.stl) |
| Friction ring, TPU | 1 | [`stl/ring.stl`](stl/ring.stl) |
| Screw cap, TPU | 1 | [`stl/screw-cap.stl`](stl/screw-cap.stl) |
| Corner button, TPU | 3 | [`stl/corner-button.stl`](stl/corner-button.stl) |

The case is about 142 x 71 x 23 mm closed, and that includes the buttons.

**Don't mix files from different versions.** The tray, the lid and the carriers all changed together, so a tray you printed from an older commit won't take these carriers.

**The tray changed again.** The bump that holds each folded hook had square edges and the hook could catch on them, so now the sides are sloped and the finger it sits on is a bit thicker. If you downloaded plate 1, the one-color PETG plate or the tray files before this, they're out of date, so get them again. The hooks, the lid, the carriers and the TPU parts are the same as before.

## Before you print the whole thing

1. Print the [pin test block](print/pinecil-skadis-case-pin-test-block.3mf) in the same PETG and settings as the tray. It has holes marked 3.0, 3.1, 3.2 and 3.3, and a loose one marked HOOK. Wear eye protection and tap a pin into each, starting with the biggest. You want the one that takes a pin with firm pressure, doesn't crack and won't let you slide it out by hand. Leave it overnight and check again. The tray is drawn with 3.2 mm holes, so if a different one wins the tray needs to change. For the screw version print the [screw test block](options/m3-screws/print/pinecil-skadis-case-m3-screws-test-block.3mf) instead, the [screw page](options/m3-screws/README.md) says how to use it.
2. Print the [carrier test piece](print/pinecil-skadis-case-carrier-test-piece.3mf) the same way. It's a chunk of the tray with slot 2, the tightest one, and its carrier. The carrier should slide in by hand with the number up, then take a push for the last 2 mm until its rib pops up in the window. If it jams, sand the flat faces. If you don't feel a click that's ok, as long as the rib sits up in the window. Check that you can read the number too, it's small.
3. Measure your adapter. I couldn't find a published size, so the shelf is a guess at 110 mm long and 12 mm across.
4. Measure a few magnets. The pockets are drawn for discs up to about 6.1 x 2.1 mm.
5. Print a hook and try it in your board. I [measured my SKÅDIS at 6.0 mm thick](https://github.com/mhuot/skadis-bench-frame-mount#measured-not-assumed) and the hooks have about 1 mm to spare behind that.

## Printing

For the screw version, use the plate 1, plate 2 and one-color PETG files in [`options/m3-screws/print/`](options/m3-screws/print/) and take the rest from here.

The 3MF files in [`print/`](print/) are laid out for a Prusa MK4 and have the walls and infill already set. Start there, the STLs aren't turned the right way up for the bed. Nothing should need supports.

### Two colors

- [Plate 1](print/pinecil-skadis-case-plate-1-petg.3mf) has the tray, the four magnet carriers, and the lid with its lettering and pinecone. Load the lid color as filament 1 and the lettering and logo color as filament 2. The letters and the pinecone are only in the first three layers.
- [Just the lid](print/pinecil-skadis-case-lid.3mf) is the same lid by itself, set up for an MK4S with the MMU3. If you print this one, delete the lid from plate 1 and print the rest.
- [Plate 2](print/pinecil-skadis-case-plate-2-petg.3mf) has the hooks.
- [Plate 3](print/pinecil-skadis-case-plate-3-tpu.3mf) has the pads and the ring, print them with a brim.
- [Plate 4](print/pinecil-skadis-case-plate-4-tpu.3mf) has the screw cap and the three buttons.

### One color

![The one-color case, with the pinecone and lettering engraved into the lid](docs/one-color.png)

- [One plate](print/pinecil-skadis-case-one-color-petg.3mf) has all the PETG parts, about 132 g, with no filament changes.
- [One more](print/pinecil-skadis-case-one-color-tpu.3mf) has all the TPU parts.

The pinecone and the lettering are cut 0.6 mm into the lid instead of filled with a second color. They only show as shadow, so I think a mid-tone like gray or green will read better than white or black. Everything else is the same and the parts swap between the two versions.

### No TPU?

You can swap the soft parts for things you can buy. I got these sizes from the model and haven't tried any of them.

| Instead of | Use | Can you skip it? |
| --- | --- | --- |
| Friction ring | A rubber O-ring, 5 mm inside and 2 mm thick | No, without it the lid is loose on its screw and swings freely |
| Pads | Craft foam 1.5 mm thick, cut in strips 10 mm wide. Push two into each slot back to back, then fold one toward the tool above and one toward the tool below | I wouldn't. The tools would rattle, and only the lips on the shelves would hold them with the lid open |
| Corner buttons | Small stick-on rubber feet, or print the buttons in PETG and glue them in | Yes, the case still lies flat on its face |
| Screw cap | Nothing | Yes, the screw head sits just below the face |

Use feet of the same height on all four corners or none at all, or the case will rock. Foam melts easier than TPU, so let the iron cool all the way first. And don't print the pads or the ring in PETG, it's too stiff for either one.

## Putting it together

1. Set the hooks in the back of the tray with the barrel at the outer end and press them down until they click flat.
2. Put your eye protection on. Stand the tray on its bottom edge and press a spring pin down through each hook from the hole in the top edge. Stop about 1.5 mm below the edge, there's a step there. Check that the hook still swings. If you're using screws, drop one in each hole and turn it by hand with the 2 mm hex key until the head touches the bottom of its hole, then stop. If the hook drags, back it off a quarter turn.
3. Slide twelve magnets off the stack and keep them well apart. Rub both faces on fine sandpaper, then wipe them and the carriers with alcohol and let them dry.
4. Stack the clean magnets back up so they grip each other. Pen mark the top face, slide that one off and mark the next the same way until they're all done. Do it in this order, sanding and alcohol both take the mark off.
5. Lay the four carriers on baking paper with the numbers up and drop two magnets in each. The sign by the number is what you should see on top. A ring with a dot, on 2 and 4, means the mark is up. An empty ring, on 1 and 3, means the plain side is up and the mark is down.

   ![The four carriers with their magnets in, numbers up. The red dot is the pen mark, it shows on 2 and 4](docs/carriers.png)

6. Take the magnets out one carrier at a time, wipe a thin ring of epoxy around the bottom of each pocket and press them back in the same way up. Put baking paper and a flat piece of wood on top until it sets, and do this on a table that isn't steel.
7. Check them before they go in the case. Lay 2 and 4 with the numbers up, turn 1 over onto 2 and 3 over onto 4. Both pairs should pull together. If one pushes there's a magnet in backward, push it out through the hole in the lip and turn it over. One backward magnet cancels its pair.
8. Try carriers 2 and 4 in the tray dry. Lower 2 into the top row and slide it right, lower 4 into the middle row and slide it left. Stop when the rib meets the edge, with about 2 mm still showing. Pull them back out, put a thin film of epoxy on both faces but not on the rib, and push them in until they're flush and the rib shows in the window.
9. Right away, lay a spare magnet on the face of the tray over each glued one, mark up. They pull the carrier up against the thin skin. A carrier that sets too low makes for a weaker hold, so don't skip it.
10. Do the same with 1 and 3 in the lid. Carrier 1 goes in the right edge and 3 goes in the top edge, and the spares go on the back of the lid with their marks toward it. Keep the lid off the tray until all the glue has fully cured, often about a day.
11. Push the pads into the slots in the tray. The two with the straight-ended long leaf go in the lower slots with that leaf toward the bottom row, the other two go in the upper slots with the bent leaf toward the top row.
12. Drop the ring in the round seat at the top left with its narrow side down.
13. Hold the lid hanging down at the left and lower it onto the tray. It won't go on in the closed position because the right edge tucks in behind the frame.
14. Drive the screw until the lid turns with a light even drag. The ring is what slows the lid, so take your time here.
15. Press the screw cap and the three buttons in last. The cap is the one with the hollow ring on the back, and it lifts off at the notch if you need to get back to the screw. Don't glue that one.

![A slice through the top right corner with the lid shut. Each magnet sits between a lip on its carrier and a thin skin of plastic](docs/magnets-cutaway.png)

To hang it, swing the hooks out and push them into two slots 120 mm apart in the same row, then slide the case down until it stops. Leave about 60 mm clear to the left and 90 mm below for the lid.

## Using it

**Guide the lid down, don't flick it.** The magnets catch it when it's all the way open. If you flick it, it can hit the stop hard enough to throw the tools out.

**Let the tip cool first.** PETG goes soft around a hot tip and magnets don't like heat. The tray says STOW TIPS COLD, but that is only a reminder.

**Don't lean on the open lid.** That's the weak spot. It makes my target of 2 on a typical print, but one with poor layer bonding could break.

To take a tool out, lift it about 4 mm to clear the lip on its shelf and pull.

## What I know so far

All of this is estimated, none of it is measured on a real one.

| | Status |
| --- | --- |
| Magnets holding the lid shut | Hand math, about 7.5 times what the lid's weight needs, or 5 if the carriers set too low |
| Magnets holding the lid open | Hand math, about 3.9 times, or 2.1 if the carriers set too low |
| One hook, pulled off the board with 40 N | Simulated, 5.1 times stronger than it needs to be |
| Folding a hook flat | Hand math, about 1 N to push it in and 3 N to pull it out. A loose print may not click |
| Pulling the far end of the open lid with 10 N | Simulated, 2.4 times on a typical print. A poor print comes out at 0.8, so it would break |
| Sitting flat on any of its six sides, lid shut | Simulated, it does. It tips easily on a short end |
| Bumped from below by a 500 g mug, lid open | Simulated up to 2 m/s before I added the carriers. The tools stayed in, but the whole case came off its hooks in one of the hard ones |
| Lid flicked open | Simulated 15 ways before I added the carriers, the tools stayed in for 11 of them |
| Pins or screws, carriers, magnets, pads and buttons fitting | Not printed yet |
| Adapter fitting its shelf | Not checked, the size is a guess |
| Dropping it | Not tested |

I treated the iron as plastic. In a simulation with an all-steel iron the magnets grabbed it and the lid stopped halfway. I don't think the real one will do that, but I do wonder.

Have somebody who knows this stuff look it over before you count on it.

## Changing it

- [`cad/`](cad/) has a STEP file for each part and one for the [whole case](cad/pinecil-skadis-case.step). Use those in your own CAD.
- [`source/`](source/) has the files it was designed in. I made this with Claude's 3D Builds, and those files only open there. The logo was added in Fusion and brought back in as a STEP file.
- [`options/m3-screws/`](options/m3-screws/) has its own `cad` and `source` folders for the screw version.
- An earlier version had the magnets glued straight into the tray and lid, with no carriers. It's at commit [`bade1da`](https://github.com/mhuot/pinecil-skadis-case/tree/bade1da).
- The first version had a hinged lid that folded down, with a latch and five M3 x 25 screws. This one has fewer screws and sits flat on any side, but the old one is still here at commit [`c155de1`](https://github.com/mhuot/pinecil-skadis-case/tree/c155de1).

## License

[Apache 2.0](LICENSE). That covers this design, not the PINE64, IKEA or CNC Kitchen names, and not the PINE64 pinecone logo.
