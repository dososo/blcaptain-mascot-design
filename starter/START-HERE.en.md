# Mascot Design · First run

This is the English companion to the Chinese offline guide. You need a Codex session that can read and write local files, generate images and inspect them. The skill does not include a model or image credits.

1. Extract the entire ZIP. For a first try, open the folder that contains this guide and **mascot-design-icon** as a project in Codex. To use an existing project, copy **mascot-design-icon** to the project root first, then open that project. If you see an existing folder with the same name, pause and compare versions.
2. Read the files before enabling the skill. To install it in this project only, send this request to Codex.

```text
Check that the mascot-design-icon folder in this project contains SKILL.md at version 3.1.1 and its companion files. Copy the whole folder into .agents/skills/mascot-design-icon under the project root. Stop if it already exists or anything is missing. Don't run scripts or change settings. Compare the copy with the source and report the installed path and version.
```

3. Open a **new chat in this project** and ask Codex to identify the discovered skill.

```text
Read the discovered mascot-design-icon skill. Report its installed SKILL.md path and version. If you cannot find it, say so. Do not use the unpacked source folder or generate any images yet.
```

Look for `.agents/skills/mascot-design-icon/SKILL.md` and version **3.1.1**. If they are missing, reopen Codex and check for a nested copy of the same folder. The display name is **吉祥物与应用图标**.

## First brief

```text
Use $mascot-design-icon to design a mascot for an app that reminds me to bring in the laundry before it rains. Show the app icon first. Then deliver a character board, a sticker board with nine reactions and the full bundle.
```

The default boards use Chinese captions. The individual stickers are transparent, with no captions. In the finished bundle, look for the icons in `输出`, the three views in `角色/01.png` through `03.png` and the nine stickers in `角色/04.png` through `12.png`. Keep the original `原画.png` and the notes in `输出/续作.md` for later changes.

The separate [Puddle sample ZIP](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-icon-example-3.1.1.zip) is a showcase selection. It puts all 18 PNGs, including 01–12, in a single `puddle` folder.

If images are missing, ask Codex which generation, viewing or export tools are available. Keep any completed files and resume from the missing step. Check your provider's terms and costs before generating images. Share only material you have permission to use.

[Project and examples](https://github.com/dososo/blcaptain-mascot-design/blob/main/README.en.md) · [Report an issue](https://github.com/dososo/blcaptain-mascot-design/issues)
