# Prompt Templates Reference

Supporting templates for `/prompt`. The primary shapes (the Claude Code Task Brief and the Claude chat/API
XML prompt) live in `write.md`; breaking down, adapting and splitting a pasted prompt are the `fix`, `adapt`
and `plan` modes. This file holds the less-frequent shapes. Read only the one the task needs.

## Table of Contents

| Template | Best for |
|---|---|
| [A — RTF](#template-a--rtf) | Simple one-shot chat requests |
| [E — Shown reasoning](#template-e--shown-reasoning) | An analysis whose working the reader must be able to check |
| [F — Few-Shot](#template-f--few-shot) | Format-sensitive or pattern-replication output |
| [G — File-Scope](#template-g--file-scope) | A narrow single-file edit in Claude Code |

---

## Template A — RTF

*Role, Task, Format. Use for fast one-shot chat requests where the ask is clear and simple —
don't reach for XML sectioning here.*

```
Role: [One sentence defining who Claude is for this task]
Task: [Precise verb + what to produce]
Format: [Exact output format and length]
```

**Example:**
```
Role: You are a senior technical writer.
Task: Write a one-paragraph description of what a REST API is.
Format: Plain prose, 3 sentences maximum, no jargon, suitable for a non-technical audience.
```

---

## Template E — Shown reasoning

*Claude already reasons before it answers, so a prompt does not ask for that. Use this only when the reader needs to
see the working: a calculation someone signs off, a comparison someone has to defend, a diagnosis someone will act on.*

```
[Task statement]

<criteria>
[What a good answer is judged on, and which criterion wins when two conflict]
</criteria>

<output_format>
1. The answer, in one sentence.
2. The working: [the calculation, the comparison table, or the evidence for and against], one line per step.
3. What would change the answer.
</output_format>
```

**Don't use for:** a simple task (pure overhead), a creative one (it flattens the voice), or as a way to make Claude
think harder (for an API target, that is the `effort` setting).

---

## Template F — Few-Shot

*Use when the output format is easier to show than describe. Examples outperform written
instructions for format-sensitive tasks.*

```
[Task instruction]

Here are examples of the exact format needed:

<examples>
  <example>
    <input>[example input 1]</input>
    <output>[example output 1]</output>
  </example>
  <example>
    <input>[example input 2]</input>
    <output>[example output 2]</output>
  </example>
</examples>

Now apply this exact pattern to: [actual input]
```

**Rules:**
- 2 to 5 examples is the sweet spot — more rarely helps and wastes tokens.
- Examples must include edge cases, not just easy cases.
- XML tags around examples parse reliably.
- If the same formatting correction has been re-prompted twice, switch to few-shot instead of
  rewriting the instruction a third time.

---

## Template G — File-Scope

*Use for a narrow single-file edit — the Claude Code equivalent of what other IDE tools call a
scoped edit. The most common failure mode is touching the wrong file or breaking adjacent logic;
this template prevents both by naming the boundary explicitly.*

```
File: [exact/path/to/file.ext]
Function/Component: [exact name]

Current Behavior:
[What this code does right now — be specific]

Desired Change:
[What it should do after the edit — be specific]

Scope:
Only modify [function / component / section].
Do NOT touch: [everything to leave unchanged]

Constraints:
- Language/framework: [specify version]
- Do not add a dependency not already in [package.json / requirements.txt / .csproj]
- Preserve existing [type signatures / API contracts / variable names]

Done When:
[Exact condition that confirms the change worked]
```

For anything touching more than one file or needing a target, referee and Authority, use the Task Brief in
`write.md` instead — File-Scope is for the single-file case only.
