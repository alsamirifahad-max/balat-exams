import pathlib
d = pathlib.Path(__file__).parent
src = (d / 'index.src.html').read_text(encoding='utf-8')
app = ((d / 'app.js').read_text(encoding='utf-8') + '\n' + (d / 'inedit.js').read_text(encoding='utf-8') + '\n' + (d / 'home.js').read_text(encoding='utf-8') + '\n' + (d / 'daily.js').read_text(encoding='utf-8') + '\n' + (d / 'term.js').read_text(encoding='utf-8') + '\n' + (d / 'plan.js').read_text(encoding='utf-8') + '\n' + (d / 'road.js').read_text(encoding='utf-8') + '\n' + (d / 'activity.js').read_text(encoding='utf-8') + '\n' + (d / 'actcalc.js').read_text(encoding='utf-8') + '\n' + (d / 'dash.js').read_text(encoding='utf-8') + '\n' + (d / 'port.js').read_text(encoding='utf-8') + '\n' + (d / 'port2.js').read_text(encoding='utf-8') + '\n' + (d / 'port3.js').read_text(encoding='utf-8') + '\n' + (d / 'port4.js').read_text(encoding='utf-8') + '\n' + (d / 'port5.js').read_text(encoding='utf-8') + '\n' + (d / 'port6.js').read_text(encoding='utf-8') + '\n' + (d / 'port7.js').read_text(encoding='utf-8') + '\n' + (d / 'port8.js').read_text(encoding='utf-8') + '\n' + (d / 'port9.js').read_text(encoding='utf-8') + '\n' + (d / 'port10.js').read_text(encoding='utf-8') + '\n' + (d / 'port11.js').read_text(encoding='utf-8') + '\n' + (d / 'port12.js').read_text(encoding='utf-8') + '\n' + (d / 'port13.js').read_text(encoding='utf-8') + '\n' + (d / 'port14.js').read_text(encoding='utf-8') + '\n' + (d / 'port15.js').read_text(encoding='utf-8') + '\n' + (d / 'port16.js').read_text(encoding='utf-8') + '\n' + (d / 'port17.js').read_text(encoding='utf-8') + '\n' + (d / 'port18.js').read_text(encoding='utf-8') + '\n' + (d / 'port19.js').read_text(encoding='utf-8') + '\n' + (d / 'life.js').read_text(encoding='utf-8') + '\n' + (d / 'port20.js').read_text(encoding='utf-8') + '\n' + (d / 'hayak.js').read_text(encoding='utf-8') + '\n' + (d / 'vxui.js').read_text(encoding='utf-8') + '\n' + (d / 'voice.js').read_text(encoding='utf-8')).replace('__LOGO__', (d / 'logo_white.b64').read_text().strip())
import time
BUILD = str(int(time.time()))
app = app.replace('__BUILD__', BUILD)
out = src.replace('__DATA__', (d / 'data.js').read_text(encoding='utf-8')).replace('__APP__', app)
(d.parent / 'site').mkdir(exist_ok=True)
(d.parent / 'site' / 'version.txt').write_text(BUILD, encoding='utf-8')
(d.parent / 'site').mkdir(exist_ok=True)
(d.parent / 'site' / 'index.html').write_text(out, encoding='utf-8')
print(len(out))
import shutil
nm=pathlib.Path(__file__).resolve().parent.parent/'tooling'/'node_modules'
shutil.copy(nm/'xlsx/dist/xlsx.full.min.js', d.parent/'site'/'xlsx.full.min.js')
(d.parent/'site'/'fonts').mkdir(exist_ok=True)
for w in (400,500,700,800):
    for sub in ('arabic','latin'):
        shutil.copy(d/'fonts'/f'cairo-{sub}-{w}-normal.woff2', d.parent/'site'/'fonts')
