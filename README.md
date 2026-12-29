<p align="center">
  <strong>中文</strong> · <a href="README.en.md">English</a>　<a href="https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-first-lesson-3.1.2.zip"><strong>雨靴第一课 ZIP</strong></a>
</p>

[![万物有戏 · 爆米花戴好红蓝眼镜，坐上第一排。一枚图标，九张表情，两张展示板。](docs/art/zh.jpg)](examples/README.md#pop)

**别人看电影吃爆米花。我们的爆米花，自己买了第一排。**

试着对 AI 说「给观影日记画一桶爆米花。它叫爆米，胆子小，偏偏爱看恐怖片。」

[![爆米先大笑「这片能吓到我？」接着躲在桶沿后面「那段过了吗？」最后哭着说「我没哭，桶漏了。」](docs/art/pop-chat-zh.jpg)](examples/replies/pop.md)

**点一句，存张透明表情**<br>
开场　[这片能吓到我？](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/pop-05.png)<br>
正片　[那段过了吗？](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/pop-06.png)<br>
散场　[我没哭，桶漏了。](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/pop-10.png)

<details>
<summary><strong>散场了。猜猜爆米给这部电影打了几颗星？</strong></summary>

<p align="center">
  <a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/pop-08.png"><img width="164" src="examples/replies/pop-08.png" alt="爆米抱着一颗红心"></a>
</p>

**「五星，全给音效。画面我没敢看。」** 写完影评，它又订了续集的第一排。[收下这颗心](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/pop-08.png)

</details>

**万物有戏** 是一款面向 **Claude、Codex、Gemini CLI、GitHub Copilot 等 AI Agent** 的[吉祥物设计技能](https://agentskills.io/specification)。说说你的产品帮谁做什么。先选一枚图标，再让同一个角色演九个动作，带走两张展示板和一套能接着画的文件。

**[按工具安装](#agents)** · [试画爆米](#start) · [雨靴第一课](starter/START-HERE.md) · [交付清单](#kit) · [八种用法](docs/guide.md) · [下载](#downloads)

<a name="start"></a>

## 一桶爆米花，怎么演出胆小？

给它一个能躲的地方。开心时整颗爆米花快跳出桶，害怕时两只手扒着桶沿，只敢露出眼睛。**同一条桶沿，交代了它是谁，也演出了它的胆量。**

```text
请使用技能
mascot-design-icon。
给观影日记做一桶爆米花。
它胆子小，
买票却只挑第一排。
先画它趴在红白条纹桶沿上
笑得快要跳出来的图标。
给我方图和小图预览，
等我选定再继续。
```

[![爆米从一枚图标到一套角色。左边是图标、五个色样和正侧背三视图，右边是九个动作。](docs/art/cast-pop.jpg)](examples/replies/pop.md)

**[看图标](examples/icons/01.png)** · [看角色板](docs/art/boards/pop-role.jpg) · [看表情板](docs/art/boards/pop-stickers.jpg) · [九张任选](examples/replies/pop.md) · [接着画整套](docs/guide.md#kit)

## 换个主角，你想先试哪一步？

| [![蒲公英吹走一粒种子](docs/art/seed.jpg)](docs/studio.md#seed) | [![鼓着腮帮的河豚](docs/art/fish.jpg)](examples/replies/puff.md) | [![踩水的黄雨靴](docs/art/boot.jpg)](starter/START-HERE.md) |
| :---: | :---: | :---: |
| **[呼呼<br>想点子](docs/studio.md#seed)** | **[鼓鼓<br>演情绪](examples/replies/puff.md)** | **[踩踩<br>第一课](starter/START-HERE.md)** |
| 蒲公英吹跑了自己的发型。 | 河豚没笑，气泡先跑了。 | 雨靴只踩一个水洼。多深？ |

<a name="agents"></a>

## 我用的 Agent 怎么装？

- **在电脑项目里用**　[下载踩踩的离线第一课](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-first-lesson-3.1.2.zip)，完整解压，双击 `从这里开始.html`。选 Claude Code、Codex、Gemini CLI 或 VS Code 里的 GitHub Copilot，再选使用范围，安装请求会自动填好目录。还没装也能先存张表情。
- **在 Claude 网页版用**　[下载纯技能 ZIP](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-3.1.2.zip)，按[上传步骤](starter/START-HERE.md#claude-web)启用，省去本地项目安装。
- **开始画**　确认已启用 `mascot-design-icon`，新对话里可以[画爆米](#start)，也可以[跟着踩踩练一遍](starter/START-HERE.md)。先看小图，喜欢再继续。

<details>
<summary>查看安装目录、其他 Agent 的用法和实测范围</summary>

把整个 `mascot-design-icon` 文件夹复制到一个父目录即可。每行上面是项目目录，下面是个人目录，`~` 代表你的主目录。

| 工具 | 项目目录 / 个人目录 |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills`<br>`~/.claude/skills` |
| [Codex](https://developers.openai.com/codex/skills) | `.agents/skills`<br>`~/.agents/skills` |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `.gemini/skills`<br>`~/.gemini/skills` |
| [VS Code](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) | `.github/skills`<br><code>~/.copilot/<wbr>skills</code> |

Claude Code 输入 `/mascot-design-icon`。Codex 用技能菜单或 `$mascot-design-icon`。Gemini CLI 先发 `/skills reload` 再发 `/skills list`。VS Code 的 GitHub Copilot 对话里输入 `/` 查找。

**其他 AI Agent**　支持 [Agent Skills](https://agentskills.io/specification) 的工具，按它的说明导入或放到对应目录。只会读文件的工具，可以让它在本次对话里打开 `mascot-design-icon/SKILL.md` 并按需读取引用文件。这属于手动使用，不会自动安装。

**验证范围**　已在隔离环境实测 Codex CLI 0.154.0、Claude Code 2.1.296 的项目和个人目录发现。其他入口依据对应官方说明。发现技能后，还要单独确认本次对话能否出图、导出。

</details>

**要画新图**，当前对话得能看图、生图、保存文件。随包导出工具用到 Node.js、sharp、Playwright、Chrome 或 Chromium 及中文字体。请先核对服务权限、费用和素材去向。技能不含模型或额度。纯文字对话可以先做构思和绘图指令。

## 新手第一课 · 鞋头去哪儿了？

爆米躲进桶里，电影就好看了。换到雨靴「踩踩」的课堂，朋友要是也看见了桶，就该改稿了。跟着[七步图文课](starter/START-HERE.md)，从踩出水花的那一秒，画到走不动的最后一步。

<details>
<summary><strong>先试一道题，缩小后它像雨靴，还是水桶？</strong></summary>

[![踩踩答应只踩一个。水漫过鞋面，踩踩问「这算游泳吗？」最后倒下说「抱我回去。」](docs/art/chat-zh.jpg)](examples/replies/puddle.md)

先别告诉他答案。打开[小图预览](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/preview.png)，存到电脑按 100% 看。鞋头露出来了吗？鞋底和水花还分得开吗？

- **看成水桶了**，就说「保留配色和表情，让鞋头再往前探，露出深绿的齿底。新旧两版并排缩小给我看。」
- **一眼就认出来了**，点明选哪张，接着说「用这张定稿画主视觉、正侧背三视图、九张无字透明表情，交付图标、两张展示板和完整作品包。」

[![左边是踩踩的造型、配色和雨天场景。右边是三视图与九张贴纸。](docs/art/puddle.jpg)](examples/replies/puddle.md)

**[放大角色板](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/character-board.png)**　·　[九张任选](examples/replies/puddle.md) · [放大表情板](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/sticker-board.png)　·　[逐件对照作品包](docs/guide.md#files)

想回「累扁了」，打开样例的 `puddle/12.png`。想再画一张，留好自己作品包的原画、三视图和续作说明。

</details>

<a name="kit"></a>

## 这套设计，最后交给我什么？

**图标给产品，展示板给团队，九张表情给群里那个最爱接话的人。** [用踩踩的实物图逐件对照 →](docs/guide.md#files)

| 件 | 资产文件与用途 |
| :-: | --- |
| 2 | **原画与主视觉**<br>`原画.png` 是选定的方图原件，续画靠它认脸。<br>`主视觉.png` 是独立横幅，适合放在产品介绍页。 |
| 3 | **应用图标** · `输出/`<br>`图标-1024.png` 做大图。<br>`图标-64.png` 看神情。<br>`图标-32.png` 辨轮廓。 |
| 1 | **实寸预览** · `输出/`<br>`实寸预览.png` 按 100% 看，比较深浅底、圆角、圆形和灰度效果。 |
| 3 | **三视图** · `角色/`<br>`01.png`、`02.png`、`03.png` 依次是正面、侧面、背面，透明底，方便画师核对造型。 |
| 9 | **单张表情** · `角色/`<br>`04.png` 到 `12.png`，一张一个动作。无字透明，发消息直接取这里。 |
| 2 | **展示板** · `输出/`<br>`角色展示板.png` 看造型、性格、配色和场景。<br>`表情包展示板.png` 看九个动作配哪九句回话。 |
| 2 | **透明字标** · `输出/`<br>`字标-黑.png` 放浅底。<br>`字标-白.png` 放深底。 |
| 2 | **续作资料**<br>`角色.json` 查色值、动作编号和回话。<br>`输出/续作.md` 记下换动作也要保留的特征。 |

以一位主角、九张表情、自动黑白字标为例，快捷排版共 **24 件**（22 张 PNG、1 份 JSON、1 份 Markdown）。完整自排版还会保留 `版面.html`，共 **25 件**。踩踩原套另附作品首页和创作记录，所以是 **27 件**。压缩包外壳不计数。

**只做图标**，导出三档方图和一张预览。**只做九张表情**，交九张单图和一张合览。第一课里有 **18 张练习用图**。委托自己的整套作品时，回复里还会列出本次实交文件和缺件。

## 万物皆可表情包，皆可 Mascot Design

[![九位主角。爆米、鼓鼓、踩踩，小声、阿嚼、夜兜，红豆邮差、绒团、调色尾。](docs/art/icons.jpg)](examples/README.md)

**[九个案例，九道三格故事题 →](examples/README.md)**　每位都有委托、配色、三视图和九张表情。试着挑三张讲完一件事，再翻开我的选法。

[让兔子听秘密](examples/replies/hush.md)　·　[抓到偷开冰箱的阿嚼](examples/replies/chomp.md)　·　[给自己的角色加一张](docs/guide.md#extra)

## 第一排在哭，第二排在憋笑

河豚「鼓鼓」答应爆米，绝不笑它。点一张，替鼓鼓回消息。

<p align="center">
  <a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/puff-05.png"><img width="28%" src="examples/replies/puff-05.png" alt="鼓鼓绷住脸颊，拼命憋笑"></a>
  <a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/puff-06.png"><img width="28%" src="examples/replies/puff-06.png" alt="嘴边漏出一串气泡"></a>
  <a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/replies/puff-08.png"><img width="28%" src="examples/replies/puff-08.png" alt="终于笑翻了"></a>
</p>

**[憋住 → 漏气 → 笑翻，去挑鼓鼓的九张表情](examples/replies/puff.md)**

第三排也在抖。这回连坐垫都翘起了嘴角。

[![笑场的三种做法，平面、纸雕和短绒。](docs/art/chair.jpg)](docs/studio.md#chair)

[看看椅子怎么笑](docs/studio.md#chair) · [看看蒲公英怎么把发型吹跑](docs/studio.md#seed) · [看三次改稿](docs/studio.md#revisions)

<a name="downloads"></a>

## 我该下哪个？

**想收爆米的表情？[直接挑一张](examples/replies/pop.md)。** 跟练包和单独示例用同一只雨靴，方便你对照教程找文件。

| 想做什么 | 拿到后怎么用 |
| --- | --- |
| [雨靴第一课 · 约 24 MB](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-first-lesson-3.1.2.zip) | `从这里开始.html`，选回复、复制安装请求、写自己的故事 |
| [只装技能](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-3.1.2.zip) | [按工具安装](starter/START-HERE.md#install)。本地复制整个技能文件夹，Claude 网页端上传这份 ZIP |
| [只看踩踩](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-example-3.1.2.zip) | `puddle` 里的三档图标、实寸预览、两张板、三视图和九个动作 |

<details>
<summary>收藏原版图册、90 张透明表情和校验文件</summary>

[原版十套图册](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-gallery-10.zip) 约 115 MB，完整解压后打开 `index.html`。可切换中英文。每套有 20 张 PNG 和两份资料，包含[原版 90 张贴纸](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-stickers-90.zip)的所有单图。只想斗图，后者约 26 MB。

这里保留了早期全部角色。当前图鉴精选九位。上面的 27 件清单对照的是当时的完整创作目录，公开下载收录的是精选文件。

[第一课、技能和示例校验值](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/FIRST-LESSON-SHA256SUMS.txt) · [图册和贴纸校验值](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/GALLERY-SHA256SUMS.txt) · [历史附件](https://github.com/dososo/blcaptain-mascot-design/releases/tag/v3.1.1)

</details>

示例含 AI 辅助创作，生成结果会有变化。图中是静态设计和小图模拟，提交应用前还需按平台要求制作和实测。

## 下一位，轮到谁？

爆米来看片子的续集，隔壁坐着一台怕打针的订书机。电影还没开始，它怎么就紧张起来了？欢迎[来出道题](https://github.com/dososo/blcaptain-mascot-design/issues)，写下**一样东西和它的小脾气**。公开讨论里记得给未发布产品保密。

喜欢就点仓库顶部的 **Star** 收藏。想看新角色和改稿过程，来 [GitHub 关注队长](https://github.com/dososo) 或在 [X 上找我](https://x.com/thinkszyg)。

<details>
<summary><strong>给开发者 · 查看源码、复跑导出和打包</strong></summary>

[技能入口](skills/mascot-design-icon/SKILL.md) · [交付方法](skills/mascot-design-icon/references/delivery.md) · [角色资料模板](skills/mascot-design-icon/references/example.json) · [导出脚本](skills/mascot-design-icon/scripts)

图像由宿主生成。分件脚本用 Node.js 和 sharp，排版另需 Playwright、Chrome 或配套 Chromium 以及中文字体。只用可信的本地静态版面。仓库不包含依赖。下面是在仓库根目录用现成图标试跑的方式，输出目录请用新名字。

1. **导出小图预览**　`node skills/mascot-design-icon/scripts/board.cjs examples/icons/09.png preview-out`
2. **打包当前三份下载**　`python3 tools/package.py` 只需 Python 3 标准库，会在空的 `dist/` 中创建离线第一课、纯技能包、踩踩示例包和 `FIRST-LESSON-SHA256SUMS.txt`。

十个角色的图册和贴纸包由之前的定稿单独整理。[双语封面、分镜与图标墙排版](tools/showcase.cjs)使用 Playwright 与本地字体，重新排版会更新 `docs/art/`。安装用户无需运行这些命令。

</details>

## 关于作者

**爆裂队长NEXT（BLCaptain）** 独立创作与维护。

[GitHub @dososo](https://github.com/dososo) · [X @thinkszyg](https://x.com/thinkszyg) · [反馈与建议](https://github.com/dososo/blcaptain-mascot-design/issues) · [公开联系页](https://github.com/dososo/blcaptain-measure-cjk#关于作者)

更多作品 [纹样](https://wenyang.net) · [章法](https://github.com/dososo/blcaptain-zhangfa) · [分寸](https://github.com/dososo/blcaptain-measure-cjk) · [调色公式](https://github.com/dososo/blcaptain-color-formula)

## 开源许可

- 技能入口、功能性参考、配置、入门页样式和脚本采用 [Apache-2.0](LICENSE)。
- 原创文档、展示内容和示例图在作者享有权利的范围内采用 [CC BY 4.0](LICENSE-docs)。使用示例可署名「万物有戏 · 爆裂队长NEXT（BLCaptain）」，附上[作品来源](https://github.com/dososo/blcaptain-mascot-design)和[许可链接](https://creativecommons.org/licenses/by/4.0/)，有修改请标明。

技能不会自动给你的输入和新作品套用上述许可。概念练习涉及的第三方名称和商标归各自权利人，不表示合作或背书。详见 [NOTICE](NOTICE)。
