# One Loud Thing

A UI design skill for Claude Code, Codex and other coding agents. On every screen one thing is loud, and everything around it stays quiet.

![The same money app in five directions: soft, bold and playful on the web, a technical Mac app, a natural Apple Watch app](docs/five-directions.png)

One brief, built five times. What changed is where it runs and how it should look.

## Install

**Claude Code**

```bash
claude plugin install one-loud-thing-ui-design --marketplace behkha/one-loud-thing-ui-design
```

**Codex**

```bash
codex plugin marketplace add behkha/one-loud-thing-ui-design
```

```bash
codex plugin add one-loud-thing-ui-design@one-loud-thing-ui-design
```

**Cursor, GitHub Copilot, Gemini CLI, OpenCode and most others**

```bash
npx skills add behkha/one-loud-thing-ui-design
```

Or, with GitHub's own CLI:

```bash
gh skill install behkha/one-loud-thing-ui-design one-loud-thing-ui-design
```

Start a new session afterwards.

## Use

Ask for a screen the way you always do. Say where it runs and how it should look, if you know:

- "Build the settings page of this app."
- "A landing page for our coffee roastery, editorial."
- "This dashboard looks generic. Make it better."

Claude Code usually opens the skill by itself: in clean test sessions for 16 of 20 requests like these. To be sure, type `/one-loud` and choose it. Codex shows its model only the names of skills; there, type `$one-loud`.

Your words and your project's own design system come first. The skill decides what they leave open.

![The first view of a landing page for a lighthouse to rent, without the skill and with it](docs/without-and-with.png)

Same model (Claude Sonnet), same brief, both as they came out.

## How it decides

It asks three questions and opens one file for each answer:

| Question | Directions |
|---|---|
| What is it? | dashboard, landing page, admin panel, community, web app, shop, data app, content, finance, tracker, booking, productivity, AI assistant, device, brand |
| Where does it run? | web, mobile web, iOS, Android, macOS, Windows, watchOS |
| How should it look? | minimal, editorial, luxury, brutalist, playful, futuristic, corporate, experimental, glass, Material, soft, cinematic, technical, bold, natural |

A few rules hold in all of them:

- One thing leads each view: a figure, a chart, a picture or a sentence.
- Size makes the hierarchy. Weight stays quiet.
- On light ground the main button is near-black, so the accent colour is free to mark data, a choice or a state.
- Blocks part by tone, not by shadows. They sit close together and are roomy inside.
- Colour comes from the product, not from a palette.

The values are in one file, [`tokens.css`](skills/one-loud-thing-ui-design/assets/tokens.css): light, warm, cool and dark pages, photo grounds, phones, mock-ups of native apps, Persian and Arabic.

## What it rests on

One person picked 133 designs by 77 designers: 130 interfaces and three identity boards. Each was analysed and coded, and every designer had one vote. So this is one taste, measured, and not the truth about design.

The rules carry a tag that says how firmly each is known: strong, depends on the context, an option, weak, a default, or a house rule. The counts are in [`evidence.md`](skills/one-loud-thing-ui-design/references/evidence.md).

Android, macOS, Windows, watchOS, brutalist and Material had no designs in the collection. They follow the platforms' own guidance or the habits of the genre, and the agent tells you so when you use them.

## Update

```bash
claude plugin update one-loud-thing-ui-design@one-loud-thing-ui-design
```

```bash
codex plugin marketplace upgrade one-loud-thing-ui-design
```

```bash
npx skills update one-loud-thing-ui-design
```

## License

[MIT](LICENSE)
