// 仅分发独立的原生透明素材。遇到碰边或格间粘连就停，不用颜色猜背景。
const fs = require('node:fs'), path = require('node:path'), os = require('node:os')
const assert = require('node:assert/strict')
const sharp = require(require.resolve('sharp', {paths:[process.cwd(), __dirname,
  path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node')]}))

// 在格线附近寻找连续的透明间隔。先分行，再逐行分列，允许边距略有变化。
function edges(counts, n) {
  const cuts = [0], width = counts.length / n
  for (let i=1;i<n;i++) {
    const goal=width*i
    let best, score=Infinity
    for (let p=Math.ceil(goal-width*.26);p<goal+width*.26;p++) {
      if (counts[p] || counts[p-1] || counts[p+1]) continue
      const dist=Math.abs(p-goal)
      if (dist<score) {score=dist;best=p}
    }
    assert(best, '第'+i+'处分隔带不够透明，请检查原板或单独出图')
    cuts.push(best)
  }
  return [...cuts, counts.length]
}
async function split(input, rows, cols, parts, seen) {
  assert([rows,cols].every(n=>Number.isInteger(n) && n>0 && n<=12),'行列数应在 1 至 12 之间')
  const src=sharp(input)
  const m=await src.metadata()
  assert(m.hasAlpha && m.format==='png','需原生透明 PNG')
  const {data,info:{width:w,height:h}}=await src.extractChannel('alpha').raw().toBuffer({resolveWithObject:true})
  const ry=new Uint32Array(h)
  for(let i=0;i<data.length;i++) if(data[i]>12) ry[Math.floor(i/w)]++
  const ys=edges(ry,rows)
  for(let r=0;r<rows;r++){
    const y0=ys[r],y1=ys[r+1], cx=new Uint32Array(w)
    for(let i=y0*w;i<y1*w;i++) if(data[i]>12) cx[i%w]++
    const xs=edges(cx,cols)
    for(let c=0;c<cols;c++){
      let l=xs[c+1],t=y1,b=-1,u=-1,num=0
      for(let y=y0;y<y1;y++) for(let x=xs[c];x<xs[c+1];x++){
        if(data[y*w+x]<=12) continue
        if(x<l) l=x
        if(x>u) u=x
        if(y<t) t=y
        if(y>b) b=y
        num++
      }
      const id=String(parts.length+1).padStart(2,'0')
      assert(num>.018*w*h/rows/cols, id+' 为空或过小')
      const pad=Math.min(10,l-xs[c],xs[c+1]-1-u,t-y0,y1-1-b)
      assert(pad>0,id+' 碰边，检查原图')
      const box={left:l-pad,top:t-pad,width:u-l+1+pad*2,height:b-t+1+pad*2}
      const png=await sharp(input).extract(box).png().toBuffer()
      const key=require('node:crypto').createHash('sha256').update(png).digest('hex')
      assert(!seen.has(key), id+' 与前件重复')
      seen.add(key)
      parts.push({id,png,box})
    }
  }
}
async function main(args) {
  assert([3,4].includes(args.length),'用法：原板 行数 列数 新目录，或 转面原板 表情原板 新目录')
  const dest=args.pop(), parts=[], seen=new Set()
  assert(!fs.existsSync(dest),'请使用新的输出位置')
  if(args.length===2){
    assert(path.resolve(args[0])!==path.resolve(args[1]),'请分别提供转面原板和表情原板')
    await split(args[0],1,3,parts,seen)
    await split(args[1],3,3,parts,seen)
  }else await split(args[0],+args[1],+args[2],parts,seen)
  fs.mkdirSync(path.dirname(dest),{recursive:true})
  fs.mkdirSync(dest)
  for(const {id,png,box} of parts){
    fs.writeFileSync(path.join(dest,id+'.png'),png,{flag:'wx'})
    console.log(id,JSON.stringify(box))
  }
}
main(process.argv.slice(2)).catch(e=>{console.error(e.message);process.exitCode=1})
