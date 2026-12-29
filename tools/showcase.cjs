// 只排入仓库里的成品。无远程字体、第三方图片或网络请求。
const fs = require('node:fs')
const path = require('node:path')
const { chromium } = require('playwright')
const root = path.resolve(__dirname, '..')
const image = (file, cls = '') => {
  const png = fs.readFileSync(path.join(root, 'examples', file + '.png'))
  return '<img class="' + cls + '" src="data:image/png;base64,' + png.toString('base64') + '">'
}

const style = `
  * {box-sizing:border-box}
  body {margin:0;overflow:hidden;font-family:Arial,"PingFang SC",sans-serif}
  .sky {height:100vh;position:relative;background:#0858e8;color:white}
  .sky>* {position:absolute}
  .logo {left:99px;top:75px;font:900 32px/1 "Arial Black",Arial;letter-spacing:-1px}
  .logo b {color:#ffdf36;margin:0 19px;font-family:Arial}
  .logo span {font:700 27px/1 Arial;letter-spacing:4px}
  .title {left:94px;top:203px;font:900 175px/1.18 "PingFang SC",sans-serif;-webkit-text-stroke:9px;letter-spacing:1px}
  .title.en {left:96px;top:156px;font:900 146px/.96 "Arial Rounded MT Bold",Arial;letter-spacing:1px;-webkit-text-stroke:3px}
  .sub {left:106px;top:482px;font-size:41px;letter-spacing:2px;font-weight:600}
  .sub.en {top:503px;font-size:39px;letter-spacing:0}
  .hero {right:102px;top:19px;height:625px;transform:rotate(-6deg)}
  .icons {display:grid;grid-template-columns:repeat(3,1fr);gap:30px;padding:48px;background:#fff9e9}
  .strip {height:100vh;display:grid;grid-template-columns:repeat(3,1fr);font-weight:900}
  .strip section {position:relative;text-align:center;background:#c5edff;color:#003878;isolation:isolate}
  .strip section:nth-child(2) {background:#075be4;color:white}
  .strip section:nth-child(3) {background:#ffe469;color:#543500}
  .strip small {display:block;font:900 27px/1 Arial;letter-spacing:4px;margin-top:46px}
  .strip img {position:absolute;left:11%;width:78%;top:100px;height:335px;object-fit:contain}
  .strip strong {position:absolute;inset:auto 0 43px;font:900 60px/1.15 "PingFang SC",Arial;-webkit-text-stroke:2px}
  .strip.en strong {font:900 49px/1.2 "Arial Rounded MT Bold",Arial;letter-spacing:-2px;-webkit-text-stroke:1px}
  .strip section:before {content:"";position:absolute;width:70%;height:36px;top:398px;left:15%;border-radius:50%;background:#2893ff38;z-index:-1}
  .strip section:nth-child(2):before {background:#65daff66}
  .strip section:nth-child(3):before {background:#faac2a80}
  .strip.pop img {top:91px;height:338px}
  .strip.pop.zh strong {font-size:54px;letter-spacing:-1px}
  .strip.pop.en strong {font-size:46px}
  .strip.pop section:before {left:24%;width:52%;top:402px;height:26px}
  .strip.boot section:nth-child(2):before {top:376px;height:62px;box-shadow:0 0 0 8px #075be4,0 0 0 12px #65daff}
  .strip.boot section:nth-child(3):before {top:386px;height:26px}
  .strip.boot section:nth-child(3) img {top:114px}
  .strip.boot section:nth-child(3):after {content:"z  Z";font:900 53px "Arial Rounded MT Bold",Arial;position:absolute;right:87px;top:108px;transform:rotate(-15deg)}
  .icons img, .portrait {width:100%;border-radius:23%}
  .portrait {display:block}
  .paper {display:grid;grid-template-columns:520px 1fr;gap:30px;padding:36px;background:#e0f6ef}
  .paper>img {width:520px}
  .right {display:grid;grid-template-rows:1fr auto;gap:30px}
  .stickers {width:979px}
  .turn {display:flex;justify-content:space-evenly;align-items:center;background:#fffbe6}
  .turn img {width:26%;height:249px;object-fit:contain}
`
const lights = `<svg width="1600" height="660" viewBox="0 0 1600 660">
  <ellipse cx="1198" cy="608" rx="234" ry="22" fill="#0644bc"/>
  <path d="M952 109q9 42 45 45q-36 5 -45 47q-5 -42 -45 -47q40 -3 45 -45M1427 450q8 37 38 41q-33 6 -38 41q-5 -35 -38 -41q31 -4 38 -41" fill="#ffe234"/>
  <path d="M1483 45q4 26 29 29q-24 4 -29 30q-4 -26 -30 -30q25 -3 30 -29" fill="white"/>
</svg>`
function header(en) {
  return `<div class="sky">${lights}
    <div class="logo">BLCaptain<b>✳</b><span>${en ? 'AGENT SKILL' : '吉祥物设计技能'}</span></div>
    <div class="title ${en?'en':''}">${en?'Mascot<br>Design':'万物有戏'}</div>
    <div class="sub ${en?'en':''}">${en?'One icon. Nine stickers. Two boards.':'一枚图标，九张表情，两张展示板。'}</div>
    ${image('replies/pop-11','hero')}</div>`
}
async function render() {
  const out = path.join(root, 'docs', 'art')
  fs.mkdirSync(out, {recursive:true})
  const browser = await chromium.launch({channel:'chrome'}).catch(() => chromium.launch())
  try {
    const page = await browser.newPage({offline:true})
    async function poster(name, width, height, body) {
      await page.setViewportSize({width, height})
      await page.setContent('<meta charset="utf-8"><style>'+style+'</style>'+body)
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all([...document.images].map(i=>i.decode()))
      })
      await page.screenshot({path:path.join(out,name+'.jpg'),type:'jpeg',quality:94})
    }
    function comic(name, lang, style, prefix, ids, words) {
      const panels = ids.map((id,i)=>`<section><small>0${i+1}</small>${image(prefix+id)}<strong>${words[i]}</strong></section>`)
      return poster(name+'-'+lang,1560,580,`<div class="strip ${style} ${lang}">${panels.join('')}</div>`)
    }
    for (const lang of ['zh','en']) await poster(lang,1600,660,header(lang==='en'))
    const icons = ['01','02','09','04','08','03','05','10','07'].map(i=>image('icons/'+i)).join('')
    await poster('icons',1236,1236,'<div class="icons">'+icons+'</div>')
    for (const [name, id] of [['seed','dandelion'], ['fish','02'], ['boot','09']]) {
      await poster(name, 320, 320, image('icons/'+id, 'portrait'))
    }
    for (const lang of ['zh','en']) {
      await comic('pop-chat',lang,'pop','replies/pop-',['05','06','10'],lang==='zh'
        ? ['这片能吓到我？','那段过了吗？','我没哭，桶漏了。'] : ['Scared? Me?', 'Is it over?', 'My bucket leaks!'])
      await comic('chat',lang,'boot','puddle/',['05','09','12'],lang==='zh'
        ? ['只踩一个。','这算游泳吗？','抱我回去。'] : ['Just one.','Am I swimming?','Carry me?'])
    }
    const views = [1,2,3].map(i=>image('puddle/0'+i)).join('')
    await poster('puddle',1601,1630,`<div class="paper">${image('puddle/character-board')}
      <div class="right"><div class="turn">${views}</div>${image('puddle/sticker-board','stickers')}</div></div>`)
  } finally {await browser.close()}
}
render().catch(e=>{console.error(e.message);process.exitCode=1})
