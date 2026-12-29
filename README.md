<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a>　 <a href="https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-icon-starter-3.1.1.zip"><strong>下载新手包</strong></a> · <a href="https://github.com/dososo/blcaptain-mascot-design/releases/tag/v3.1.1">全部下载</a>
</p>

![万物有戏 · 一枚图标，一个会接话的角色。黄色雨靴正往水洼里跳。](docs/art/zh.jpg)

**万物有戏** 是给 Codex 用的吉祥物设计技能。说说你的产品是做什么的，它会从一个生活里的小动作出发，设计应用图标，再把同一个角色画成三视图和九张能发给朋友的表情。

> 万物皆可表情包，皆可 Mascot Design。

[![十枚图标。上排是爆米、鼓鼓、夜兜、小声和红豆邮差，下排是乌溜、调色尾、阿嚼、踩踩和绒团。](docs/art/icons.jpg)](examples/icons)

**爆米** 还没听到笑点，桶就开始抖了。**红豆邮差** 嘴上说保密，旗子却先竖了起来。**调色尾** 每见到一种新颜色，都要拿自己的尾巴比一比。

[查看十枚独立图标](examples/icons)　·　[下载「踩踩」示例包](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-icon-example-3.1.1.zip)　·　[阅读美术方法](skills/mascot-design-icon/references/art.md)

## 从一句话开始

```text
用 $mascot-design-icon
给雨天亲子出游应用设计吉祥物。
先看图标，再给我两张展示板、
九张表情和完整作品包。
```

我们给这只小雨靴起名叫 **踩踩**。别人绕开水洼，它偏要挨个踩。高靴筒、金黄翻口和深绿齿底让它转过身也认得出来。说「好耶」时整只靴子弹出水面，说「累扁了」时连靴筒都撑不住了。

[![左侧是踩踩的角色设计、色样和雨天场景。右侧是三视图与九张表情，从早呀到累扁了。](docs/art/puddle.jpg)](examples/puddle)

<p align="center">
  <a href="examples/puddle/character-board.png">角色板原图</a> · <a href="examples/puddle/sticker-board.png">表情板原图</a> · <a href="examples/puddle/05.png">取贴纸「好耶！」</a>
</p>

画完还要缩小看。先在 **32 像素** 下认角色、看动作，再到 **64 像素** 对照浅底、深底、圆角、圆形和灰度。遮住名字，看看第一眼读到了什么。窄屏会自动缩图，请[打开预览原图](examples/puddle/preview.png)按 100% 比例查看。

<p align="center">
  <a href="examples/puddle/preview.png"><img width="448" src="examples/puddle/preview.png" alt="踩踩的 32 和 64 像素模拟预览，上浅下深，最后一列是灰度"></a>
</p>

## 第一次用，跟着做就好

你需要能读写项目文件、看图和生成图片的 Codex。技能包不含模型或生图额度，费用和可用工具取决于你使用的服务。开始前请确认素材可用，保密内容不要发给外部服务。

1. **[下载新手包](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-icon-starter-3.1.1.zip)**，完整解压，双击打开 `从这里开始.html`。页面可离线阅读，安装和验证用的句子都能复制。
2. **选一个项目。** 第一次用，直接在 Codex 里打开同时放着引导页和 `mascot-design-icon` 文件夹的那一层。已有项目才需要先把整个技能文件夹复制到项目主目录，再打开项目。读过文件后，把引导页里的「仅本项目」安装请求发给 Codex。遇到同名目录先核对版本，别覆盖。
3. **开一个新对话。** 按引导确认发现的技能来自 `.agents/skills/mascot-design-icon/SKILL.md`，版本是 **3.1.1**。把上面那句里的应用换成你的想法，就能开始了。

熟悉技能安装的用户可以直接[下载纯技能包](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-icon-3.1.1.zip)，把整个 `mascot-design-icon` 放到项目的 `.agents/skills/` 下。也可以从仓库的 [skills 目录](skills) 取同一份。个人安装、旧版处理和找不到技能时的检查见[先读我](skills/mascot-design-icon/先读我.md)。

