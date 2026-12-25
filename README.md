<a href="https://behkha.github.io/handpicked-ui-design/"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/behkha/handpicked-ui-design/gh-pages/readme/still.webp"><img src="https://raw.githubusercontent.com/behkha/handpicked-ui-design/gh-pages/readme/line.webp" width="100%" alt="A line with two cherries sweeps over three pages. Left of it each page as the model builds it by itself, right of it the same page with this skill."></picture></a>

# Handpicked

A UI design skill for Claude Code, Codex and other coding agents. Its rules are learned from designs picked by hand, and they change when the collection does.

**[Grab the line yourself →](https://behkha.github.io/handpicked-ui-design/)**

## Before and after

<table>
<tr><th>Without</th><th>With</th></tr>
<tr><td width="50%"><a href="https://behkha.github.io/handpicked-ui-design/pairs/#tuppence"><img src="https://raw.githubusercontent.com/behkha/handpicked-ui-design/gh-pages/readme/phones-without.webp" alt="Three phone apps: money on a dark green card, a swimming pool with a yellow lane, a street in outlined cards"></a></td><td width="50%"><a href="https://behkha.github.io/handpicked-ui-design/pairs/#tuppence"><img src="https://raw.githubusercontent.com/behkha/handpicked-ui-design/gh-pages/readme/phones-with.webp" alt="The same three apps: spending as five copper blocks, a small swimmer for every taken place in the pool, one large picture of a ladder"></a></td></tr>
<tr><td width="50%"><a href="https://behkha.github.io/handpicked-ui-design/pairs/deliveries/without.html"><img src="https://raw.githubusercontent.com/behkha/handpicked-ui-design/gh-pages/img/deliveries-desk-without-1440.webp" alt="A delivery dashboard with a green sidebar and small cards"></a></td><td width="50%"><a href="https://behkha.github.io/handpicked-ui-design/pairs/deliveries/with.html"><img src="https://raw.githubusercontent.com/behkha/handpicked-ui-design/gh-pages/img/deliveries-desk-with-1440.webp" alt="The same dashboard: 121 of 184 as a field of small parcels, nine of them red, beside it the late deliveries to decide"></a></td></tr>
<tr><td width="50%"><a href="https://behkha.github.io/handpicked-ui-design/pairs/oncall/without.html"><img src="https://raw.githubusercontent.com/behkha/handpicked-ui-design/gh-pages/img/oncall-desk-without-1440.webp" alt="A page for on-call alerts: headline at the left, a card at the right, amber buttons"></a></td><td width="50%"><a href="https://behkha.github.io/handpicked-ui-design/pairs/oncall/with.html"><img src="https://raw.githubusercontent.com/behkha/handpicked-ui-design/gh-pages/img/oncall-desk-with-1440.webp" alt="The same page: Only one phone rings, in large letters over a dark street with one lit window"></a></td></tr>
<tr><td width="50%"><a href="https://behkha.github.io/handpicked-ui-design/pairs/agents/without.html"><img src="https://raw.githubusercontent.com/behkha/handpicked-ui-design/gh-pages/img/agents-desk-without-1440.webp" alt="A tool for AI agents with a dark sidebar, small text and a yellow box"></a></td><td width="50%"><a href="https://behkha.github.io/handpicked-ui-design/pairs/agents/with.html"><img src="https://raw.githubusercontent.com/behkha/handpicked-ui-design/gh-pages/img/agents-desk-with-1440.webp" alt="The same tool: Refund $248.00 to Marta Lindqvist, in large letters, one black button to approve it"></a></td></tr>
</table>

One brief, one model (Claude Sonnet 5.6), one run per side, nothing retouched. On the right the skill, version 4.0.0, was called by name. [All 15 pairs](https://behkha.github.io/handpicked-ui-design/pairs/), with their briefs and both pages; ten of the briefs come from the trials the skill was written with, the list says which.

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

Your words and your project's own design system come first. The skill decides what they leave open.

Claude Code usually opens the skill by itself: with Claude Sonnet in 56 of 63 test sessions. To be sure, begin your request with `/handpicked-ui-design`. Codex shows its model only the names of skills, so there it may need a hint: type `$` and choose it.

<details>
<summary><b>How it decides</b></summary>

It answers three questions, from your words and your project, and opens the file for each:

| Question | Directions |
|---|---|
| What is it? | dashboard, landing page, admin panel, community, web app, shop, data app, content, finance, tracker, booking, productivity, AI assistant, device, brand |
| Where does it run? | web, mobile web, iOS, Android, macOS, Windows, watchOS |
| How should it look? | minimal, editorial, luxury, brutalist, playful, futuristic, corporate, experimental, glass, Material, soft, cinematic, technical, bold, natural |

Your answers win. What you leave open, it takes from the project, then from the content.

The values are in one file, [`tokens.css`](skills/handpicked-ui-design/assets/tokens.css): light, warm, cool and dark pages, photo grounds, phones, mock-ups of native apps, Persian and Arabic.

![The same money app in five directions: soft, bold and playful on the web, a technical Mac app, a natural Apple Watch app](docs/five-directions.png)

One brief, built five times. What changed is where it runs and how it should look.

</details>

<details>
<summary><b>What it has learned so far</b></summary>

One person picked 206 designs by 138 designers: 189 interfaces, five identity boards and twelve single parts such as a card or a widget. Each was analysed and coded, and every designer had one vote. Some of the findings of version 4.0.0, by share of the designers:

- **94 %** let one thing lead each view: a figure, a chart, a picture or a sentence. Probably a little less, because the coding had no way to say "not visible" here.
- **88 %** use no clear shadow. Most part blocks by a step in tone instead.
- **83 %** give pictures and interface one palette, so the colour comes from the product.
- **74 %** keep the main button neutral on light ground, so the accent stays free to mark data, a choice or a state. The skill makes it near-black.
- **66 %** leave more room inside a block than between blocks.
- **84 %** start headlines at the left edge on phones, but only **46 %** on landing pages. The skill asks for the left edge where people work.
- **19 %** have no interface colour at all, and **37 %** of the newest designs. Version 3 asked for one accent, version 4 also allows none where goods, photos or art bring the colour.

This is one taste, measured, and not the truth about design. When the next designs say something else, the rules follow in a new version. The rules carry a tag that says how firmly each is known, and the counts are in [`evidence.md`](skills/handpicked-ui-design/references/evidence.md).

Android, Windows, brutalist and Material had no designs in the collection, macOS and watchOS one each. They follow the platforms' own guidance or the habits of the genre, and the agent tells you so when you use them.

</details>

<details>
<summary><b>Update</b></summary>

```bash
claude plugin update handpicked-ui-design@handpicked-ui-design
```

```bash
codex plugin marketplace upgrade handpicked-ui-design
```

```bash
npx skills update handpicked-ui-design
```

</details>

## License

[MIT](LICENSE)
