<p align="center">
  <strong>中文</strong> · <a href="README.en.md">English</a>　<a href="https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-first-lesson-3.1.2.zip"><strong>下载第一课</strong></a> · <a href="https://github.com/dososo/blcaptain-mascot-design/releases/tag/v3.1.1">存档</a>
</p>

![万物有戏 · 一枚图标，一个会接话的角色。黄色雨靴正往水洼里跳。](docs/art/zh.jpg)

**万物有戏** 是一款面向 **Claude、Codex、Gemini CLI、GitHub Copilot 等 AI Agent** 的[吉祥物设计技能](https://agentskills.io/specification)。说一句你的产品帮谁做什么，先看一枚应用图标。选定主角，再让它演九个动作，带走两张展示板和一套能接着画的文件。

**[按工具安装](#agents)** · [跟着画](starter/START-HERE.md) · [交付清单](#kit) · [挑表情](examples/README.md) · [八种用法](docs/guide.md) · [下载](#downloads)

## 说好只踩一个

雨停了。小黄靴「踩踩」答应只踩一个水洼。它忘了先问水有多深。

[![踩踩跳进水洼说「只踩一个。」水漫过了鞋面，它问「这算游泳吗？」最后瘪在地上说「抱我回去。」](docs/art/chat-zh.jpg)](examples/replies/puddle.md)

今天的你是哪一张？点开另存透明 PNG。

[只踩一个](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/05.png) · [这算游泳吗](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/09.png) · [抱我回去](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/12.png)

<details>
<summary><strong>回家路上，又出现了一个水洼。猜猜它怎么选？</strong></summary>

<p align="center">
  <a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/11.png"><img width="176" src="examples/puddle/11.png" alt="刚才还要抱的踩踩又冲了出去"></a>
</p>

「放我下来！这个我认识！」刚刚还瘪着的靴筒一下就弹直了。[拿走这张「冲呀！」](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/11.png)

</details>

<a name="start"></a>

## 给它一场戏，先画一秒钟

要是你在做一款鼓励孩子雨天出门的应用，可以从这一句开始。**黄雨靴**让人认出它，**专挑水洼踩**让人记住它。

```text
请使用技能
mascot-design-icon。
我做了个小朋友雨天
出门探险的应用。
主角是一只黄色雨靴，
黄翻口，深绿齿底，
专挑水洼踩。
先画它刚踩出水花
那一刻的图标。
给我看方图和小图预览，
等我选定再继续。
```

<a name="agents"></a>

## 我用的 Agent 怎么装？

- **在电脑项目里用**　[下载离线第一课](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-first-lesson-3.1.2.zip)，完整解压，双击 `从这里开始.html`。选 Claude Code、Codex、Gemini CLI 或 VS Code 里的 GitHub Copilot，再选使用范围，安装请求会自动填好目录。还没装也能先存张表情。
- **在 Claude 网页版用**　[下载纯技能 ZIP](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-3.1.2.zip)，按[上传步骤](starter/START-HERE.md#claude-web)启用，省去本地项目安装。
- **开始画**　确认已启用 `mascot-design-icon`，新对话发上面的雨靴委托。先看一张小图，喜欢再继续。

<details>
<summary>查看安装目录、其他 Agent 的用法和实测范围</summary>

把整个 `mascot-design-icon` 文件夹复制到一个父目录即可。每行上面是项目目录，下面是个人目录，`~` 代表你的主目录。

| 工具 · 官方说明 | 项目目录 / 个人目录 |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills`<br>`~/.claude/skills` |
| [Codex](https://developers.openai.com/codex/skills) | `.agents/skills`<br>`~/.agents/skills` |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `.gemini/skills`<br>`~/.gemini/skills` |
| [VS Code](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) | `.github/skills`<br>`~/.copilot/skills` |

Claude Code 输入 `/mascot-design-icon`。Codex 用技能菜单或 `$mascot-design-icon`。Gemini CLI 先发 `/skills reload` 再发 `/skills list`。VS Code 的 GitHub Copilot 对话里输入 `/` 查找。

**其他 AI Agent**　支持 [Agent Skills](https://agentskills.io/specification) 的工具，按它的说明导入或放到对应目录。只会读文件的工具，可以让它在本次对话里打开 `mascot-design-icon/SKILL.md` 并按需读取引用文件。这属于手动使用，不会自动安装。

**验证范围**　已在隔离环境实测 Codex CLI 0.154.0、Claude Code 2.1.296 的项目和个人目录发现。其他入口依据对应官方说明。发现技能后，还要单独确认本次对话能否出图、导出。

</details>

**要画新图**，当前对话得能看图、生图、保存文件。随包导出工具用到 Node.js、sharp、Playwright、Chrome 或 Chromium 及中文字体。请先核对服务权限、费用和素材去向。技能不含模型或额度。纯文字对话可以先做构思和绘图指令。

## 朋友说「这是个水桶」怎么办？

先别告诉他答案。打开[小图预览](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/preview.png)，存到电脑按 100% 看。鞋头露出来了吗？鞋底和水花还分得开吗？

- **看成水桶了**，就说「保留配色和表情，让鞋头再往前探，露出深绿的齿底。新旧两版并排缩小给我看。」
- **一眼就认出来了**，点明选哪张，接着说「用这张定稿画主视觉、正侧背三视图、九张无字透明表情，交付图标、两张展示板和完整作品包。」

[![左边是踩踩的造型、配色和雨天场景。右边是三视图与九张贴纸。](docs/art/puddle.jpg)](examples/replies/puddle.md)

**[放大角色板](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/character-board.png)**　·　[九张任选](examples/replies/puddle.md) · [放大表情板](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/sticker-board.png)　·　[逐件对照作品包](docs/guide.md#files)

想回「累扁了」，打开样例的 `puddle/12.png`。想再画一张，留好自己作品包的原画、三视图和续作说明。

<a name="kit"></a>

## 这套设计，最后交给我什么？

**图标给产品，展示板给团队，九张表情给群里那个最爱接话的人。** [逐个查文件名、可选件和实物图 →](docs/guide.md#files)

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

[![九位主角。踩踩、小声、阿嚼，爆米、鼓鼓、夜兜，红豆邮差、绒团、调色尾。](docs/art/icons.jpg)](examples/README.md)

**[九个案例，九道三格故事题 →](examples/README.md)**　每位都有委托、配色、三视图和九张表情。试着挑三张讲完一件事，再翻开我的选法。

[让兔子听秘密](examples/replies/hush.md)　·　[抓到偷开冰箱的阿嚼](examples/replies/chomp.md)　·　[给自己的角色加一张](docs/guide.md#extra)

## 一句「出事了」，谁来演？

[![爆米戴上眼镜、偷看、哭花了脸。红豆邮差收信、塞满、闭嘴。绒团从毛线里窥看、藏好、扑出去。](docs/art/encore.jpg)](examples/README.md)

- [爆米](examples/replies/pop.md) 买了恐怖片的票。开场戴好眼镜，正片全靠偷看，散场哭得比主角还惨。
- [红豆邮差](examples/replies/post.md) 收到第一封信时笑眯眯。到第九十九封，信箱满了，嘴也闭紧了。
- [绒团](examples/replies/yarn.md) 听见自己的名字，立刻缩回毛线球。露在外面的那截线偏偏动了一下。

再往前翻，还有一把靠坐垫偷笑的椅子。

[![笑场的三种做法，平面、纸雕和短绒。](docs/art/chair.jpg)](docs/studio.md)

[逛画室，看七件早期作品和三次改稿 →](docs/studio.md)　猜猜哪一稿把「憋气」画成了「求亲亲」。

<a name="downloads"></a>

## 我该下哪个？

**本地跟练选第一份，Claude 网页上传选第二份。** 只想先收图，拿第三份。

| 想做什么 | 拿到后怎么用 |
| --- | --- |
| [离线第一课 · 约 24 MB](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-first-lesson-3.1.2.zip) | `从这里开始.html`，选回复、复制安装请求、写自己的故事 |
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

「一台怕打针的订书机。」这题你会怎么画？欢迎[来出道题](https://github.com/dososo/blcaptain-mascot-design/issues)，写下**一样东西和它的小脾气**。公开讨论里记得给未发布产品保密。

喜欢就点仓库顶部的 **Star** 收藏。想看新角色和改稿过程，来 [GitHub 关注队长](https://github.com/dososo) 或在 [X 上找我](https://x.com/thinkszyg)。

<details>
<summary><strong>给开发者 · 查看源码、复跑导出和打包</strong></summary>

[技能入口](skills/mascot-design-icon/SKILL.md) · [交付方法](skills/mascot-design-icon/references/delivery.md) · [角色资料模板](skills/mascot-design-icon/references/example.json) · [导出脚本](skills/mascot-design-icon/scripts)

图像由宿主生成。分件脚本用 Node.js 和 sharp，排版另需 Playwright、Chrome 或配套 Chromium 以及中文字体。只用可信的本地静态版面。仓库不包含依赖。下面是在仓库根目录用现成图标试跑的方式，输出目录请用新名字。

1. **导出小图预览**　`node skills/mascot-design-icon/scripts/board.cjs examples/icons/09.png preview-out`
2. **打包当前三份下载**　`python3 tools/package.py` 只需 Python 3 标准库，会在空的 `dist/` 中创建离线第一课、纯技能包、踩踩示例包和 `FIRST-LESSON-SHA256SUMS.txt`。

十个角色的图册和贴纸包由之前的定稿单独整理。[封面和图标墙排版](tools/showcase.cjs)使用 Playwright 与本地字体，重新排版会更新 `docs/art/`。安装用户无需运行这些命令。

</details>

## 关于作者

**爆裂队长NEXT（BLCaptain）** 独立创作与维护。做了 15 年产品，现在和一支 AI 团队一起做产品，关注 AI 和鸿蒙生态，也分享实战里的弯路和收获。

[GitHub @dososo](https://github.com/dososo) · [X @thinkszyg](https://x.com/thinkszyg) · [反馈与建议](https://github.com/dososo/blcaptain-mascot-design/issues) · [公开联系页](https://github.com/dososo/blcaptain-measure-cjk#关于作者)

更多作品 [纹样](https://wenyang.net) · [章法](https://github.com/dososo/blcaptain-zhangfa) · [分寸](https://github.com/dososo/blcaptain-measure-cjk) · [调色公式](https://github.com/dososo/blcaptain-color-formula)

## 开源许可

- 技能入口、功能性参考、配置、入门页样式和脚本采用 [Apache-2.0](LICENSE)。
- 原创文档、展示内容和示例图在作者享有权利的范围内采用 [CC BY 4.0](LICENSE-docs)。使用示例可署名「万物有戏 · 爆裂队长NEXT（BLCaptain）」，附上[作品来源](https://github.com/dososo/blcaptain-mascot-design)和[许可链接](https://creativecommons.org/licenses/by/4.0/)，有修改请标明。

技能不会自动给你的输入和新作品套用上述许可。概念练习涉及的第三方名称和商标归各自权利人，不表示合作或背书。详见 [NOTICE](NOTICE)。