shutil.copy(nm/'docx/build/index.umd.js', d.parent/'site'/'docx.umd.js')
shutil.copy(nm/'pdfjs-dist/build/pdf.min.js', d.parent/'site'/'pdf.min.js')
shutil.copy(nm/'html2canvas/dist/html2canvas.min.js', d.parent/'site'/'html2canvas.min.js')
shutil.copy(nm/'jspdf/dist/jspdf.umd.min.js', d.parent/'site'/'jspdf.umd.min.js')
shutil.copy(nm/'qrcode-generator/qrcode.js', d.parent/'site'/'qrcode.js')
shutil.copy(nm/'pdf-lib/dist/pdf-lib.min.js', d.parent/'site'/'pdf-lib.min.js')
shutil.copy(nm/'jsqr/dist/jsQR.js', d.parent/'site'/'jsQR.js')
# 📊 تصدير بوربوينت + خطوط ثيمات ملف الإنجاز (تُحمَّل عند الحاجة فقط)
shutil.copy(nm/'pptxgenjs/dist/pptxgen.bundle.js', d.parent/'site'/'pptxgen.bundle.js')
for fam, w in [('tajawal', (400, 700, 800)), ('almarai', (400, 700, 800)), ('ibm-plex-sans-arabic', (400, 700)), ('amiri', (400, 700)), ('el-messiri', (400, 700))]:
    for x in w: shutil.copy(nm/f'@fontsource/{fam}/files/{fam}-arabic-{x}-normal.woff2', d.parent/'site'/'fonts'/f'{fam}-arabic-{x}-normal.woff2')
# 🔎 قراءة النص من الصور (OCR) — مستضافة ذاتياً وتُحمَّل عند الحاجة فقط
ocr = d.parent/'site'/'ocr'; ocr.mkdir(exist_ok=True)
for src, dst in [('tesseract.js/dist/tesseract.min.js', 'tesseract.min.js'), ('tesseract.js/dist/worker.min.js', 'worker.min.js'), ('tesseract.js-core/tesseract-core-lstm.wasm.js', 'tesseract-core-lstm.wasm.js'), ('tesseract.js-core/tesseract-core-simd-lstm.wasm.js', 'tesseract-core-simd-lstm.wasm.js'), ('@tesseract.js-data/ara/4.0.0_best_int/ara.traineddata.gz', 'ara.traineddata.gz')]:
    shutil.copy(nm/src, ocr/dst)
shutil.copy(d/'cal-1448.webp', d.parent/'site'/'cal-1448.webp')
shutil.copy(d/'cal-1448-t2.jpg', d.parent/'site'/'cal-1448-t2.jpg')
for f in ('manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'): shutil.copy(d/f, d.parent/'site'/f)
shutil.copy(nm/'pdfjs-dist/build/pdf.worker.min.js', d.parent/'site'/'pdf.worker.min.js')
# ---- نسخة الملف الواحد ----
import base64, re
one = (d.parent/'site'/'index.html').read_text(encoding='utf-8')
def font_inline(m):
    f = d.parent/'site'/'fonts'/m.group(1)
    return "url(data:font/woff2;base64," + base64.b64encode(f.read_bytes()).decode() + ") format('woff2')"
one = re.sub(r"url\(fonts/([^)]+)\) format\('woff2'\)", font_inline, one)
xl = (d.parent/'site'/'xlsx.full.min.js').read_text(encoding='utf-8').replace('</script', '<\\/script')
dx = (d.parent/'site'/'docx.umd.js').read_text(encoding='utf-8').replace('</script', '<\\/script')
one = one.replace('<script src="xlsx.full.min.js"></script>', '<script>' + xl + '</script>', 1)
one = one.replace('<script src="docx.umd.js" defer></script>', '<script>' + dx + '</script>', 1)
pw=base64.b64encode((nm/'pdfjs-dist/build/pdf.worker.min.js').read_bytes()).decode()
pm=base64.b64encode((nm/'pdfjs-dist/build/pdf.min.js').read_bytes()).decode()
h2=base64.b64encode((nm/'html2canvas/dist/html2canvas.min.js').read_bytes()).decode()
jp=base64.b64encode((nm/'jspdf/dist/jspdf.umd.min.js').read_bytes()).decode()
i = one.rindex('</body>'); one = one[:i] + '<script type="text/plain" id="pdfworker-src">'+pw+'</script>\n<script type="text/plain" id="pdfjs-src">'+pm+'</script>\n<script type="text/plain" id="h2c-src">'+h2+'</script>\n<script type="text/plain" id="jspdf-src">'+jp+'</script>\n' + one[i:]
out1 = d.parent/'single'; out1.mkdir(exist_ok=True)
(out1/'index.html').write_text(one, encoding='utf-8')
print('single', len(one))

