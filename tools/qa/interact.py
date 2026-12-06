import json
from playwright.sync_api import sync_playwright
base='http://127.0.0.1:8791/'
r={}
with sync_playwright() as p:
    b=p.chromium.launch()
    pg=b.new_page(viewport={'width':1440,'height':900})
    pg.goto(base+'index.html', wait_until='networkidle')
    pg.keyboard.press('Tab')
    r['first_tab_focus']=pg.evaluate('document.activeElement.className + " | " + document.activeElement.textContent.trim()')
    btn=pg.locator('[data-theme-toggle]').first
    states=[]
    for i in range(3):
        btn.click(); states.append(pg.evaluate('document.documentElement.dataset.theme||"system"'))
    r['theme_cycle']=states
    pg.goto(base+'features.html?status=dev', wait_until='networkidle')
    r['filter_dev_visible']=pg.evaluate('[...document.querySelectorAll(".tw-feature")].filter(e=>e.offsetParent).length')
    r['filter_dev_wrong']=pg.evaluate('[...document.querySelectorAll(".tw-feature")].filter(e=>e.offsetParent && e.dataset.status!=="dev").length')
    pg.goto(base+'guides.html', wait_until='networkidle')
    # The 0.9.0 manual tabs and the Build 74 legacy tabs sit inside <details>; open them first.
    pg.evaluate("document.querySelectorAll('#mcp details').forEach(d => d.open = true)")
    pg.locator('#mcp-tab-claude-code').focus(); pg.keyboard.press('ArrowRight')
    r['tab_after_arrow']=pg.evaluate('document.activeElement.id + " selected=" + document.activeElement.getAttribute("aria-selected") + " panelHidden=" + document.getElementById("mcp-panel-claude-desktop").hidden')
    pg.locator('#mcp-tab-legacy-claude-code').focus(); pg.keyboard.press('End')
    r['legacy_tab_after_end']=pg.evaluate('document.activeElement.id + " selected=" + document.activeElement.getAttribute("aria-selected") + " panelHidden=" + document.getElementById("mcp-panel-legacy-cursor").hidden')
    m=b.new_page(viewport={'width':375,'height':812})
    m.goto(base+'index.html', wait_until='networkidle')
    mb=m.locator('[aria-controls]').filter(has=m.locator('svg')).first
    mb=m.locator('.tw-menu-btn, [data-menu-toggle]').first
    mb.click(); r['menu_open']=mb.get_attribute('aria-expanded')
    m.keyboard.press('Escape'); r['menu_after_esc']=mb.get_attribute('aria-expanded')
    b.close()
print(json.dumps(r,ensure_ascii=False,indent=1))
