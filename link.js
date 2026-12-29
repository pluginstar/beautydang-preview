// 화면끼리 이동. 만들어 둔 화면이 있으면 이동하고, 없으면 안내만 띄운다.
(()=>{
const P=document.currentScript.dataset.p,$=s=>document.querySelector(s),SOON='아직 준비 중이에요';
const mem={get(){try{return sessionStorage.bd}catch{}},set(){try{sessionStorage.bd='1'}catch{}}};
const to=(p,ex)=>{mem.set();location.href=p+'.html'+(ex?'?ex':'')};
if(P==='splash'){const go=()=>{mem.set();location.replace('home.html')};document.addEventListener('click',go);setTimeout(go,2000);return}

const st=document.createElement('style');
st.textContent='.lk-t{position:fixed;z-index:99;left:50%;bottom:calc(104px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:11px 16px;border-radius:9px;background:rgba(23,27,38,.9);color:#fff;font-size:14px;line-height:20px;font-weight:600;letter-spacing:-.02em;white-space:nowrap;pointer-events:none}.lk-t[hidden]{display:none}article:has(.like){cursor:pointer}.like[aria-pressed=true]{color:var(--deal,#F0364F)}.like[aria-pressed=true] path{fill:currentColor}';
document.head.append(st);
const T=document.createElement('p');T.className='lk-t';T.setAttribute('role','status');T.hidden=true;document.body.append(T);
let z;const say=(m=SOON,ms=1800)=>{T.textContent=m;T.hidden=false;clearTimeout(z);z=setTimeout(()=>{T.hidden=true},ms)};
if(location.search==='?ex'){say(P==='product'?'예시로 원스네일 자석젤을 보여드려요':'예시로 네일 목록을 보여드려요',2400);try{history.replaceState(null,'',location.pathname)}catch{}}

const txt=e=>(e.getAttribute('aria-label')||e.textContent).replace(/\s+/g,' ').trim();
const top=()=>scrollTo({top:0,behavior:'smooth'});
const item=e=>{const s=e.textContent;to('product',!(s.includes('원스네일')&&s.includes('자석')))};
const back=()=>{if(history.length>1&&(mem.get()||document.referrer))history.back();else to('home')};
const head=e=>e.closest('section')?.querySelector('h2')?.textContent.trim()||'';
const CAT=['에스테틱','테라피','속눈썹','왁싱','특수뷰티','네일','헤어','다이어트'];

const tab=t=>t==='MY'?(P.startsWith('my')?top():to('my')):t==='홈'?(P==='home'?top():to('home')):say();
const link=a=>{
  const t=txt(a),h=head(a),nav=a.closest('nav')?.getAttribute('aria-label');
  if(a.matches('.talk'))return say();
  if(nav==='하단 메뉴')return tab(t);
  if(t==='뒤로')return back();
  if(P==='home'){
    if(a.matches('.logo')||(nav==='홈 메뉴'&&a.matches('.on')))return top();
    if(nav==='카테고리')return CAT.includes(t)?to('list',t!=='네일'):say();
    if(a.matches('.lk'))return t.includes('이달의 네일')?to('list'):say();
    if(a.matches('.more')){if(h.includes('인기매장')||h==='매장 둘러보기')return to('store');if(h==='오늘 예약')return to('list',1);return say()}
    if(h.startsWith('고민별')&&!a.matches('.sh'))return item(a);
    return say();
  }
  if(P==='list'&&a.matches('.tx'))return item(a);
  if(P.startsWith('product')){
    if(t==='홈')return to('home');
    if(a.matches('.mo'))return h.startsWith('비슷한')?to('list'):say();
    if(a.closest('article'))return item(a.closest('article'));
    return say();
  }
  if(P.startsWith('my')){
    if(t==='시술 둘러보기'||t==='둘러보기')return to('list',1);
    if(t==='매장 찾기')return to('store');
    if(a.closest('article')&&h==='최근 본 시술')return item(a.closest('article'));
  }
  say();
};
const button=b=>{
  if(b.matches('.like')){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');return}
  if(b.matches('.op,.chip.on'))return;
  if(P==='home'&&head(b)==='오늘만 이 가격'&&txt(b)==='전체보기')return to('list');
  say();
};
document.addEventListener('click',e=>{
  const x=e.target.closest('a,button,input,article');if(!x)return;
  if(x.matches('input'))return;
  if(x.matches('button')){if(!x.onclick)button(x);return}
  if(x.matches('a')){
    const r=x.getAttribute('href')||'#';
    if(e.defaultPrevented||/^(https?|tel):/.test(r))return;
    e.preventDefault();
    if(r.length>1&&r[0]==='#')return $(r)?.scrollIntoView({behavior:'smooth'});
    return link(x);
  }
  // 사진을 눌러도 카드 전체를 누른 것과 같게
  if(P==='store'||x.matches('.store'))return say();
  if(x.matches('.dc,.prod,.li')||x.querySelector('.like'))item(x);
});
})();