## 想拿什么，就说什么

| 你可以这样说 | 会拿到什么 |
| --- | --- |
| 「给观影手帐只做一枚图标。」 | 1024、64、32 像素方图和实寸预览 |
| 「让这只雨靴替我回九句话。」 | 九张无字透明 PNG 和一张带回话的九宫格合览 |
| 「给我的产品做一整套吉祥物。」 | 图标、原画、主视觉、三视图、九张表情、两张中文展示板、角色资料和续作说明 |
| 「沿用上次的角色，添一张『马上到』。」 | 指定原画和续作说明后，另存新动作，保留原稿 |

**三个视角和九个表情分开算。** 完整作品包里，`角色/01.png` 至 `03.png` 是转面，`04.png` 至 `12.png` 才是表情。两张板在 `输出` 里。下次接着画，请保留 `原画.png` 和 `输出/续作.md`。

[公开示例包](https://github.com/dososo/blcaptain-mascot-design/releases/download/v3.1.1/mascot-design-icon-example-3.1.1.zip)收录的是踩踩的三档图标、预览、两张板和十二张透明单件。文件集中在 `puddle` 文件夹。示例由 AI 辅助创作，每次生成会有变化。这里展示的是静态设计和模拟预览，应用上架还要按目标平台制作与实测。

<details>
<summary><strong>给开发者 · 查看源码、复跑导出和打包</strong></summary>

[技能入口](skills/mascot-design-icon/SKILL.md) · [交付方法](skills/mascot-design-icon/references/delivery.md) · [角色资料模板](skills/mascot-design-icon/references/example.json) · [导出脚本](skills/mascot-design-icon/scripts)

图像由宿主生成。分件脚本用 Node.js 和 sharp，排版另需 Playwright、Chrome 或配套 Chromium 以及中文字体。只用可信的本地静态版面。仓库不包含依赖。下面是在仓库根目录用现成图标试跑的方式，输出目录请用新名字。

```sh
node skills/mascot-design-icon/scripts/board.cjs examples/icons/09.png preview-out
python3 tools/package.py
```

第一条需要上述运行环境，第二条只用 Python 3 标准库，在空的 `dist/` 中创建三个压缩包和校验清单。[封面和画廊源码](tools/showcase.cjs)使用 Playwright 与本地字体，重新排版会更新 `docs/art/`。安装用户无需运行这些命令。

</details>

## 关于作者

**爆裂队长NEXT（BLCaptain）** 独立创作与维护。做了 15 年产品，现在和一支 AI 团队一起做产品，关注 AI 和鸿蒙生态，也分享实战里的弯路和收获。

[GitHub @dososo](https://github.com/dososo)　·　[X @thinkszyg](https://x.com/thinkszyg)　·　[反馈与建议](https://github.com/dososo/blcaptain-mascot-design/issues)　·　[公开联系页](https://github.com/dososo/blcaptain-measure-cjk#关于作者)

更多作品　[纹样](https://wenyang.net)　·　[章法](https://github.com/dososo/blcaptain-zhangfa)　·　[分寸](https://github.com/dososo/blcaptain-measure-cjk)　·　[调色公式](https://github.com/dososo/blcaptain-color-formula)

## 开源许可

- 技能入口、功能性参考、配置和脚本采用 [Apache-2.0](LICENSE)。
- 原创文档、展示内容和示例图在作者享有权利的范围内采用 [CC BY 4.0](LICENSE-docs)。使用示例可署名「万物有戏 · 爆裂队长NEXT（BLCaptain）」，附上[作品来源](https://github.com/dososo/blcaptain-mascot-design)和[许可链接](https://creativecommons.org/licenses/by/4.0/)，有修改请标明。

技能不会自动给你的输入和新作品套用上述许可。概念练习涉及的第三方名称和商标归各自权利人，不表示合作或背书。详见 [NOTICE](NOTICE)。
