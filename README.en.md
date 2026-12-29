<p align="center">
  <a href="README.md">中文</a> · <strong>English</strong>　<a href="https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-first-lesson-3.1.2.zip"><strong>Puddle lesson ZIP</strong></a>
</p>

[![Mascot Design. Pop wears 3D glasses in the front row. One icon. Nine stickers. Two boards.](docs/art/en.jpg)](examples/README.en.md#pop)

**Most people take popcorn to the movies. Ours bought a front-row ticket.**

Give your AI agent a little direction. “Draw a popcorn mascot for my movie journal. Pop loves horror movies and is terrified of them.”

[![Pop laughs, “Scared? Me?” Peeking over the rim, “Is it over?” Then, through tears, “My bucket leaks!”](docs/art/pop-chat-en.jpg)](examples/replies/pop.md)

**Save a transparent sticker**<br>
Opening · [Scared? Me?](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/pop-05.png)<br>
Midway · [Is it over?](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/pop-06.png)<br>
Credits · [My bucket leaks!](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/pop-10.png)

<details>
<summary><strong>The credits roll. How many stars did Pop give it?</strong></summary>

<p align="center">
  <a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/pop-08.png"><img width="164" src="examples/replies/pop-08.png" alt="Pop hugs a red heart"></a>
</p>

**“Five stars for the sound. My eyes were closed.”** Pop posts the review and books the same seat for the sequel. [Save the heart](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/pop-08.png)

</details>

**Mascot Design** is an [Agent Skill](https://agentskills.io/specification) for **Claude, Codex, Gemini CLI, GitHub Copilot and other AI agents**. Tell it who your product helps and how. Pick an icon and turn that character into nine stickers, two presentation boards and a kit for future stories.

**[Choose your agent](#agents)** · [Draw Pop](#start) · [First lesson with Puddle](starter/START-HERE.en.md) · [What you get](#kit) · [Eight briefs](docs/guide.en.md) · [Downloads](#downloads)

<a name="start"></a>

## How do you make popcorn look scared?

Give it somewhere to hide. When Pop laughs, the whole kernel nearly jumps out of the bucket. When things get scary, only two eyes and two hands peek over the rim. **You can measure Pop’s courage by how much popcorn you see.**

```text
Use the skill called
mascot-design-icon.
Draw Pop, a popcorn
mascot for my
movie journal.
Pop scares easily but
always sits up front.
Draw Pop laughing,
about to tumble out
of a red-and-white
striped bucket.
Show a square icon
and a size preview.
Wait for my pick.
```

[![Pop’s app icon, five colors and three views on the left. Nine sticker poses on the right.](docs/art/cast-pop.jpg)](examples/replies/pop.md)

**[Icon](examples/icons/01.png)** · [Character board](docs/art/boards/pop-role.jpg) · [Sticker board](docs/art/boards/pop-stickers.jpg) · [All nine stickers](examples/replies/pop.md) · [Make the full kit](docs/guide.en.md#kit)

## Who’s up next?

| [![A dandelion blowing a seed away](docs/art/seed.jpg)](docs/studio.en.md#seed) | [![A pufferfish holding its breath](docs/art/fish.jpg)](examples/replies/puff.md) | [![A yellow boot splashing in water](docs/art/boot.jpg)](starter/START-HERE.en.md) |
| :---: | :---: | :---: |
| **[Find<br>an idea](docs/studio.en.md#seed)** | **[Act<br>it out](examples/replies/puff.md)** | **[Lesson<br>one](starter/START-HERE.en.md)** |
| Puffball blows a curl away. | Puff tries not to laugh. Blub! | Just one puddle. How deep? |

<a name="agents"></a>

## Which agent are you using?

- **Working on a computer?** [Get Puddle’s first lesson](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-first-lesson-3.1.2.zip), extract it and open `START-HERE.html`. Pick your agent and installation scope, then copy the location-specific request. You can try a sticker offline first.
- **Using Claude on the web?** [Get the skill-only ZIP](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-3.1.2.zip). Use the [upload route](starter/START-HERE.en.md#claude-web). No local project is needed.
- **Ready to draw?** Check that `mascot-design-icon` is enabled. Start a new chat to [draw Pop](#start) or [work through Puddle’s lesson](starter/START-HERE.en.md). Check the small preview before you go ahead.

<details>
<summary>Install locations, other agents and what we tested</summary>

Copy the entire `mascot-design-icon` folder into **one** parent listed below. The top line is for this project. The second line starts at your home folder and applies across projects.

| Agent | Project / Personal |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills`<br>`~/.claude/skills` |
| [Codex](https://developers.openai.com/codex/skills) | `.agents/skills`<br>`~/.agents/skills` |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `.gemini/skills`<br>`~/.gemini/skills` |
| [VS Code](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) | `.github/skills`<br><code>~/.copilot/<wbr>skills</code> |

In Claude Code, type `/mascot-design-icon`. In Codex, use the skills menu or `$mascot-design-icon`. In Gemini CLI, use `/skills reload` then `/skills list`. In VS Code’s GitHub Copilot Chat, type `/` to look it up.

**Other agents** · For [Agent Skills](https://agentskills.io/specification) clients use the skill folder or importer their docs specify. If your agent can read a folder but has no skill loader, ask it to read `mascot-design-icon/SKILL.md` and follow the linked files in this session. That is manual use.

**What we checked** · Codex CLI 0.154.0 and Claude Code 2.1.296 discovered the skill in both project and personal folders in isolated tests. Other routes follow the linked documentation. Finding a skill does not verify image generation or export.

</details>

**To make new art**, your agent needs image generation, image viewing and a way to save files. The included exporter uses Node.js, sharp, Playwright, Chrome or Chromium, and Chinese fonts. Check tool access, data handling and fees first. Models and credits come from your provider. A text-only session can plan the character and write briefs.

## First lesson · Where did the toe go?

Pop needs a bucket to hide in. If your friend sees a bucket in Puddle’s rain boot, it’s time for a redraw. Follow [seven steps with Puddle](starter/START-HERE.en.md) from the first splash to the walk home.

<details>
<summary><strong>Try a quick test. At icon size, do you see a boot or a bucket?</strong></summary>

[![Puddle jumps in, sinks past the toe and flops over. “Just one.” “Am I swimming?” “Carry me?”](docs/art/chat-en.jpg)](examples/replies/puddle.md)

Keep the answer a secret. Save the [size preview](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/preview.png) and view it at 100%. Can you see the toe? Can you tell the sole from the splash?

- **Still a bucket?** Try “Keep the colors and expression. Bring the toe forward and show the dark green tread. Show both small versions side by side.”
- **It reads as a boot?** Pick the image and say “Use this design for a hero scene, front, side and back views and nine text-free transparent stickers. Include the icons, both boards and a full kit.”

[![Puddle’s character design, palette and rainy-day scene alongside three views and nine replies.](docs/art/puddle.jpg)](examples/replies/puddle.md)

**[Character board](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/character-board.png)** · [All nine replies](examples/replies/puddle.md) · [Sticker board](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/sticker-board.png) · [File-by-file guide](docs/guide.en.md#files)

For “I’m spent”, open `puddle/12.png` in the sample. To draw another pose later, keep your own original, views and continuation notes.

</details>

<a name="kit"></a>

## What do I get?

**Take the icon to your app, the boards to your team and the stickers to your group chat.** [Check each file against Puddle’s sample](docs/guide.en.md#files).

| Qty | Files and uses |
| :-: | --- |
| 2 | **Original and hero**<br>`原画.png` anchors future art.<br>`主视觉.png` is a wide banner. |
| 3 | **App icons** · `输出/`<br>`图标-1024.png` is the large square.<br>`图标-64.png` checks expression.<br>`图标-32.png` checks silhouette. |
| 1 | **Preview** · `输出/`<br>`实寸预览.png` compares light and dark backgrounds, masks and grayscale at 100% zoom. |
| 3 | **Views** · `角色/`<br>`01.png`, `02.png` and `03.png` show the front, side and back on transparent backgrounds. |
| 9 | **Stickers** · `角色/`<br>`04.png` through `12.png` are transparent, text-free reactions ready to send. |
| 2 | **Boards** · `输出/`<br>`角色展示板.png` presents the character and palette.<br>`表情包展示板.png` pairs each pose with a reply. |
| 2 | **Wordmarks** · `输出/`<br>`字标-黑.png` for light backgrounds.<br>`字标-白.png` for dark ones. |
| 2 | **References**<br>`角色.json` maps colors and captions to files.<br>`输出/续作.md` explains what to keep in the next drawing. |

For one character with nine stickers and automatic black and white wordmarks, the quick layout includes **24 files** (22 PNGs, one JSON file and one Markdown file). A custom board adds `版面.html`, bringing a full custom layout to **25**. Puddle’s original **27** also included a local viewer and process notes. Counts exclude the ZIP.

**Smaller brief?** Icon export gives three square PNGs and one preview. A sticker set gives nine individual PNGs and one board. The lesson includes **18 sample images** to practice with. When you commission your own kit, look for a delivery table listing the actual files and any gaps.

## Anything can be a mascot. Anything can be a reaction.

[![Pop, Puff, Puddle, Hush, Chomp, Dusk, Pip, Purl and Swatch in a three-by-three grid.](docs/art/icons.jpg)](examples/README.en.md)

**[Nine characters, nine three-frame challenges →](examples/README.en.md)** Each has a brief, a palette, three views and nine reactions. Pick three poses to tell a story, then compare your cut with mine.

[Tell a rabbit a secret](examples/replies/hush.md) · [Catch Chomp raiding the fridge](examples/replies/chomp.md) · [Add a pose of your own](docs/guide.en.md#extra)

## Row one is crying. Row two is trying not to laugh.

Puff the pufferfish promised Pop a straight face. Pick a reply to send.

<p align="center">
  <a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/puff-05.png"><img width="28%" src="examples/replies/puff-05.png" alt="Puff inflates both cheeks to hold in a laugh"></a>
  <a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/puff-06.png"><img width="28%" src="examples/replies/puff-06.png" alt="A few bubbles slip out"></a>
  <a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/puff-08.png"><img width="28%" src="examples/replies/puff-08.png" alt="Puff doubles over laughing"></a>
</p>

**[Hold it → One bubble → Lost it. See all nine reactions](examples/replies/puff.md)**

Something is shaking in row three, too. Even the seat cushion is trying to hide a grin.

[![Giggles, a smirking theater seat in flat color, cut paper and plush.](docs/art/chair.jpg)](docs/studio.en.md#chair)

[How a seat smiles](docs/studio.en.md#chair) · [How a dandelion loses a hairdo](docs/studio.en.md#seed) · [Three changes that made a difference](docs/studio.en.md#revisions)

<a name="downloads"></a>

## Which download do I need?

**Here for Pop? [Save a sticker directly](examples/replies/pop.md).** The bilingual lesson and the sample ZIP both feature Puddle, so the filenames match the walkthrough. Sample boards and some filenames are in Chinese.

| Goal | How to use it |
| --- | --- |
| [Puddle’s lesson · ~24 MB](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-first-lesson-3.1.2.zip) | Open `START-HERE.html` to try a sticker, install the skill and compose a brief |
| [Skill only](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-3.1.2.zip) | [Choose a route](starter/START-HERE.en.md#install). Locally, copy the folder. On Claude web, upload this ZIP intact |
| [Puddle sample](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-example-3.1.2.zip) | Open `puddle` for three icon sizes, preview, two boards, three views and nine poses |

<details>
<summary>Original gallery, 90 transparent stickers and checksums</summary>

[The original ten sets](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-gallery-10.zip) total about 115 MB. Extract everything and open `index.html` to browse in English or Chinese. Each set has 20 PNGs and two supporting files. The gallery includes all [90 stickers](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-stickers-90.zip). For just the stickers, the latter is about 26 MB.

The archive keeps the full original cast. The current gallery features nine. The 27-file tour documents a full production project. Public downloads contain selections from that work.

[Lesson, skill and sample checksums](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/FIRST-LESSON-SHA256SUMS.txt) · [Gallery and sticker checksums](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/GALLERY-SHA256SUMS.txt) · [Release archive](https://github.com/dososo/blcaptain-mascot-design/releases/tag/v3.1.1)

</details>

These examples include AI-assisted artwork. Results vary. They show static designs and simulated small sizes. Prepare and test assets on the target platform before submitting an app.

## Who’s next?

Pop is back for the sequel. In the next seat, a stapler with a fear of needles is already shaking. What did it see before the movie even started? [Suggest an everyday object and a funny habit](https://github.com/dososo/blcaptain-mascot-design/issues). Issues are public, so keep unreleased product details private.

**Star** this repository to find it again. For new characters and sketches from the cutting room floor, follow [BLCaptain on GitHub](https://github.com/dososo) or [say hi on X](https://x.com/thinkszyg).

<details>
<summary><strong>For developers · Source, exports and packaging</strong></summary>

[Skill entry](skills/mascot-design-icon/SKILL.md) · [Delivery guide](skills/mascot-design-icon/references/delivery.md) · [Character template](skills/mascot-design-icon/references/example.json) · [Export scripts](skills/mascot-design-icon/scripts)

The host generates images. The sheet splitter uses Node.js and sharp. Board rendering also needs Playwright, Chrome or its matching Chromium build, and Chinese fonts. Use only trusted local layouts. Dependencies are not bundled. Try the existing icon from the repository root with a new output directory.

1. **Render the size preview** with `node skills/mascot-design-icon/scripts/board.cjs examples/icons/09.png preview-out`.
2. **Build the three current ZIPs** with `python3 tools/package.py`. This step needs only the Python 3 standard library. Start with an empty `dist/` directory for the lesson, skill, Puddle sample and `FIRST-LESSON-SHA256SUMS.txt`.

The gallery and stickers are separate collections of finished art. The [bilingual covers, comic strips and icon grid script](tools/showcase.cjs) uses Playwright and local fonts. Running it updates `docs/art/`. You can install the skill without running these commands.

</details>

## About the author

Independently created and maintained by **爆裂队长NEXT (BLCaptain)**.

[GitHub @dososo](https://github.com/dososo) · [X @thinkszyg](https://x.com/thinkszyg) · [Feedback and issues](https://github.com/dososo/blcaptain-mascot-design/issues) · [Public contact page](https://github.com/dososo/blcaptain-measure-cjk#关于作者)

More from BLCaptain　[Wényàng](https://wenyang.net) · [Zhangfa](https://github.com/dososo/blcaptain-zhangfa) · [Measure](https://github.com/dososo/blcaptain-measure-cjk) · [Color Formula](https://github.com/dososo/blcaptain-color-formula)

## License

- The skill instructions, functional references, configuration, lesson styles and code use [Apache-2.0](LICENSE).
- Original documentation, showcase material and sample artwork use [CC BY 4.0](LICENSE-docs) to the extent of the author's rights. Credit “Mascot Design by BLCaptain,” link the [source](https://github.com/dososo/blcaptain-mascot-design) and [license](https://creativecommons.org/licenses/by/4.0/), and indicate any changes.

Using this skill does not automatically apply those licenses to your inputs or new work. Names and trademarks in unofficial design studies belong to their owners. No affiliation or endorsement is implied. See [NOTICE](NOTICE).
