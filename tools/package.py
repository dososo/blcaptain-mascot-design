"""从指定的成品清单构建发行包，原档案、时间戳与本机属性均不带入。"""
import base64
import hashlib
import json
from pathlib import Path
import re
import sys
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
SKILL = 'mascot-design-icon'
PREFIX = 'skills/' + SKILL + '/'
ENTRY = (ROOT / PREFIX / 'SKILL.md').read_text(encoding='utf-8')
VERSION = re.search(r'(?m)^  version: "(\d+\.\d+\.\d+)"$', ENTRY).group(1)
LEGAL = {n: n for n in ['LICENSE', 'LICENSE-docs', 'NOTICE']}
FILES = [
    'SKILL.md', '先读我.md', 'agents/openai.yaml',
    'references/art.md', 'references/delivery.md', 'references/example.json',
    'scripts/board.cjs', 'scripts/split.cjs',
    *[f'assets/{s}.png' for s in ('咕嘟', '哼哼', '啪嗒', '笑场平面', '笑场短绒')],
    *[f'references/{s}.png' for s in ('六种性格', '取景前', '同形异材', '四处小改动', '并排')]
]
SKILL_FILES = {f'{SKILL}/{f}': PREFIX + f for f in FILES}
GUIDES = {f: 'starter/' + f for f in [
    '从这里开始.html', 'START-HERE.html', 'START-HERE.md', 'START-HERE.en.md',
    'lesson/start.css', 'lesson/start.js']}
EXAMPLE = {f'puddle/{s}.png': f'examples/puddle/{s}.png' for s in [
    *[f'{i:02}' for i in range(1, 13)], 'icon-32', 'icon-64',
    'preview', 'character-board', 'sticker-board']}
EXAMPLE['puddle/icon-1024.png'] = 'examples/icons/09.png'


def write_package(out, suffix, files):
    path = out / f'{SKILL}{suffix}-{VERSION}.zip'
    with ZipFile(path, 'x') as archive:
        # 单独上传技能时，ZIP 只含一个技能目录，署名和许可随目录一起走。
        legal = LEGAL if suffix else {f'{SKILL}/{n}': n for n in LEGAL}
        for name, src in sorted({**legal, **files}.items()):
            source = ROOT / src
            if source.resolve() != source or not source.is_file():
                raise ValueError(src)
            item = ZipInfo(name, (2026, 1, 1, 0, 0, 0))
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            data = source.read_bytes()
            if src.startswith('starter/') and source.suffix in {'.html', '.md'}:
                data = data.replace(b'../examples/puddle/', b'puddle/')
            if name == 'lesson/start.js':
                # 本地网页不能直接下载旁边的文件。给四个保存按钮提供原始 PNG 字节。
                images = {s + '.png': base64.b64encode(
                    (ROOT / EXAMPLE[f'puddle/{s}.png']).read_bytes()).decode('ascii')
                    for s in ('05', '09', '11', '12')}
                data = data.replace(b'const stickers = {}', b'const stickers = ' + json.dumps(images).encode('ascii'))
            archive.writestr(item, data, compress_type=ZIP_DEFLATED, compresslevel=9)
    return hashlib.sha256(path.read_bytes()).hexdigest() + '  ' + path.name


def main():
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'dist'
    out.mkdir(parents=True, exist_ok=True)
    if any(out.iterdir()):
        raise SystemExit('请指定新的空目录 / Use an empty output directory.')
    sums = [write_package(out, '', SKILL_FILES),
            write_package(out, '-first-lesson', {**SKILL_FILES, **GUIDES, **EXAMPLE}),
            write_package(out, '-example', EXAMPLE)]
    (out / 'FIRST-LESSON-SHA256SUMS.txt').write_bytes(('\n'.join(sums)+'\n').encode('ascii'))
    print('\n'.join(sums))


if __name__ == '__main__':
    main()