# واجهة المساعد الصوتي المشتركة تُضمَّن في صفحة الاستمارة (تعمل بلا نت كملف واحد)
import re as _re
_pp = d.parent / 'site' / 'plan' / 'index.html'; _ph = _pp.read_text(encoding='utf-8')
_vx = (d / 'vxui.js').read_text(encoding='utf-8')
_ph2 = _re.sub(r'/\*VXUI\*/.*?/\*/VXUI\*/', lambda m: '/*VXUI*/\n' + _vx + '\n/*/VXUI*/', _ph, flags=_re.S)
if _ph2 != _ph: _pp.write_text(_ph2, encoding='utf-8')
# وحدات الاستمارة المستقلة (src/plan/*.js) تُدمج في مواضعها من الصفحة بين علامتي /*PLANX:الاسم*/
_ph2b = _pp.read_text(encoding='utf-8'); _ph2c = _ph2b
for _m in sorted((d / 'plan').glob('*.js')):
    _src = _m.read_text(encoding='utf-8').rstrip('\n')
    _ph2c = _re.sub(r'/\*PLANX:' + _m.stem + r'\*/.*?/\*/PLANX:' + _m.stem + r'\*/', lambda mm, _src=_src, _n=_m.stem: '/*PLANX:' + _n + '*/\n' + _src + '\n/*/PLANX:' + _n + '*/', _ph2c, flags=_re.S)
if _ph2c != _ph2b: _pp.write_text(_ph2c, encoding='utf-8')
# بصمة نسخة الاستمارة: تتغير تلقائياً مع أي تعديل فيها — تُظهر شريط «يتوفر تحديث» للصفحات المفتوحة
_ph3 = _pp.read_text(encoding='utf-8'); _blank = _re.sub(r'<meta name="pv" content="[^"]*">', '<meta name="pv" content="">', _ph3)
import hashlib as _hl0
_pv = _hl0.sha1(_blank.encode('utf-8')).hexdigest()[:12]
_ph4 = _blank.replace('<meta name="pv" content="">', '<meta name="pv" content="' + _pv + '">', 1)
if _ph4 != _ph3: _pp.write_text(_ph4, encoding='utf-8')

# عامل الخدمة للعمل بدون إنترنت
import json as _j
_site = d.parent / 'site'
_assets = ['./', 'plan/', 'plan/sync.js'] + sorted(p.name for p in _site.iterdir() if p.is_file() and p.name not in ('sw.js', 'version.txt', 'robots.txt', 'index.html') and not p.name.startswith('.'))
_fonts = sorted('fonts/' + p.name for p in (_site / 'fonts').iterdir()) if (_site / 'fonts').is_dir() else []
import hashlib as _hl
def _h(u):
    f = _site / u
    return _hl.sha1(f.read_bytes()).hexdigest()[:12] if u not in ('./', 'plan/') and f.is_file() else ''
_aset = [[u, _h(u)] for u in _assets + _fonts]
(_site / 'sw.js').write_text((d / 'sw.js').read_text(encoding='utf-8').replace('__BUILD__', BUILD).replace('__ASSETS__', _j.dumps(_aset, ensure_ascii=False)), encoding='utf-8')
