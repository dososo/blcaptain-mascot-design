const $ = selector => document.querySelector(selector)
const en = document.documentElement.lang === 'en'
const scope = $('#scope')
let revision = 0
let writing

function clearCopy() {
  for (const status of document.querySelectorAll('.copy-state')) status.textContent = ''
  return ++revision
}

scope.addEventListener('change', () => {
  clearCopy()
  const name = scope.querySelector('input:checked').labels[0].textContent
  $('#scope-note').textContent = en
    ? 'Switched to ' + name + '. Copy again before pasting.'
    : '已切换到「' + name + '」。剪贴板不会自动改变，请重新复制当前范围的安装请求。'
})

document.addEventListener('copy', clearCopy)
for (const box of document.querySelectorAll('.say')) {
  const words = box.querySelector('p')
  const actions = document.createElement('div')
  const button = document.createElement('button')
  const status = document.createElement('span')
  actions.className = 'actions'
  button.type = 'button'
  button.textContent = box.dataset.action
  status.className = 'copy-state'
  status.setAttribute('role', 'status')
  actions.append(button, status)
  box.append(actions)
  button.addEventListener('click', async () => {
    const request = clearCopy()
    status.textContent = en ? 'Copying…' : '正在复制…'
    if (writing) await writing.catch(() => {})
    if (request !== revision) return
    try {
      writing = navigator.clipboard.writeText(words.textContent)
      await writing
      if (request === revision) status.textContent = en ? 'Copied. Paste into Codex and review before sending.' : '已复制。粘贴到 Codex，核对后再发送。'
    } catch {
      if (request !== revision) return
      status.textContent = en ? 'Select the text and press ⌘C or Ctrl+C, or touch and hold to copy.' : '自动复制未成功。选中文字，按 ⌘C 或 Ctrl+C，或长按复制。'
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(words)
      selection.removeAllRanges()
      selection.addRange(range)
    } finally {
      writing = null
    }
  })
}

// 发行包提供四张原图。直接读源码时也能打开文件另存。
const stickers = {}
function setImage(link, file, source) {
  link.href = stickers[file] ? 'data:image/png;base64,' + stickers[file] : source
  link.download = file
  link.lastChild.nodeValue = (stickers[file] ? (en ? 'Save ' : '保存 ') : (en ? 'Open ' : '打开 ')) + file
}
const encore = $('#encore')
setImage(encore, '11.png', encore.getAttribute('href'))

function pick() {
  const radio = $('.replies input:checked')
  const img = radio.labels[0].querySelector('img')
  const file = radio.value + '.png'
  $('#reply').textContent = radio.dataset.line
  setImage($('#save'), file, img.getAttribute('src'))
}
$('.replies').addEventListener('change', pick)
pick()

function compose() {
  clearCopy()
  const [app, who, action] = Array.from(document.querySelectorAll('.fields input'), el => el.value.trim() || el.placeholder)
  const text = en
    ? 'My product helps people ' + app + '. Draw ' + who + ' as it ' + action + '. Show me a square app icon and a small preview. Wait for my choice before making the set.'
    : '我做的产品能' + app + '。主角是' + who + '。画它' + action + '的那一刻。先给我方图和小图预览，等我选定再做全套。'
  $('#custom .say p').textContent = '$mascot-design-icon ' + text
}
$('.fields').addEventListener('input', compose)
compose()

for (const el of document.querySelectorAll('.replies, .result, #custom')) el.hidden = false
$('#fallback').hidden = true

// 返回页面时，浏览器可能在脚本执行完毕后恢复控件的值。
window.addEventListener('pageshow', () => setTimeout(() => {
  pick()
  compose()
  $('#scope-note').textContent = ''
}, 0))
