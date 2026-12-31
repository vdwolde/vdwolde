# Line figures

Read this before you draw a product, a machine or a process as a line figure: an SVG in a page, a README image or a WPF path. It
holds the rules for the picture and the look list to judge it with. The rules are written in our own words after
[hairline](https://github.com/lucasmarkes/hairline/tree/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/skills/hairline-create)
(MIT, Copyright (c) 2026 Lucas Marques) and, for machines, motion and keys,
[anatomy](https://github.com/wheresryan22/anatomy/tree/1482e8469b0a9e0d8cc18ea2740a01423d29ae80/references) (MIT, Copyright (c) 2026
Ryan). Where the two disagree, hairline's line drawing wins: no fills in tones, no glow, no text in the figure.

## When it is allowed

A line figure earns its place only when it shows **a thing that exists**: this product, this machine, this process, with parts you can
name. A figure "about" a value (growth, trust, speed), a mascot, a plant or a person stays forbidden (`unslop/signs.md` V7). A brand
guide or a brief that says "no illustrations" wins over this file. A real photograph of the thing, when there is one, is better.

Ready code for a Next.js site: `src/lib/iso/iso.ts` and `src/components/common/iso-figure.tsx` in the Website Builder template. It
draws boxes, plates and round forms in isometric projection from a list of parts, in the tokens of the site.

## From idea to object

1. **Name the object.** It has a weight and a maker: a conveyor, a press, a pump, a filled rack. "Our workflow" is not an
   object; the machine that does it is. Floating slabs that stand for "layers" read as nothing.
2. **Name what gives it away.** Two or three features per kind of part that the real thing has: the drum at the end of a conveyor, the
   bolts of a flange. Without them the viewer sees only a box with soft corners. Keep the list: the look list uses it.
3. **Design the rest pose.** It is the thumbnail, the print and the reduced-motion version. Uneven, whole, and saying what the figure is
   about without a pointer or a caption.
4. **Give the figure one variable**, or none. How far it is open, which part is chosen. One number, one gesture.

## Drawing rules

| Rule | How you keep it | It fails when |
|---|---|---|
| **One highlight** | Quiet lines for everything, one bright line for one part. The bright line is the signal colour where the brand allows it there, else the foreground colour | Two places are bright, or brightness is decoration |
| **Bright outside, dim inside** | A solid is its outline plus one dim crease just inside the top edge. The crease is one step quieter than the outline | A box shows all twelve edges, or inner lines are as strong as the outline |
| **Round every corner** | Even half a unit. Large round forms need more segments, or the sides show | A knife-sharp corner next to round ones |
| **Honest construction** | Every solid is filled with the page colour and hides what is behind it. Draw the farthest part first, then towards the viewer | A back edge shows through a front part |
| **Split what wraps** | A frame around a carriage, a post through a clamp: back half, inner part, front half | One part is both in front of and behind its neighbour |
| **Every line lands** | A line ends on a part. A texture (ribs, ticks, bolts) ends on a real edge or fades out | A guide, a cable or a row of dots stops in mid-air |
| **One camera** | The 2:1 isometric view for the whole set. Change the scale, not the angle | Two figures on one page look from different angles |
| **Air** | The object fills 55 to 65% of its card and never touches the edge | It is cropped, or it floats small in the middle |
| **Small enough to read** | The outline is recognisable at 240 px wide. Past about 100 parts, or with parts under 10 units in a 400-unit frame, it is not | The small version is a grey cloud |
| **No words** | No text, letters, icons or arrows in the figure. Names go in the caption or beside it | It needs its label to be understood |

Line work: 1 to 1.5 px on screen at every size (`vector-effect: non-scaling-stroke` in SVG). No gradient, glow, filter or shadow.

**Dimension lines are the exception to "no words", and only over a photo or a scale drawing**, because there the numbers are the subject.
Use `src/components/common/dimension-lines.tsx` of the same template. Never put them on a line figure from this file, and never draw a
size the client did not give.

## Taking a machine apart

- Take apart what a mechanic takes apart: assemblies, not single solids.
- Move each assembly along the direction in which it really comes off, just far enough that its outline is clear of its neighbours.
- A part that joins two assemblies stays with one of them. Nothing passes through anything on the way.
- The figure is still composed when it is fully open.

## Motion and input

The rules of [motion-checks.md](motion-checks.md) hold. For a figure, add:

- **Test the pointer against the rest pose**, never against the moving shape. Otherwise the part rises out from under the pointer, falls
  back and flickers.
- **Spread from the pointer.** Delay = the number of parts between it and the chosen part, times 30 to 60 ms, so it reads as one gesture.
- **Give the answer an end.** Every lift, gap and lean has a maximum, and the figure stays in its frame there.
- **A choice eases, a position springs.** Which part is chosen settles once; where the pointer is follows a spring.
- **At most one short demonstration**, once, after about 1.4 s without input. It stops for good at the first hover, focus or press.
  Nothing loops.
- **Keys do what the pointer does.** The figure takes focus and has a name that says what it shows. Arrow keys choose or step, Home and
  End go to the ends, Escape returns to rest. The state is also there in words, updated when the choice changes and not per frame.
- Off-screen and settled figures cost nothing. With reduced motion the figure jumps to its new state and still answers.

A figure without input is an image: `role="img"` and a name. What it explains is always also in the text of the page.

## Look list

Take the picture at full size, at 240 px, in both themes, and with the variable at both ends. Answer yes or no. A no is repaired first.

1. Can someone who did not draw it name the object from the 240 px picture? Point at the features from step 2.
2. Is the rest pose a composition: not flat, not a regular grid, not empty?
3. Is there exactly one bright place, and does it mean something?
4. Is every outline stronger than the lines inside it?
5. Does no line show through a part in front of it?
6. Does every line and every texture end on something?
7. Does it fill 55 to 65% of the card and stay in the frame at both ends of the variable?
8. Do all figures on the page share one camera and one line weight?
9. Is there no text, icon or arrow in it?
10. Does it hold in Dark and in Light Mode, with the quiet lines still visible (3:1 when they carry meaning)?
11. Does a pointer held still on a moving part leave the drawing still?
12. Do the keyboard and reduced motion give the same information?
13. Is the figure's subject a thing this client or this app really has?
14. Would the page lose information without it? If not, take it out.
