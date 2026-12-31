# Pinecil SKÅDIS case

A hinged case for a [Pinecil V2](https://pine64.org/documentation/Pinecil/) soldering iron that hangs on an IKEA SKÅDIS pegboard. The lid folds down so you can grab the iron, and the two hooks fold flat into the back when you want to take it with you.

It holds the iron, one short tip taken off the iron, and the [CNC Kitchen adapter](https://www.prusa3d.com/product/ts100-101-soldering-adapter-tips-set) for heat-set inserts.

**I haven't printed this yet.** The numbers below come from the model and from simulation. I'll update this when I have one on the wall.

[![PINE64](docs/pine64-logo.svg)](https://pine64.org)

This is a community project. PINE64 and Pine Store Ltd. don't own it or run it.

![The case open, with the tip, the iron and the insert adapter each on a shelf and four blue pads in the lid](docs/open.png)

![The case closed, in white with a green pinecone, lettering, latch and hooks](docs/case.png)

The pinecone on the lid is PINE64's logo, a trademark of Pine Store Ltd. Their [brand policy](https://pine64.org/community/Brand_and_logo/) allows it on 3D files that are shared free of charge, and that's what this is. If you want to sell prints or anything else with the logo on it, you need their permission first.

## What you need

- About 118 g of PETG and 2 g of TPU. Mine will be white with green for the lettering, logo, latch and hooks, and blue for the pads.
- Five M3 x 25 socket head screws. They cut their own thread in the plastic and double as the hinge pins.
- A 2.5 mm hex key and calipers.

No TPU? I think 3 mm soft foam stuck inside the lid would do the same job as the pads.

## The parts

| Part | Count | File |
| --- | --- | --- |
| Tray | 1 | [`stl/base.stl`](stl/base.stl) |
| Lid | 1 | [`stl/lid.stl`](stl/lid.stl) |
| Lettering, prints inside the lid | 1 | [`stl/lettering.stl`](stl/lettering.stl) |
| Logo, prints inside the lid | 1 | [`stl/logo.stl`](stl/logo.stl) |
| Latch | 1 | [`stl/latch.stl`](stl/latch.stl) |
| Hook, right and left | 1 each | [`stl/hook-right.stl`](stl/hook-right.stl), [`stl/hook-left.stl`](stl/hook-left.stl) |
| Upper pad, TPU | 2 | [`stl/pad-upper.stl`](stl/pad-upper.stl) |
| Lower pad, TPU | 2 | [`stl/pad-lower.stl`](stl/pad-lower.stl) |

The case is about 132 x 93 x 21 mm closed, and that includes the hinges and the latch.

## Printing

The 3MF files in [`print/`](print/) are laid out for a Prusa MK4 and have the walls and infill already set. Start there, the STLs aren't turned the right way up for the bed.

### Two colors

- [Plate 1](print/pinecil-skadis-case-plate-1-petg.3mf) has the tray, and the lid with its lettering and pinecone. Load the lid color as filament 1 and the lettering and logo color as filament 2. The letters and the pinecone are only in the first three layers.
- [Just the lid](print/pinecil-skadis-case-lid.3mf) is the same lid by itself, set up for an MK4S with the MMU3. If you print this one, delete the lid from plate 1 and print only the tray.
- [Plate 2](print/pinecil-skadis-case-plate-2-petg.3mf) has the hooks and the latch.
- [Plate 3](print/pinecil-skadis-case-plate-3-tpu.3mf) has the pads, print them with a brim.

### One color

![The one-color case, with the pinecone and lettering engraved into the lid](docs/one-color.png)

- [One plate](print/pinecil-skadis-case-one-color-petg.3mf) has all the PETG parts, about 117 g, with no filament changes.
- [Plate 3](print/pinecil-skadis-case-plate-3-tpu.3mf) has the same TPU pads as the two-color version.

The pinecone and the lettering are cut 0.6 mm into the lid instead of filled with a second color. They only show as shadow, so I think a mid-tone like gray or green will read better than white or black. Everything else is the same and the parts swap between the two versions.

### Both versions

Leave supports on for the tray, the catch for the latch needs a little. Everything else should print without them.

Before you print the whole thing

1. Measure your adapter. I couldn't find a published size, so the shelf is a guess at 110 mm long and 12 mm across.
2. Print a hook and the latch, and try the hook in your board. They're on plate 2 of the two-color version, or delete the rest of the one-color plate. I [measured my SKÅDIS at 6.0 mm thick](https://github.com/mhuot/skadis-bench-frame-mount#measured-not-assumed) and the hooks have about 1 mm to spare behind that.
3. Print one pad and see how it bends.

## Putting it together

1. Set the hooks in the back of the tray, folded flat with the barrel at the outer end. Drive a screw down through each one from the top edge.
2. Hold the latch between the two lugs on the lid and drive a screw in from the right.
3. Push the pads into the slots in the lid. The two with one long leaf go in the lower slots, long leaf toward the hinges.
4. Flip the latch open, set the lid on the tray and drive a hinge screw in from each side.
5. Swing the hooks out and push them into two slots 120 mm apart in the same row, then slide the case down until it stops.

Go slow with the screws and stop when the head seats. If something binds, back the screw off a quarter turn.

Hold the latch up and press the lid shut when you close it. The latch doesn't clear the catch by itself, and the pads push back a little.

## Let the tip cool first

PETG goes soft around a hot tip. The inside of the lid says STOW TIPS COLD, but that is only a reminder.

## What I know so far

| | Status |
| --- | --- |
| One hook, pulled off the board with 40 N | Simulated, 5.1 times stronger than it needs to be |
| Latch, pulled with 50 N | Simulated, 3.6 times |
| Leaning on the open lid with 30 N | Simulated, 2.1 times on a typical print. A print with poor layer bonding could break, so I wouldn't lean on it |
| Tools staying put with the case open and tipped 15° forward | Simulated |
| Hooks, latch and screws fitting | Not printed yet |
| Pads holding the tools still | Not tested, the simulation can't bend them |
| Adapter fitting its shelf | Not checked, mine hasn't been measured |
| Dropping it | Not tested |

It hangs well and it should sit fine on its back. It won't stand up on its hinge, a nudge would knock it over.

## Changing it

- [`cad/`](cad/) has a STEP file for each part and one for the [whole case](cad/pinecil-skadis-case.step). Use those in your own CAD.
- [`source/`](source/) has the files it was designed in. I made this with Claude's 3D Builds, and those files only open there. The logo was added in Fusion and brought back in as a STEP file.
- You can also [spin the model and see it in use](https://claude.ai/artifact/Ag7n6yK5mVZ28ED15C8FtN).

## License

[Apache 2.0](LICENSE). That covers this design, not the PINE64, IKEA or CNC Kitchen names, and not the PINE64 pinecone logo.
