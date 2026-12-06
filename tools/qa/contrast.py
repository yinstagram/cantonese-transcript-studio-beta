import json
from playwright.sync_api import sync_playwright
base='http://127.0.0.1:8791/'
pages=['index.html','features.html','download.html','guides.html','roadmap.html','changelog.html','privacy.html','licenses.html','faq.html']
JS = r'''
() => {
 const parse=c=>{const m=c.match(/rgba?\(([^)]+)\)/); if(!m) return null; const v=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return {r:v[0],g:v[1],b:v[2],a:v.length>3?v[3]:1};};
 const lum=({r,g,b})=>{const f=c=>{c/=255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4}; return .2126*f(r)+.7152*f(g)+.0722*f(b)};
 const bgOf=el=>{let layers=[];for(let e=el;e;e=e.parentElement){const cs=getComputedStyle(e); if(cs.backgroundImage!=='none' && !cs.backgroundImage.includes('radial-gradient(circle at 1px')) return null; const c=parse(cs.backgroundColor); if(c&&c.a>0){layers.push(c); if(c.a>=1) break;}}
   let base={r:255,g:255,b:255}; if(layers.length&&layers[layers.length-1].a>=1) base=layers.pop(); for(const l of layers.reverse()){base={r:l.r*l.a+base.r*(1-l.a),g:l.g*l.a+base.g*(1-l.a),b:l.b*l.a+base.b*(1-l.a)}} return base;};
 const out=[];
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 const seen=new Set();
 while(walker.nextNode()){const t=walker.currentNode; if(!t.textContent.trim()) continue; const el=t.parentElement; if(seen.has(el)) continue; seen.add(el);
  const r=el.getBoundingClientRect(); if(!r.width||!r.height) continue; const cs=getComputedStyle(el); if(cs.visibility==='hidden'||+cs.opacity===0) continue;
  if(el.closest('[hidden],[aria-hidden="true"],.app-demo,.download-walkthrough,video,dialog:not([open])')) continue;
  const fg=parse(cs.color); const bg=bgOf(el); if(!fg||!bg) continue;
  const L1=lum(fg),L2=lum(bg); const ratio=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);
  const size=parseFloat(cs.fontSize), bold=+cs.fontWeight>=700; const large=size>=24||(bold&&size>=18.66);
  const need=large?3:4.5; if(ratio<need) out.push({text:t.textContent.trim().slice(0,40),cls:el.className&&el.className.baseVal===undefined?el.className:el.tagName,ratio:+ratio.toFixed(2),need});
 }
 return out;
}'''
res={}
with sync_playwright() as p:
    b=p.chromium.launch()
    for scheme in ['light','dark']:
        ctx=b.new_context(viewport={'width':1440,'height':900},color_scheme=scheme,reduced_motion='reduce')
        for pg in pages:
            page=ctx.new_page(); page.goto(base+pg,wait_until='networkidle'); page.wait_for_timeout(200)
            bad=page.evaluate(JS)
            if bad: res[f'{pg}-{scheme}']=bad
            page.close()
        ctx.close()
    b.close()
print(json.dumps(res,ensure_ascii=False,indent=1) if res else 'all measured text meets WCAG AA')
