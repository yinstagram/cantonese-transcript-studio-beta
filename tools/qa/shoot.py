import sys, json
from playwright.sync_api import sync_playwright
base = 'http://127.0.0.1:8791/'
pages = sys.argv[2].split(',') if len(sys.argv) > 2 else ['index.html','features.html','download.html','guides.html','roadmap.html','changelog.html','privacy.html','licenses.html','faq.html']
out = sys.argv[1]
modes = [('desktop', 1440, 900), ('mobile', 375, 812)]
errors = {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, w, h in modes:
        for scheme in ['light', 'dark']:
            ctx = b.new_context(viewport={'width': w, 'height': h}, color_scheme=scheme, reduced_motion='reduce', device_scale_factor=1)
            for pg in pages:
                page = ctx.new_page()
                errs = []
                page.on('console', lambda m, errs=errs: errs.append(m.text) if m.type == 'error' else None)
                page.on('pageerror', lambda e, errs=errs: errs.append(str(e)))
                page.goto(base + pg, wait_until='networkidle')
                page.wait_for_timeout(300)
                sw = page.evaluate('document.documentElement.scrollWidth')
                page.screenshot(path=f'{out}/{pg[:-5]}-{name}-{scheme}.png', full_page=True)
                errors[f'{pg}-{name}-{scheme}'] = {'errors': errs, 'scrollWidth': sw, 'viewport': w}
                page.close()
            ctx.close()
    b.close()
bad = {k: v for k, v in errors.items() if v['errors'] or v['scrollWidth'] > v['viewport']}
print(json.dumps(bad, ensure_ascii=False, indent=1) if bad else 'no console errors, no horizontal overflow')
