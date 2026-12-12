# tighten — shorter, with every fact kept

One pass. Wordiness is not an AI tell, so this mode is about length: it does not hunt for AI patterns unless
they are also padding.

**Target: a tenth of the length, with every fact kept.** Most drafts say a thing three times, in long words, with an introduction;
half is easy and proves nothing. What may not move: every fact, number, caveat and reason, and a reader who understands it the
first time. Telegram style, dropped articles and unexplained abbreviations count as zero.

## Process

1. **Read the source**, and the matching section of `voice.md` if it exists. Find the target:
   - a **percentage or a size** from the user ("half", "under 150 words");
   - a **limit** the text must fit. Common ones: a commit subject, 50 characters (72 at the most); a tweet, 280;
     a meta description, 155; alt text, 125. Any `--max-words` or `--max-chars` the user names;
   - nothing: **aim for a tenth**, and stop earlier only where step 4 proves the text cannot lose more. A text full of facts
     stops well before that; the proof says where, not a feeling.
2. **Baseline.** `content-lint.mjs words <source>` gives words and characters.
3. **Write the facts out first,** one short line each: that list is the real length of the text. Then **cut in this order,
   stopping when the target is met:**
   1. *Delete.* Throat-clearing and signposting ("it is worth noting", "let's dive in"), a restated point,
      hedges that carry no information, a closing summary of what was just said, filler (read only the "Filler and
      hedging" section of [patterns.md](patterns.md), up to its detection guidance, not the whole file).
   2. *Compress.* A phrase to a word ("in order to" to "to"), a clause to a phrase, two sentences to one,
      passive to active where the actor is known.
   3. *Restructure,* last, and only if it removes more than it risks. **Keep the structure by default:** a
      markdown list stays a list, headings stay, the order of the points stays. Merge or reorder only when the
      user asked or when it is the only way to meet a hard limit.
4. **Verify.** `facts <source> <rewrite>`: nothing `DROPPED`, nothing `NEW`, `PROTECTED` unchanged.
   `words <rewrite> --max-words N --max-chars N` against the target or limit: it must say `ok`. If keeping every
   fact needs more than the target or limit, say so and give the shortest length that keeps them, instead of
   dropping a fact.
   **Prove "this is the shortest" before you say it:** go through the rewrite one sentence at a time, take it out,
   and name the fact, caveat or step that the text then lacks. A sentence that costs nothing to remove goes. One pass is
   enough; in a long text, do it per paragraph first. Length is never worth a sentence the reader cannot follow: a
   word that keeps the sentence clear is not padding.
5. **Report** the before and after counts (raw numbers from the helper, words and characters; do not describe
   them as a saving of anything else), what kind of thing was cut, and, when the target was missed, the facts that
   fill the remaining length (the floor).

## Rules

Keep the register and the writer's voice; do not "improve" tone while trimming. Never cut a number, date,
name, link, code block or caveat that changes what the text claims. A hedge that is the point ("probably")
stays. For a commit subject keep the imperative mood and leave the body for another pass; never invent what a
commit did.

## Next

If the result still reads as AI, suggest `humanize`.
