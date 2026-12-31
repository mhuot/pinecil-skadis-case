# M3 screws instead of spring pins

This is the [Pinecil SKÅDIS case](../../README.md) with two M3 screws holding the hooks instead of two spring pins. The tray and the hooks are different, everything else is the same.

**I haven't printed this yet.** The numbers here come from the model and some hand math.

![The back of the case with M3 SCREWS on it, and the top edge with the two screw heads sitting in their holes](m3-screws-back-and-top.png)

## What to print

| File | What's on it |
| --- | --- |
| [Screw test block](print/pinecil-skadis-case-m3-screws-test-block.3mf) | Print this first, it's about 9 g |
| [Plate 1](print/pinecil-skadis-case-m3-screws-plate-1-petg.3mf) | The tray, the lid with its lettering and pinecone, and the four carriers |
| [Plate 2](print/pinecil-skadis-case-m3-screws-plate-2-petg.3mf) | The two hooks |
| [One-color plate](print/pinecil-skadis-case-m3-screws-one-color-petg.3mf) | All the PETG parts in one color, use it in place of plates 1 and 2 |

Get the rest from the main [`print/`](../../print/) folder. That's [plate 3](../../print/pinecil-skadis-case-plate-3-tpu.3mf) and [plate 4](../../print/pinecil-skadis-case-plate-4-tpu.3mf), or the [one-color TPU plate](../../print/pinecil-skadis-case-one-color-tpu.3mf), and the [carrier test piece](../../print/pinecil-skadis-case-carrier-test-piece.3mf). Don't use plate 1, plate 2, the one-color PETG plate or the pin test block from there, those are for pins.

The tray says M3 SCREWS on the back. The hooks aren't marked and they look a lot like the pin ones, so keep them apart if you print both.

It takes about 132 g of PETG and 2 g of TPU.

## Which screws

Two M3 x 24 button heads. M3 x 25 also fits and it's easier to find. M3 x 30 is too long. The heads take a 2 mm hex key, the same one as the lid screw, and they sit about 1.75 mm below the top edge so the case should still sit flat on that side.

You also need the M3 x 16 for the lid, and everything else on the [main list](../../README.md#what-you-need) except the pins, the hammer, the eye protection and the 2.5 mm hex key.

## Try the test block first

1. Print it in the same PETG and settings as the tray. It has holes marked 2.6, 2.7, 2.8 and 2.9, and a loose hole marked HOOK.
2. Start with 2.9 and work down, and drive the screw by hand. The upper half of each hole is loose, so you only feel the thread at the bottom.
3. You want the one that turns firm and even, with no crack or white line in the plastic.
4. Check that the screw turns freely in HOOK.

The tray is drawn with 2.7 mm holes, so if a different one wins the tray needs to change.

## Putting it together

This takes the place of step 2 in the [main steps](../../README.md#putting-it-together).

1. Stand the tray on its bottom edge with the hooks clicked in flat.
2. Drop a screw down through each hook from the hole in the top edge.
3. Turn it by hand until the head touches the bottom of its hole, then stop. The screw cuts its own thread in the plastic and only the last 6 or 7 mm bites, so it's easy to strip if you keep going.
4. Swing the hook. If it drags, back the screw off a quarter turn.

If you take a screw out, turn it backward when you put it back in until you feel it drop into the old thread, then go forward.

## Will it hold?

I figure the hooks are as strong as the pin ones, 5.1 times stronger than they need to be with 40 N pulling on one. The screw holes come out at about 6.5 times, and my target is 2. None of that is measured.

## Changing it

- [`cad/`](cad/) has STEP files for the tray, the hooks, the test block and the [whole case](cad/m3-screws-pinecil-skadis-case.step).
- [`stl/`](stl/) has the tray, the hooks and the test block.
- [`source/`](source/) has only the design files that are different. To open this version in Claude's 3D Builds, copy the main [`source/`](../../source/) folder, take out `pin.part.txt` and put these on top.
