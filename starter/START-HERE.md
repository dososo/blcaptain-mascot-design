[← 万物有戏](https://github.com/dososo/blcaptain-mascot-design/blob/main/README.md) · [English](START-HERE.en.md)

# 第一课　说好只踩一个

雨停了。小黄靴答应只踩一个水洼。它忘了先问水有多深。

<p align="center"><a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/05.png"><img src="../examples/puddle/05.png" width="128" alt="好耶，跳进水里"></a> <a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/09.png"><img src="../examples/puddle/09.png" width="128" alt="水漫过了鞋面"></a> <a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/12.png"><img src="../examples/puddle/12.png" width="128" alt="瘪在地上走不动了"></a></p>

**「回家的路还长，走得动吗？」** 点一张替它回答。打开后右键或长按保存 PNG。

试试把第三张拖到聊天输入框，先别发。四周应该透出聊天底色。你刚刚用到的，正是接下来要学着设计的东西。

**只想练眼力？** 直接读第 3、4、5 步，用现成的图挑一次稿。**要画新图**，当前对话得能看图、生图、保存文件。随包导出工具用到 Node.js、sharp、Playwright、Chrome 或 Chromium 及中文字体。请先核对服务权限、费用和素材去向。技能不含模型或额度。纯文字对话可以先做构思和绘图指令。

<a name="install"></a>

## 1　给踩踩找个工作间

**在电脑项目里用**　下载[离线第一课](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-first-lesson-3.1.2.zip) 或[纯技能 ZIP](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-3.1.2.zip)，完整解压到新文件夹。先读技能文件，在 `mascot-design-icon` 里找到 `SKILL.md`。第一课里的 `从这里开始.html` 可以帮你自动填好安装请求。

1. 用你的工具打开**包含** `mascot-design-icon` 的那一层作为项目。已有项目就先把整个技能文件夹放到项目最外层，遇到同名先停。
2. 在表里找你用的工具。只在这里画，选第一行的项目目录。这台电脑的多个项目都要用，选第二行的个人目录。`~` 指你的个人主目录，只需装一处。
3. 把整个 `mascot-design-icon` 文件夹复制到所选父目录下面。也可以把下面话术的方括号换成表中的**一个目录**，发给有读写权限的助手。

| 工具 · 官方说明 | 项目目录 / 个人目录 |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills`<br>`~/.claude/skills` |
| [Codex](https://developers.openai.com/codex/skills) | `.agents/skills`<br>`~/.agents/skills` |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `.gemini/skills`<br>`~/.gemini/skills` |
| [VS Code](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) | `.github/skills`<br>`~/.copilot/skills` |

Claude Code 输入 `/mascot-design-icon`。Codex 用技能菜单或 `$mascot-design-icon`。Gemini CLI 先发 `/skills reload` 再发 `/skills list`。VS Code 的 GitHub Copilot 对话里输入 `/` 查找。

> 请把项目最外层的 mascot-design-icon 整个文件夹复制到【替换成表中一个父目录】下面。先核对技能名、3.1.2 版本和配套文件。缺的父目录可以创建。遇到重名、缺件、无权限就停下说明。不覆盖、不运行脚本、不改配置。复制后比对文件，告诉我已安装的 SKILL.md 路径和版本。

比如选 Claude Code 的项目目录，最后应是 `.claude/skills/mascot-design-icon/SKILL.md`。留意别套两层同名文件夹。

<a name="claude-web"></a>

**Claude 网页版**　先检查[纯技能 ZIP](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.2/mascot-design-icon-3.1.2.zip) 的内容。把这份原始 ZIP 通过「Plugins → Add → Upload plugin」上传并启用。旧侧栏可走「Customize → Skills → + → Create skill → Upload a skill」。确认已开放代码执行、文件创建及组织权限。第一课 ZIP 留在电脑上看。[Claude 官方步骤](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

**其他 AI Agent**　支持 [Agent Skills](https://agentskills.io/specification) 的工具，按它的说明导入或放到对应目录。只会读文件的工具，可以让它在本次对话里打开 `mascot-design-icon/SKILL.md` 并按需读取引用文件。这属于手动使用，不会自动安装。

## 2　新对话先点名

在同一项目或账号里新建对话。有技能菜单就先选中它。手动使用时，把文件夹再指给助手。先发这一句。

> 检查本次对话能否使用 mascot-design-icon。告诉我实际读到的名称、版本和安装位置，看不到就说明。区分已启用技能和手动打开的文件。分别检查能否看图、生图、保存文件、运行展示板导出工具，未实测的标出来。先不出图、不装工具、不付费。

本地看安装路径和 **3.1.2** 版本是否吻合。Claude 网页版看技能列表里是否启用。没找到？检查同名文件夹有没有套两层，重开项目再试。碰到旧版先备份比对。只有文字也可以先拿下面的图练习。

**验证范围**　已在隔离环境实测 Codex CLI 0.154.0、Claude Code 2.1.296 的项目和个人目录发现。其他入口依据对应官方说明。发现技能后，还要单独确认本次对话能否出图、导出。

## 3　先画最想点开的那一秒

「画一只可爱的雨靴」还没说它为什么可爱。让小朋友绕着水洼走，它偏往水最深的地方跳。把这件事说给助手听。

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

**先停一下。** 有了方图和缩小的预览，先选动作。只拿到构思时，先确认环境支持出图。下面是以前完成的示例，每次生成都会有变化。

<p align="center"><a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/preview.png"><img src="../examples/puddle/preview.png" width="440" alt="在不同背景和裁切下对照小图"></a></p>

## 4　遮住名字，让朋友猜

有自己的图标就用自己的预览，跟练时可以把[样例预览](https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/preview.png)存到本地按 100% 查看。先问「看到了什么？在干吗？」别提前说雨靴。你能在 32 像素认出向前的鞋头、深绿齿底和往外蹦的水花吗？

**假如朋友说「一只水桶」**，先改轮廓，保留喜欢的部分。用自己的误读替换第一行。

```text
小图看着像水桶。
保留配色和表情，
让鞋头再往前探，
露出深绿的齿底。
新旧两版并排缩小看，
别盖掉原稿。
```

**认出来了**，再选定具体哪张。只要图标可以在这里结束。想做整套，附上选中的图，发下一段。

```text
就用我选中的这版。
以同一张定稿为准，
保留黄翻口和绿齿底。
画主视觉、正侧背三视图
和九张无字透明表情。
其中三张依次演出
跳进水洼、发现水太深、
累得靴筒瘪下去。
另交三档图标、实寸预览、
角色板和表情板。
保留原画和续作资料，
给我完整作品包。
```

## 5　找一张能回消息的图

<p align="center"><a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/character-board.png"><img src="../examples/puddle/character-board.png" width="240" alt="角色展示板"></a> <a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/sticker-board.png"><img src="../examples/puddle/sticker-board.png" width="240" alt="表情包展示板"></a></p>

先看角色板。背面没有表情，能靠翻口和绿鞋底认出它吗？再看表情板。把字挡住，哪张最像「一步也不想走了」？

- **在第一课里**，打开 [`puddle/12.png`](../examples/puddle/12.png) 对答案。想换「好耶」用 [`05.png`](../examples/puddle/05.png)。包里有 18 张 PNG，三档图标、预览、两张板、三视图和九张贴纸。
- **在自己的作品里**，如果拿到的是压缩包，先完整解压。看 `输出` 里的两张板。按 `角色.json` 的顺序到 `角色` 找单图。01–03 是转面，04–12 才是表情。你的第 12 张可能在笑。带走整包，续作还要用原画。

图在对话里，文件却找不到？把这句发回原对话。

> 请把这套成品的图标、两张展示板、九张单图和整包路径列出来，让我能逐个打开。帮我找出「累扁了」那一张。没有对应文件就直说，先别补画。

<details>
<summary>我做的是全套，怎么核对有没有缺件？</summary>

以一位主角、九张表情、自动黑白字标为例，快捷排版共 **24 件**（22 张 PNG、1 份 JSON、1 份 Markdown）。完整自排版还会保留 `版面.html`，共 **25 件**。踩踩原套另附作品首页和创作记录，所以是 **27 件**。压缩包外壳不计数。

| 交到你手里的东西 | 到哪里找，怎么用 |
| --- | --- |
| 原画与主视觉 · 2 件 | `原画.png` 是选定的方图原件，续画靠它认脸。`主视觉.png` 是独立横幅，适合放在产品介绍页。 |
| 应用图标 · 3 件 | 在 `输出/` 取 `图标-1024.png` 做大图，用 `图标-64.png` 和 `图标-32.png` 检查缩小效果。 |
| 实寸预览 · 1 件 | `输出/实寸预览.png` 对照深浅底、圆角、圆形与灰度。保存后按 100% 看。 |
| 三视图 · 3 件 | `角色/01.png`、`02.png`、`03.png` 依次是正面、侧面、背面，透明底，给后续画师对造型。 |
| 单张表情 · 9 件 | `角色/04.png` 到 `12.png`，九张无字透明图，一张一个动作。发消息直接取这里。 |
| 展示板 · 2 件 | `输出/角色展示板.png` 看造型、性格、配色和场景。`输出/表情包展示板.png` 看九个动作配哪九句回话。 |
| 透明字标 · 2 件 | `输出/字标-黑.png` 放浅底，`输出/字标-白.png` 放深底。 |
| 续作资料 · 2 件 | `角色.json` 查色值、动作编号和回话。`输出/续作.md` 记下下次换动作也要保留的特征。 |

</details>

## 6　「等等，前面还有一个！」

<details>
<summary>刚才还要抱。猜它下一秒会做什么？</summary>

<p align="center"><a href="https://raw.githubusercontent.com/dososo/blcaptain-mascot-design/main/examples/puddle/11.png"><img src="../examples/puddle/11.png" width="180" alt="踩踩又冲了出去"></a></p>

看，靴筒又弹起来了。这是原套第 11 号图。把两张连着看，鞋底还是那条绿鞋底，精力倒是充满了。

</details>

想给自己的角色**加一张**？附上 `原画.png`、三个转面和 `输出/续作.md`。手头只有样例时，可以改用 1024 图标和 01–03 作参考，告诉它你只有这些。

```text
请使用技能
mascot-design-icon。
延续我附图里的造型。
若附有续作说明，沿用
里面的设定。补画一张
「等等，前面还有一个！」
靴筒一下子弹了起来，
鞋尖已经朝向水洼。
另存透明单图，保留原套。
```

## 7　换你讲个故事

试试「帮新手照顾阳台花草的小水壶」。花盆在高处，它够不着。你会让它怎么办？

<details>
<summary>给我一点提示</summary>

让它踮脚，壶嘴用力往上翘，最后一滴刚好挂在叶尖。把第 3 步里的**产品、主角、动作**换成这三件事。解压后的网页还可以帮你把自己的想法拼成第一句话。

</details>

**做到一半停了？** 把这段交给能打开原项目的对话。

> 核对这个项目里已存的成品，按本次委托列出已完成、缺少和无法确认的项目。先告诉我缺什么、能否补齐。保留已完成文件，不重复生成，不自动安装软件或付费。

[八种用法](https://github.com/dososo/blcaptain-mascot-design/blob/main/docs/guide.md) · [查完整交付表](https://github.com/dososo/blcaptain-mascot-design/blob/main/docs/guide.md#files) · [去画室看改稿](https://github.com/dososo/blcaptain-mascot-design/blob/main/docs/studio.md) · [署名和许可](https://github.com/dososo/blcaptain-mascot-design/blob/main/NOTICE)
