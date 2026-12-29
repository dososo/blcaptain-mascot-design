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
  .sub.en {font-size:37px;letter-spacing:0;font-weight:600}
  .hero {right:58px;top:34px;width:678px}
  .icons {height:100vh;display:grid;grid-template-columns:repeat(5,1fr);gap:32px;padding:48px;background:#fffaea}
  .icons img {width:100%;border-radius:23%}
  .paper {display:grid;grid-template-columns:520px 1fr;gap:30px;padding:36px;background:#e0f6ef}
  .paper>img {width:520px}
  .right {display:grid;grid-template-rows:1fr auto;gap:30px}
  .stickers {width:979px}
  .turn {display:flex;justify-content:space-evenly;align-items:center;background:#fffbe6}
  .turn img {width:26%;height:249px;object-fit:contain}
`
const splash = `<svg width="1600" height="660" viewBox="0 0 1600 660" fill="none">
  <ellipse cx="1175" cy="581" rx="400" ry="48" fill="#117cf8"/>
  <ellipse cx="1170" cy="581" rx="290" ry="32" stroke="#54cbff" stroke-width="8"/>
  <ellipse cx="1160" cy="581" rx="200" ry="17" fill="#4fcfff"/>
  <path d="M878 120q9 42 45 45q-36 5 -45 47q-5 -42 -45 -47q40 -3 45 -45M1474 454q8 37 38 41q-33 6 -38 41q-5 -35 -38 -41q31 -4 38 -41" fill="#ffe234"/>
  <path d="M1391 68q4 26 29 29q-24 4 -29 30q-4 -26 -30 -30q25 -3 30 -29" fill="white"/>
</svg>`
function header(en) {
  return `<div class="sky">${splash}
    <div class="logo">BLCaptain<b>✳</b><span>${en ? 'CODEX SKILL' : 'MASCOT DESIGN'}</span></div>
    <div class="title ${en?'en':''}">${en?'Mascot<br>Design':'万物有戏'}</div>
    <div class="sub ${en?'en':''}">${en?'Give everyday things a personality.':'一枚图标，一个会接话的角色。'}</div>
    ${image('puddle/11','hero')}</div>`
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
    for (const lang of ['zh','en']) await poster(lang,1600,660,header(lang==='en'))
    const icons = Array.from({length:10},(_,i)=>image('icons/'+String(i+1).padStart(2,'0'))).join('')
    await poster('icons',1624,688,'<div class="icons">'+icons+'</div>')
    const views = [1,2,3].map(i=>image('puddle/0'+i)).join('')
    await poster('puddle',1601,1630,`<div class="paper">${image('puddle/character-board')}
      <div class="right"><div class="turn">${views}</div>${image('puddle/sticker-board','stickers')}</div></div>`)
  } finally {await browser.close()}
}
render().catch(e=>{console.error(e.message);process.exitCode=1})
