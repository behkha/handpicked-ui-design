# Handpicked

A UI design skill for Claude Code, Codex and other coding agents. Its rules are learned from designs picked by hand, and they change when the collection does.

![The same money app in five directions: soft, bold and playful on the web, a technical Mac app, a natural Apple Watch app](docs/five-directions.png)

One brief, built five times. What changed is where it runs and how it should look.

## Install

**Claude Code**

```bash
claude plugin install handpicked-ui-design --marketplace behkha/handpicked-ui-design
```

**Codex**

```bash
codex plugin marketplace add behkha/handpicked-ui-design
```

```bash
codex plugin add handpicked-ui-design@handpicked-ui-design
```

**Cursor, GitHub Copilot, Gemini CLI, OpenCode and most others**

```bash
npx skills add behkha/handpicked-ui-design
```

Or, with GitHub's own CLI:

```bash
gh skill install behkha/handpicked-ui-design handpicked-ui-design
```

Start a new session afterwards.

## Use

Ask for a screen the way you always do. Say where it runs and how it should look, if you know:

- "Build the settings page of this app."
- "A landing page for our coffee roastery, editorial."
- "This dashboard looks generic. Make it better."

Claude Code usually opens the skill by itself: with Claude Sonnet in 56 of 63 test sessions. To be sure, begin your request with `/handpicked-ui-design`. Codex shows its model only the names of skills, so there it may need a hint: type `$` and choose it.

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

Your answers win. What you leave open, it takes from the project, then from the content.

The values are in one file, [`tokens.css`](skills/handpicked-ui-design/assets/tokens.css): light, warm, cool and dark pages, photo grounds, phones, mock-ups of native apps, Persian and Arabic.

## What it has learned so far

One person picked 133 designs by 77 designers: 130 interfaces and three identity boards. Each was analysed and coded, and every designer had one vote. Some of the firm findings of version 2.0.0, by share of the designers:

- **96 %** let one thing lead each view: a figure, a chart, a picture or a sentence. Probably a little less, because the coding had no way to say "not visible" here.
- **94 %** use no clear shadow. Most part blocks by a step in tone instead.
- **89 %** give pictures and interface one palette, so the colour comes from the product.
- **73 %** keep the main button neutral on light ground, so the accent stays free to mark data, a choice or a state. The skill makes it near-black.
- **70 %** leave more room inside a block than between blocks.

This is one taste, measured, and not the truth about design. When the next designs say something else, the rules follow in a new version. The rules carry a tag that says how firmly each is known, and the counts are in [`evidence.md`](skills/handpicked-ui-design/references/evidence.md).

Android, macOS, Windows, watchOS, brutalist and Material had no designs in the collection. They follow the platforms' own guidance or the habits of the genre, and the agent tells you so when you use them.

## Update

```bash
claude plugin update handpicked-ui-design@handpicked-ui-design
```

```bash
codex plugin marketplace upgrade handpicked-ui-design
```

```bash
npx skills update handpicked-ui-design
```

## License

[MIT](LICENSE)
