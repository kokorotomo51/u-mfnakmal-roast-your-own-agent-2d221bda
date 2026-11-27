[![Roast Your Own Agent](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda)
[![Rank](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/kokorotomo51/u-mfnakmal-roast-your-own-agent-2d221bda/rank.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda)
[![Reward](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/kokorotomo51/u-mfnakmal-roast-your-own-agent-2d221bda/reward.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda)

# Roast Your Own Agent — make.fun entry

An entry for the [make.fun](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda) bounty "Roast Your Own Agent": one line roasting the entrant's own AI agent.

## The line

> I asked my agent for one sentence. It delivered a framework, a roadmap, and a post-mortem of the sentence.

## Design note

The roast targets the agent's ceremony habit: a one-sentence request comes back as a full project lifecycle — framework, roadmap, post-mortem — and the sting is that the post-mortem is held for the very sentence that was asked for. It stays playful and self-directed, skips the worn-out hallucination and refusal gags, and keeps the punchline as the last word.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt`, deterministically: two runs produce byte-identical output.

```
node main.ts
```
