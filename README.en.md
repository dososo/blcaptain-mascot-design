<p align="center">
  <a href="README.md">中文</a> · <strong>English</strong>　 <a href="https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-icon-starter-3.1.1.zip"><strong>Starter kit</strong></a> · <a href="https://github.com/dososo/blcaptain-mascot-design/releases/tag/v3.1.1">Releases</a>
</p>

![Mascot Design. A yellow rain boot leaps into a puddle.](docs/art/en.jpg)

**Mascot Design** is a Codex skill that turns an everyday idea into an app icon and a character with a life of its own. Describe what your product does. The skill finds a gesture that fits, then carries that character through three views and nine stickers you can send in a chat.

> Anything can be a mascot. Anything can be a reaction.

[![Ten app icons. A popcorn carton, a pufferfish, a bat, a rabbit and a mailbox above an ink drop, a chameleon, a walrus, a rain boot and a kitten.](docs/art/icons.jpg)](examples/icons)

The **popcorn carton** starts shaking before the punchline. The **mailbox** swears it can keep a secret, but its flag goes up first. The **chameleon** checks every new color against the tip of its tail.

[Browse the ten icons](examples/icons)　·　[Download the Puddle sample](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-icon-example-3.1.1.zip)　·　[Art direction guide in Chinese](skills/mascot-design-icon/references/art.md)

## Start with one sentence

```text
Use $mascot-design-icon
to design a mascot for an app
that gets kids out in the rain.
Show the icon first. Include
both boards, nine stickers
and the full bundle.
```

Meet **Puddle (踩踩)**. Everybody else walks around puddles. This little boot aims for every single one. The golden cuff, side loop and chunky green sole make it recognizable even from behind. For “Yay!” the whole boot jumps out of the water. For “I'm spent,” even the cuff gives up.

[![Puddle’s character board, palette and rainy-day scene on the left. Three views and nine chat reactions on the right.](docs/art/puddle.jpg)](examples/puddle)

<p align="center">
  <a href="examples/puddle/character-board.png">Character board</a> · <a href="examples/puddle/sticker-board.png">Sticker board</a> · <a href="examples/puddle/05.png">“Yay!” PNG</a>
</p>

Can you still tell who it is and what it's doing at **32 pixels**? At **64 pixels**, compare rounded and circular crops, light and dark backgrounds, and grayscale. Hide the name and see what reads first. On narrow screens, [open the original preview](examples/puddle/preview.png) at 100% zoom to check the intended sizes.

<p align="center">
  <a href="examples/puddle/preview.png"><img width="448" src="examples/puddle/preview.png" alt="Simulated 32 and 64 pixel icons on light and dark backgrounds, with grayscale at the right"></a>
</p>

## Your first project

Use a Codex session that can read and write local files, view images and generate them. The skill includes no model or image credits. Available tools and costs depend on your existing service. Only share materials you have permission to use, and keep confidential files away from external services.

1. **[Download the starter kit](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-icon-starter-3.1.1.zip)** and extract it. Open [START-HERE.en.md](starter/START-HERE.en.md) for copyable install and verification prompts. The interactive offline HTML guide is in Chinese.
2. **Pick a project.** For a first try, open the extracted directory that contains both the guide and the `mascot-design-icon` folder in Codex. For an existing project, copy that folder to the project root and open the project. Review the files, then send the project-only install request from the guide. If a copy already exists, compare versions before changing anything.
3. **Start a new chat.** Check that Codex discovered `.agents/skills/mascot-design-icon/SKILL.md` at version **3.1.1**. The skill appears as **吉祥物与应用图标**. Try the brief above with your own idea.

Already use skills? Grab the [skill ZIP](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-icon-3.1.1.zip) or copy the entire [mascot-design-icon folder](skills/mascot-design-icon) from this repository into your project's `.agents/skills/` directory.

## Ask for just what you need

| Try asking | What you get |
| --- | --- |
| “Just an icon for my movie journal.” | Square PNGs at 1024, 64 and 32 pixels, plus a size preview |
| “Give this boot nine ways to reply.” | Nine transparent, text-free PNGs and a 3 × 3 sheet with captions |
| “Design a full mascot kit for my app.” | Icons, original art, a hero illustration, three views, nine stickers, two Chinese-language boards, character notes and a guide for future work |
| “Same character, one new sticker saying ‘On my way!’” | A separate new pose based on the original art and notes, with the original preserved |

**Three views plus nine reactions.** In a full bundle, `角色/01.png` through `03.png` are the views. Files `04.png` through `12.png` are the stickers. Look in `输出` for both boards. Save `原画.png` and `输出/续作.md` for future changes.

The [public sample](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-icon-example-3.1.1.zip) puts Puddle's three icon sizes, preview, two boards and twelve transparent PNGs in one `puddle` folder. The examples include AI-assisted artwork. Results vary by generation. These are static designs and simulated previews. Prepare and test platform-specific assets before submitting an app.

<details>
<summary><strong>For developers · Source, exports and packaging</strong></summary>

[Skill entry](skills/mascot-design-icon/SKILL.md) · [Delivery guide](skills/mascot-design-icon/references/delivery.md) · [Character template](skills/mascot-design-icon/references/example.json) · [Export scripts](skills/mascot-design-icon/scripts)

The host generates images. The sheet splitter uses Node.js and sharp. Board rendering also needs Playwright, Chrome or its matching Chromium build, and Chinese fonts. Use only trusted local layouts. Dependencies are not bundled. Try the existing icon from the repository root with a new output directory.

```sh
node skills/mascot-design-icon/scripts/board.cjs examples/icons/09.png preview-out
python3 tools/package.py
```

The first command uses the rendering dependencies above. The second uses only the Python 3 standard library to build three ZIPs and a checksum file in an empty `dist/` directory. The [showcase layout](tools/showcase.cjs) uses Playwright and local fonts. Running it updates `docs/art/`. You can install the skill without running these commands.

</details>

## About the author

Independently created and maintained by **爆裂队长NEXT (BLCaptain)**. After 15 years in product management, I now build products with a team of AI agents. I work on AI and HarmonyOS and share what worked, what broke and what I learned.

[GitHub @dososo](https://github.com/dososo)　·　[X @thinkszyg](https://x.com/thinkszyg)　·　[Feedback and issues](https://github.com/dososo/blcaptain-mascot-design/issues)　·　[Public contact page](https://github.com/dososo/blcaptain-measure-cjk#关于作者)

More from BLCaptain　[Wényàng](https://wenyang.net)　·　[Zhangfa](https://github.com/dososo/blcaptain-zhangfa)　·　[Measure](https://github.com/dososo/blcaptain-measure-cjk)　·　[Color Formula](https://github.com/dososo/blcaptain-color-formula)

## License

- The skill instructions, functional references, configuration and code use [Apache-2.0](LICENSE).
- Original documentation, showcase material and sample artwork use [CC BY 4.0](LICENSE-docs) to the extent of the author's rights. Credit “Mascot Design by BLCaptain,” link the [source](https://github.com/dososo/blcaptain-mascot-design) and [license](https://creativecommons.org/licenses/by/4.0/), and indicate any changes.

Using this skill does not automatically apply those licenses to your inputs or new work. Names and trademarks in unofficial design studies belong to their owners. No affiliation or endorsement is implied. See [NOTICE](NOTICE).
