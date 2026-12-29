// 以单件为唯一图源，按需使用本地浏览器排版。输出新目录，不访问网络。
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const assert=require('node:assert/strict')
const dep=name=>require(require.resolve(name,{paths:[__dirname,process.cwd(),
  path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node')]}))
const sharp=dep('sharp'),{chromium}=dep('playwright')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const pad=n=>String(n).padStart(2,'0')
const tag=(src,cls='')=>'<img class="'+cls+'" src="data:image/png;base64,'+src.toString('base64')+'">'
const palette=s=>{assert(/^#[0-9a-f]{6}$/i.test(s),'需要六位十六进制色值');return s}
async function picture(buf,name) {
  const m=await sharp(buf).metadata()
  assert(m.format==='png' && m.hasAlpha,name+' 需要透明 PNG')
  const rgba=await sharp(buf).toColourspace('srgb').ensureAlpha().raw().toBuffer()
  let clear=0,solid=0
  for(let j=3;j<rgba.length;j+=4){
    const a=rgba[j]
    if(a>=128){
      const p=(j-3)/4
      assert(p>=m.width && p<m.width*(m.height-1) && p%m.width!==0 && p%m.width!==m.width-1,name+' 触及边界，请检查描边或形体是否被截断')
    }
    if(a<5)clear++
    if(a>230)solid++
  }
  assert(clear>.04*m.width*m.height && solid>.02*m.width*m.height,'请检查空图或假透明 '+name)
  return rgba
}
async function icons(source){
  const icon=await sharp(source).metadata()
  assert(icon.width===icon.height && icon.width>=1024 && icon.format==='png' && (await sharp(source).stats()).isOpaque,'需不透明方图，至少 1024 像素')
  const out=new Map()
  for(const n of [1024,64,32])out.set('图标-'+n+'.png',await sharp(source).removeAlpha().resize(n,n).png().toBuffer())
  return out
}
function save(dest,out){
  fs.mkdirSync(path.dirname(dest),{recursive:true})
  fs.mkdirSync(dest)
  for(const [name,buf] of out)fs.writeFileSync(path.join(dest,name),buf,{flag:'wx'})
}
async function samples(browser,out){
  const page=await browser.newPage({viewport:{width:448,height:226},deviceScaleFactor:1,offline:true})
  try{
    const body=['#f5f5f5','#171820'].map(bg=>'<section style="background:'+bg+'">'+
      [32,32,64,64,64].map(n=>tag(out.get('图标-'+n+'.png'))).join('')+'</section>').join('')
    await page.setContent('<!doctype html><style>body{margin:0}section{height:113px;display:flex;align-items:center;justify-content:space-evenly}img{border-radius:23%}img:nth-child(even){border-radius:50%}img:last-child{filter:grayscale(1)}</style>'+body)
    await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
    out.set('实寸预览.png',await page.screenshot())
  }finally{await page.close()}
}
async function typeset(page,html,assets){
  assert(!/<(?:script|base|iframe|meta\s+http-equiv|object|embed|link)\b|\bon\w+\s*=|@import\b|\burl\s*\(/i.test(html),'请只用本机字体、内联样式与套装内的图片')
  const files=new Set(assets.keys())
  const body=html.replace(/(<img\b[^>]*?\ssrc\s*=\s*)(["'])([^"']+)\2/gi,(_,start,q,key)=>{
    assert(assets.has(key),'请核对图片路径 '+key)
    files.delete(key)
    return start+q+'data:image/png;base64,'+assets.get(key).toString('base64')+q
  })
  files.delete('字标.png')
  assert(!files.size,'排版缺图 '+[...files].join('、'))
  const guard=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'">`
  await page.setContent('<!doctype html>'+guard+body.replace(/<!doctype[^>]*>/i,''))
  const bad=await page.evaluate(async required=>{
    await document.fonts.ready
    const images=[...document.images]
    await Promise.all(images.map(i=>i.decode()))
    if(images.length<required)return ['未完整排入图标、横幅和全部角色件']
    const elements=[document.documentElement,document.body,...document.body.querySelectorAll('*')]
    return elements.filter(e=>{
      if(!e.clientWidth)return e.tagName==='IMG'
      const r=e.getBoundingClientRect()
      if(e.tagName==='IMG')return !r.height||r.top<-.5||r.left<-.5||r.right>innerWidth+.5||getComputedStyle(e).visibility==='hidden'
      return e.scrollWidth>e.clientWidth+2 || (getComputedStyle(e).overflowY!=='visible'&&e.scrollHeight>e.clientHeight+2)
    }).map(e=>e.tagName+' '+e.textContent.trim().slice(0,14))
  },assets.size-Number(assets.has('字标.png')))
  assert(!bad.length,'请检查版面出界、空图或溢出 '+bad.slice(0,5))
}
async function replies(page,d,poses){
  const [ink,paper,ground,fg]=d.版色
  const figures=d.动作.map((line,i)=>'<figure>'+tag(poses[i+3])+'<figcaption>'+esc(line)+'</figcaption></figure>').join('')
  const dots=d.色样.map(c=>'<i style="background:'+palette(c)+'"></i>').join('')
  await page.setContent(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>
    *{margin:0;box-sizing:border-box}
    body{background:${paper};color:${ink};padding:46px 56px 38px;font:800 34px/1.3 "Yuanti SC","PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif;overflow-wrap:anywhere;line-break:strict;text-wrap:balance}
    header,footer,aside{display:flex;align-items:center}
    header{justify-content:center;gap:20px}
    h1{font-size:58px;font-weight:750;line-height:1.2}
    b{position:relative;flex:none;border-radius:26px;background:${ground};color:${fg};padding:8px 20px;font-size:24px;transform:rotate(-5deg)}
    b:after{content:"";position:absolute;left:15px;bottom:-9px;width:20px;height:16px;background:inherit;clip-path:polygon(15% 0,100% 0,0 100%)}
    main{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:36px 48px;margin:38px 0 46px;text-align:center}
    img{display:block;width:100%;height:270px;object-fit:contain;object-position:50% 75%}
    figcaption{margin-top:10px;text-spacing-trim:trim-both}
    footer{justify-content:space-between;gap:22px;font:600 17px/1.5 "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif}
    span{opacity:.72}aside{flex:none}
    i{width:29px;height:29px;border-radius:50%;margin-left:-5px;border:2px solid ${paper};box-shadow:inset 0 0 0 1px ${ink}1f}
    .nine{padding-inline:42px}
    .nine main{grid-template-columns:repeat(3,minmax(0,1fr));gap:34px 28px;font-size:28px}
    .nine img{height:216px}
  </style><body class="${d.动作.length===9?'nine':''}"><header><h1>${esc(d.名字)}</h1><b>表情包</b></header><main>${figures}</main>
  <footer><span>${esc(d.产品)}　·　非官方概念设计</span><aside>${dots}</aside></footer></body></html>`)
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))})
  return page.screenshot({fullPage:true})
}
async function render(browser,src,dest,scale=2,custom){
  if(custom)assert(custom==="版面.html","可选的第三参数为 版面.html")
  assert(!fs.existsSync(dest),'请使用全新的输出目录')
  if(fs.statSync(src).isFile()){
    const out=await icons(fs.readFileSync(src))
    await samples(browser,out)
    return save(dest,out)
  }
  const at=name=>path.join(src,name)
  const d=JSON.parse(fs.readFileSync(at('角色.json'),'utf8'))
  for(const k of ['名字','产品','口头禅','性格','造型','动作标题','场景','提示','补充','边界','工艺'])
    assert(typeof d[k]==='string' && d[k].trim(),'缺文字 '+k)
  const list=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(t=>typeof t==='string' && t.trim())
  const count=d.动作?.length
  assert([6,9].includes(count)&&list(d.动作,count),'动作请填写九句回话，旧作可用六句')
  const required=Array.from({length:count+3},(_,i)=>pad(i+1)+'.png')
  const numbered=fs.readdirSync(at('角色')).filter(f=>/^\d+\.png$/i.test(f))
  const extraFiles=numbered.filter(f=>!required.includes(f))
  const missing=required.filter(f=>!numbered.includes(f))
  assert(!extraFiles.length&&!missing.length,[
    missing.length?'角色目录缺少 '+missing.join('、'):'',
    extraFiles.length?'有未排入的编号文件 '+extraFiles.join('、'):''
  ].filter(Boolean).join('，')+'，请核对角色资料与分件数量')
  if(!custom && count===9 && d.开篇===undefined)d.开篇='主视觉'
  assert(Array.isArray(d.色样)&&d.色样.length>=2 && d.色样.length<=6,'标准展示板支持二到六个色样')
  if(d.色名)assert(list(d.色名,d.色样.length),'色名与色样须一一对应')
  if(d.浅底)palette(d.浅底)
  assert(Number.isInteger(d.示范) && d.示范>=1 && d.示范<=count,'示范请用 1 至 '+count+' 的动作序号')
  const [ink,paper,ground,fg]=d.版色.map(palette)
  assert(fg,'版色顺序为文字、纸色、底栏、底栏文字')
  const source=fs.readFileSync(at('原画.png')),hero=fs.readFileSync(at('主视觉.png'))
  const scene=await sharp(hero).metadata(),aspect=scene.width/scene.height
  assert(scene.format==='png' && aspect>=1.7 && aspect<=2.4,'标准展示板需要约 2∶1 的主视觉横图')
  const out=await icons(source), poses=[], pixels=[]
  for(let i=1;i<=count+3;i++){
    const buf=fs.readFileSync(at('角色/'+pad(i)+'.png'))
    const decoded=await picture(buf,'角色 '+i)
    assert(!pixels.some(v=>v.equals(decoded)),'素材重复 '+i)
    pixels.push(decoded)
    poses.push(buf)
  }
  const label=fs.existsSync(at('字标.png'))?fs.readFileSync(at('字标.png')):null
  if(label)await picture(label,'字标')
  if(d.彩色字标)assert(label,'请提供已核对的透明彩色字标')
  if(d.视图)assert(list(d.视图,3),'请写三个视图名称')
  if(d.衬底)palette(d.衬底)
  if(d.连拍)assert(d.开篇,'连拍需指定开篇')
  await samples(browser,out)
  const nameSize=Math.min(88,Math.floor(202/Array.from(d.名字).length))
  const css=`
  *{box-sizing:border-box;margin:0}
  body{background:${paper};color:${ink};font:500 16px/1.48 "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif;-webkit-font-smoothing:antialiased}
  img{display:block;object-fit:contain}
  h1,h2,h3{font-weight:800;line-height:1.2}
  h1{font-size:${nameSize}px;letter-spacing:1px;font-weight:1000;-webkit-text-stroke:${nameSize<55?1:2}px;display:flex;align-items:center;transform:skewX(-9deg);font-family:"PingFang SC","Noto Sans CJK SC",sans-serif}
  .logofile{width:222px;height:122px;display:flex;align-items:center;justify-content:center;color:#000}
  .logofile img{height:121px;width:220px;object-fit:contain;filter:brightness(0)}
  .logofile h1{margin:0;width:auto;height:112px}
  .logofile.light{color:white}.logofile.light img{filter:brightness(0) invert(1)} h2{font-size:40px;letter-spacing:-1px}h3{font-size:23px}
  section,footer{padding:0 64px}
  header{height:${Math.round(912/aspect)}px;position:relative;background-image:url(data:image/png;base64,${hero.toString('base64')});background-size:cover;background-position:center}
  header div{padding:${d.收紧?'39px':'62px'} 0 0 62px;color:${d.反白?'#fff':ink};height:100%;
    background:linear-gradient(90deg,${d.反白?d.衬底?d.衬底+'F8 6%,'+d.衬底+'CC 24%':'rgba(0,0,28,.42)':d.衬底?d.衬底+'FC 0%,'+d.衬底+'EF 24%':'rgba(255,255,255,.24)'},transparent 47%)}
  header img,h1{height:124px;width:226px;margin:${d.收紧?'24px':'48px'} 0 ${d.收紧?'6px':'18px'} -6px;object-position:left center}
  header img{width:${d.彩色字标?'252px':'226px'};filter:${d.彩色字标?'none':d.反白?'brightness(0) invert(1)':'brightness(0)'}}
  header p{font-size:21px;font-weight:600;line-height:1.55;text-wrap:balance;max-width:310px}
  ${d.彩色字标&&!d.衬底?'header div{background:none}':''}
  .row,footer{display:flex;align-items:center;justify-content:space-between}
  .cap,footer{font-size:14px;font-weight:650;letter-spacing:1.3px}
  .intro{display:flex;flex-direction:${d.镜排?'row-reverse':'row'};align-items:center;justify-content:space-between;gap:60px;padding-top:55px;padding-bottom:55px}
  .icon{width:229px;height:229px;border-radius:23%;corner-shape:superellipse(1.6)}
  .intro article{flex:1}.intro h2{margin:10px 0 15px;font-size:34px}.intro p{font-size:17px;line-height:1.78;text-wrap:balance}
  .colors{margin-top:23px;display:flex;gap:10px}.colors div{flex:1}
  .color{border-radius:9px;height:32px;display:block;border:1px solid #0000000d}
  .colors small{display:block;font:600 13px/1.8 ui-monospace,monospace;letter-spacing:.3px}
  .bar{background:${ground};color:${fg}}
  .turn{padding-top:37px;padding-bottom:30px}
  .turn article{display:flex;gap:26px;padding-top:27px}
  figure{flex:1;text-align:center}
  figure img{height:166px;width:100%}
  figcaption{font-size:15px;line-height:1.5;margin-top:13px;letter-spacing:.8px}
  .poses{background:${d.冷底?'#BFD8FF':paper};padding-top:49px;padding-bottom:48px}
  .poses .row{align-items:baseline}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:34px 32px;margin-top:35px}
  .grid img{height:174px}
  .grid figcaption{font-size:17px;font-weight:650}
  .use{display:flex;align-items:center;justify-content:space-evenly;flex-direction:${d.镜排?'row-reverse':'row'};gap:24px;padding-top:36px;padding-bottom:36px}
  .use img{height:184px;width:221px}
  .use h2{font-size:35px;margin:12px 0}
  .use p{font-size:17px}
  .turn{background:${d.浅底||ground};color:${d.浅底?ink:fg}}
  .colors b{font-size:14px;display:block;margin-top:5px}.colors div{min-width:0}
  .turn img{height:193px}.turn figure{min-width:0}.turn figcaption{font-weight:600}
  .foot{display:flex;align-items:center;gap:15px}.foot img{border-radius:23%}.foot img:last-child{border-radius:50%}
  footer{height:106px}.grid figure{min-width:0}
  h2,h3,figcaption{font-family:"Yuanti SC","PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif}
  `
  const extra=`
  .panorama{width:100%;height:auto}
  .opening,.feature,.others,.byline{display:flex;align-items:center;gap:30px}
  .opening,.feature,.byline{justify-content:space-between;flex-direction:${d.镜排?'row-reverse':'row'}}
  .opening{padding-top:52px;padding-bottom:52px;background:${d.反白?ground:paper};color:${d.反白?fg:ink}}
  .opening article{flex:1;min-width:0}
  .opening article img,.opening h1{margin:28px 0 20px;width:100%;height:158px;object-position:left center;filter:${d.彩色字标?'none':d.反白?'brightness(0) invert(1)':'brightness(0)'}}
  .opening h1{filter:none;transform:none;letter-spacing:0;line-height:1.08}
  .opening p{font-size:25px;line-height:1.4;font-weight:700}
  .opening .icon{width:304px;height:304px}.star{width:370px;height:348px}
  .byline{background:${d.反白?ground:paper};padding:0 64px}.byline .opening{padding:32px 0;flex:1;min-width:0}
  .byline .opening article img,.byline h1{height:107px;margin:12px 0}
  .byline .icon{width:202px;height:202px}
  .byline+.intro,.opening:not(.cast)+.intro{padding-top:${d.反白?'42px':'4px'}}
  .ensemble,.feature,.strip{padding-top:45px;padding-bottom:45px}
  .ensemble{background:${d.冷底?'#BFD8FF':paper}}
  .ensemble h2{font-size:34px}
  .others,.shots{margin-top:32px;gap:14px}
  .ensemble figure,.shots figure{min-width:0}.others img{height:195px}
  .count5 img{height:154px}.count3 img{height:227px}
  .count6,.count7,.count8{flex-wrap:wrap;justify-content:center;row-gap:28px}
  .count6 figure{flex:0 0 calc((100% - 28px)/3)}
  .count7 figure,.count8 figure{flex:0 0 calc((100% - 42px)/4)}
  .count7 img,.count8 img{height:165px}
  .others figcaption,.shots figcaption{font-size:16px;font-weight:650;letter-spacing:0;text-wrap:balance}
  .strip,.feature{background:${ground};color:${fg}}
  .strip h2,.feature h2{font-size:34px;margin:10px 0}
  .strip p,.feature p{font-size:18px}.shots img{height:${d.连拍?.length===2?272:210}px}
  .feature figure{flex:0 0 270px}.feature img{height:226px}.feature article{flex:1}
  .feature+.ensemble,.intro+.ensemble{border-top:1px solid ${ink}24}
  .turn+.intro{padding-bottom:39px}
  .logofile h1{white-space:nowrap;transform:none;letter-spacing:0;justify-content:center}
`
  const fig=(p,s)=>'<figure>'+tag(poses[p])+'<figcaption>'+esc(s)+'</figcaption></figure>'
  const colors=`<div class="colors">${d.色样.map((v,k)=>'<div><span class="color" style="background:'+palette(v)+'"></span>'+(d.色名?'<b>'+esc(d.色名[k])+'</b>':'')+'<small>'+v+'</small></div>').join('')}</div>`
  const footer=`<footer><div class="foot">${[64,32,64].map(n=>tag(out.get('图标-'+n+'.png'))).join('')}</div><b>${esc(d.产品)}　·　${esc(d.名字)}</b><span>非官方概念设计</span></footer>`
  function layout(){
    const title=label?tag(label):'<h1>'+esc(d.名字)+'</h1>'
    const card=tag(out.get('图标-1024.png'),'icon')
    const head=`<article><span class="cap">${esc(d.产品)}　／　${esc(d.工艺)}</span>${title}<p>${esc(d.口头禅)}</p></article>`
    const words=`<article><h2>${esc(d.性格)}</h2><p>${esc(d.造型)}</p>${colors}</article>`
    const turns=`<section class="turn"><div class="row"><h3>${esc(d.转面标题||d.名字)}</h3><span class="cap">转面示意</span></div>
      <article>${(d.视图||['正面','转身','背面']).map((v,i)=>fig(i,v)).join('')}</article></section>`
    const frame=tag(hero,'panorama')
    const scene=`<article><span class="cap">${esc(d.场景)}</span><h2>${esc(d.提示)}</h2><p>${esc(d.补充)}</p></article>`
    const hasStory=!!d.连拍, story=d.连拍||[d.示范]
    assert(['主视觉','图标','角色'].includes(d.开篇),'请核对开篇')
    assert(!hasStory||Array.isArray(story)&&[2,3].includes(story.length)&&new Set(story).size===story.length&&story.includes(d.示范)&&story.every(v=>Number.isInteger(v)&&v>=1&&v<=count),'连拍需要二或三个不同动作编号，含示范')
    const role=d.开篇==='角色',icon=d.开篇==='图标'
    const act=n=>fig(n+2,d.动作[n-1])
    const rest=d.动作.map((_,i)=>i+1).filter(n=>!story.includes(n))
    const feature=hasStory?`<section class="strip"><div class="row">${scene}</div><div class="row shots">${story.map(act).join('')}</div></section>`:
      `<section class="feature">${role?'':act(d.示范)}${scene}</section>`
    const lead=`<section class="opening${role?' cast':''}">${head}${role?tag(poses[hasStory?0:d.示范+2],'star'):icon?card:''}</section>`
    const bio=`<section class="intro">${role?card:''}${words}</section>`
    const posesList=`<section class="ensemble"><h2>${esc(d.动作标题)}</h2><div class="others count${rest.length}">${rest.map(act).join('')}</div></section>`
    if(icon)return lead+bio+frame+feature+posesList+turns
    if(role)return lead+feature+frame+turns+bio+posesList
    return frame+`<div class="byline">${lead}${card}</div>`+bio+turns+posesList+feature
  }
  const html=d.开篇?layout():`<header><div><span class="cap">${esc(d.产品)}　／　角色设计</span>
  ${label?tag(label):'<h1>'+esc(d.名字)+'</h1>'}<p>${esc(d.口头禅)}</p></div></header>
  <section class="intro">${tag(out.get('图标-1024.png'),'icon')}<article>
  <span class="cap">${esc(d.名字)}　／　${esc(d.工艺)}</span><h2>${esc(d.性格)}</h2><p>${esc(d.造型)}</p>
  ${colors}
  </article></section>
  <section class="turn bar"><div class="row"><h3>换个角度看我</h3><span class="cap">形象设定　／　转面示意</span></div>
  <article>${(d.视图||['正面','转身','背面']).map((v,i)=>fig(i,v)).join('')}</article></section>
  <section class="poses"><div class="row"><h2>${esc(d.动作标题)}</h2><span class="cap">动作与表情　／　${count===9?'九':'六'}式</span></div>
  <div class="grid">${d.动作.map((v,i)=>fig(i+3,v)).join('')}</div></section>
  <section class="use bar">${tag(poses[d.示范+2])}<article><div class="cap">情境示意　／　${esc(d.场景)}</div>
  <h2>${esc(d.提示)}</h2><p>${esc(d.补充)}</p></article></section>
  `
  const page=await browser.newPage({viewport:{width:912,height:720},deviceScaleFactor:scale,offline:true})
  try{
    if(custom){
      const assets=new Map([['原画.png',source],['主视觉.png',hero],...poses.map((p,i)=>['角色/'+pad(i+1)+'.png',p])])
      if(label)assets.set('字标.png',label)
      await typeset(page,fs.readFileSync(at(custom),'utf8'),assets)
    }else{
      const content=html+footer
      await page.setContent('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>'+css+(d.开篇?extra:'')+'</style><body>'+content+'</body></html>')
      const overflow=await page.evaluate(async()=>{
        await document.fonts.ready
        await Promise.all([...document.images].map(i=>i.decode()))
        const title=document.querySelector('.opening h1')
        if(title){title.style.whiteSpace='nowrap';for(let n=108;n>=28;n-=2){title.style.fontSize=n+'px';if(title.scrollWidth<=title.clientWidth)break}}
        return [...document.querySelectorAll('body,h1,h2,h3,p,figcaption,footer,.colors b,.colors small,header div')].filter(e=>e.scrollWidth>e.clientWidth+1 || e.offsetHeight>parseFloat(getComputedStyle(e).lineHeight)*(e.tagName==='P'?3.1:e.closest('.others')?2.1:1.6) && e.matches('h2,h3,p,figcaption')).map(e=>e.textContent.slice(0,28))
      })
      assert(!overflow.length,'文字溢出，请缩短 '+overflow)
    }
    out.set('角色展示板.png',await page.screenshot({fullPage:true}))
    out.set('表情包展示板.png',await replies(page,d,poses))
    if(d.彩色字标)out.set('彩色字标.png',label)
    else for(const light of [false,true]){
      await page.setContent('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>'+css+(d.开篇?extra:'')+'body{background:transparent}</style><body><div class="logofile '+(light?'light':'')+'">'+(label?tag(label):'<h1>'+esc(d.名字)+'</h1>')+'</div></body>')
      await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))})
      assert(await page.locator('.logofile').evaluate(e=>e.scrollWidth<=e.clientWidth),'字标过长，请提供独立字标')
      out.set('字标-'+(light?'白':'黑')+'.png',await page.locator('.logofile').screenshot({omitBackground:true}))
    }
  }finally{await page.close()}
  const turns=d.视图||['正面','转身','背面']
  const use=['# '+d.名字+' · '+d.产品,'带上套装内的「原画.png」与「角色」目录，主视觉只决定环境。',d.性格+'。'+d.造型,
    '## 换动作时要保住什么',[d.特征,d.边界].filter(Boolean).join(''),
    d.工艺+'。'+d.色样.map((c,i)=>(d.色名?.[i]||'')+' '+c).join('　'),
    '## 透明单件',turns.concat(d.动作).map((v,i)=>'- '+pad(i+1)+'.png　'+v).join('\n'),
    '## 下一张','带上原画与对应视图，直接说新情境和希望保持的特征。沿用原画改这一处，检查眼神、受力、前后与小尺寸。转面仅供造型参考。']
  out.set('续作.md',Buffer.from(use.join('\n\n')+'\n'))
  save(dest,out)
}
async function start(task){
  const opts={headless:true,args:['--force-color-profile=srgb']}
  const browser=await chromium.launch({...opts,channel:'chrome'}).catch(()=>chromium.launch(opts))
  try{await task(browser)}finally{await browser.close()}
}
module.exports={render,start}
if(require.main===module)start(browser=>render(browser,process.argv[2],process.argv[3],2,process.argv[4])).catch(e=>{console.error(e.message);process.exitCode=1})




