const calm=matchMedia('(prefers-reduced-motion:reduce)');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem('%PREFIX%'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('%PREFIX%'+k,JSON.stringify(v))}catch{}}};
const byId=id=>P.find(p=>p.id===id),rand=n=>'R'+n.toLocaleString('en-ZA').replace(/[\s,.]/g,' ');
const I=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${{arrow:'M5 12h14M13 6l6 6-6 6',plus:'M12 5v14M5 12h14',minus:'M5 12h14',x:'M6 6l12 12M18 6L6 18',check:'M5 12.500l4.500 4.500L19 7.500',down:'M6 9l6 6 6-6',search:'M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14M16.200 16.200L20.500 20.500',user:'M12 4a4 4 0 1 0 0 8a4 4 0 0 0 0-8M4.500 20.500c.8-4 3.700-5.500 7.500-5.500s6.700 1.500 7.500 5.500',bag:'M5.500 8.500h13l1 10a2.500 2.500 0 0 1-2.500 2.500H7a2.500 2.500 0 0 1-2.500-2.500zM8.500 11V7a3.500 3.500 0 0 1 7 0v4',menu:'M4 8h16M4 16h16',sliders:'M4 7h8M16 7h4M4 17h4M12 17h8M14 4.500v5M10 14.500v5',sort:'M7 5v14M7 19l-3-3M7 19l3-3M13 7h7M13 12h5M13 17h3',sprout:'M12 20v-8M12 12c0-4-3-6-7.500-6 0 4.500 3 6 7.500 6M12 14.500c0-3.500 2.500-5.500 7-5.500 0 4-2.500 5.500-7 5.500',face:'M12 3.500c4.200 0 7 3 7 7.500 0 5-3.500 9.500-7 9.500S5 16 5 11c0-4.500 2.800-7.500 7-7.500M9.300 10.500h.01M14.700 10.500h.01M9.500 15c1.500 1.300 3.500 1.300 5 0',tag:'M4 5.500V11l8.500 8.500 7-7L11 4H5.500zM8 8h.01',coin:'M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16M14.500 9.600c-1-1.300-4.600-1.300-4.600.6 0 2 4.700 1 4.700 3.100 0 1.900-3.800 1.900-5 .4M12 7v10',box:'M4.500 8.500L12 4.500l7.500 4v7L12 19.500l-7.500-4zM4.500 8.500L12 12.500l7.500-4M12 12.500v7',grid:'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z',eye:'M2.500 12C5 7.500 8.300 5.500 12 5.500s7 2 9.500 6.500c-2.500 4.500-5.800 6.500-9.500 6.500S5 16.500 2.500 12M12 9.200a2.800 2.800 0 1 0 0 5.600a2.800 2.800 0 0 0 0-5.600'}[n]}"/></svg>`;
/* --c is a surface colour, --on the text colour that reads on it, --bl the soft shape behind a product */
const DARK={'#44291C':'#DDA85A','#74403B':'#DBA392','#3A2118':'#C98A5E'};
const C=c=>`--c:${c};--on:${DARK[c]?'#FFF8EC':'#21120C'};--bl:${DARK[c]||'#ffffff70'}`;
const symb=(id,cls,vb,c)=>`<svg class="${cls}" viewBox="${vb}" style="color:${c}" aria-hidden="true"><use href="#${id}"/></svg>`;
const leaf=(cls,c)=>symb('shea',cls,'0 0 320 235',c),blob=()=>symb('blob','blob','0 0 200 200','').replace(' style="color:"','');
const thumb=p=>`<span class="th" style="${C(DARK[p.c]||p.c)}"><img class="${p.photo?'full':''}" src="${SM(p.img||p.id)}" alt="" loading="lazy" decoding="async"></span>`;
/* a bag line is a product id, plus ~option when there is a choice to make */
const line=k=>{const[id,o]=k.split('~');return[byId(id),o]};
let bag=store.get('bag',{});
for(const k in bag){const[p,o]=line(k);if(!p||p.out||!!p.opts!==!!o)delete bag[k]}

/* ---- pieces ---- */
const buyBtn=(p,big)=>p.out?`<span class="out">Out of stock</span>`:p.opts&&!big
  ?`<button class="add" data-qv="${p.id}" aria-label="Choose a ${p.opts.name.toLowerCase()} for ${esc(p.name)}">${I('plus')}<span>Choose</span></button>`
  :`<button class="${big?'btn':'add'}" data-add="${p.id}" aria-label="Add ${esc(p.name)}, ${esc(p.sub)} to bag">${I('bag')}<span>${big?'Add to bag':'Add'}</span></button>`;
const SHORT={'African black soap':'Black soap','Hyaluronic acid':'Hyaluronic'},tags=p=>`<div class="tags">${p.ing.slice(0,2).map(t=>`<span class="tag">${SHORT[t]||t}</span>`).join('')}</div>`;
const pack=(p,src,alt)=>`${p.photo?'':blob()}<img class="pk ${p.photo?'full':''}" src="${src}" alt="${alt}"`;
const picker=(p,w)=>p.opts&&!p.out?`<fieldset class="optset"><legend>${p.opts.name}</legend><div>${p.opts.list.map(([v,ok])=>`<label><input type="radio" name="opt-${w}" value="${esc(v)}" ${ok?'':'disabled'} ${v===p.opts.list.find(o=>o[1])[0]?'checked':''}>${esc(v)}${ok?'':'<small>sold out</small>'}</label>`).join('')}</div></fieldset>`:'';
const card=(p,c=p.c)=>`<li class="card" style="${C(c)}"><div class="pic">${tags(p)}${pack(p,SM(p.id),'')} loading="lazy" decoding="async"></div><button class="qv" data-qv="${p.id}" aria-label="Quick view, ${esc(p.name)}, ${esc(p.sub)}">${I('eye')}</button><div class="in"><p class="br">${esc(p.facts.Brand)}</p><h3><a href="#p-${p.id}">${esc(p.name)}</a></h3><p class="mt">${esc(p.sub)}</p><div class="buy"><span class="price">${rand(p.price)}</span>${buyBtn(p)}</div></div></li>`;
const ph=(h,p,c,art=leaf('dl',DARK[c]?'#ffffff24':'#ffffff80'))=>`<header class="ph" style="${C(c)}">${art}<h1 tabindex="-1">${h}</h1><p>${p}</p></header>`;
const safety=()=>`<div class="safe"><div class="age" aria-hidden="true">${DOODLE.oils}</div><div><h3 style="font-size:clamp(28px,3vw,38px)">Be kind to your skin</h3><ul>${['Patch test anything new and wait 24 hours.','Rinse off and stop if your skin stings, itches or flushes.','Keep products away from your eyes.','Go gently: exfoliate once or twice a week, not daily.','Keep jars closed, cool and out of direct sun.','Skin condition or allergy? Ask your doctor or pharmacist first.'].map(t=>`<li>${I('check')}${t}</li>`).join('')}</ul></div></div>`;
const POINTS=[['amount','What it is, and how much','Check the size as well as the price. A 500ml pump and a 200ml jar can cost nearly the same.'],['ingredients','Ingredients','Listed from most to least. Scan for anything you react to, such as nut oils, fragrance or essential oils.'],['use','Directions','How much, where and when. Some products are for the body only.'],['open','Open jar symbol','The number shows how many months it keeps once opened. 12M means 12 months.'],['batch','Batch and best before','Handy if you ever need to ask the maker about a product.']];
const labelCard=()=>`<div class="lbl" id="guides-label"><div><h3>How to read a label</h3><p>Five things to find on any pack. Tap one to see where it is.</p><div class="pts">${POINTS.map(([k,t,d],i)=>`<button data-pt="${k}" aria-expanded="${!i}"><b>${t}</b><span>${d}</span></button>`).join('')}</div></div><div class="label">${labelArt()}</div></div>`;
const GUIDES=[['ingredients','Ingredients, explained','Shea, rosehip, black soap and clay: what they are, in plain English.','#E3C197'],['use','A simple routine','What goes on first, what goes on last, and how often to exfoliate.','#CC7950'],['store','Store it well','Keep natural products fresh, dry and out of the sun.','#A8A262']];

const inCatFirst=id=>P.filter(p=>p.cats.includes(id)).sort((a,b)=>(b.cat===id)-(a.cat===id));
const shelf=c=>`<section class="shelf" style="${C(c.c)}" aria-labelledby="s-${c.id}"><div class="hd"><div class="ttl"><span class="bud">${blob()}${DOODLE[c.id]}</span><h2 id="s-${c.id}">${c.name}</h2><p>${c.about}</p></div><div class="ctl"><a class="btn" href="#shop-${c.id}" aria-label="View all ${c.name.toLowerCase()}">View all</a><button class="ar" data-go="-1" aria-label="Previous ${c.name.toLowerCase()}">${I('arrow')}</button><button class="ar" data-go="1" aria-label="Next ${c.name.toLowerCase()}">${I('arrow')}</button></div></div><ul class="rail" tabindex="0" aria-label="${c.name}, scrolls sideways">${inCatFirst(c.id).map(p=>card(p,c.c)).join('')}</ul></section>`;

const facts=(p,n=9)=>{const{Brand,...rest}=p.facts;return `<dl>${Object.entries({Brand,...(p.ing.length?{'Key ingredients':p.ing.join(', ')}:{}),...(p.concerns.length?{'%STORE% suggests it for':p.concerns.join(', ')}:{}),...rest}).slice(0,n).map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`};
const caution=p=>/Candle/.test(p.name)?'<p class="note">Test the temperature before you pour. Never leave a lit candle alone, and keep it away from children, pets and draughts.</p>':/Rack|Buffer|Sapo/.test(p.name)?'':'<p class="note">New to you? Patch test first, and stop if your skin reacts.</p>';
const how=p=>p.use?`<details class="how" open><summary>How to use it${I('plus')}</summary><p>${esc(p.use)}</p></details>`:'';
const quick=p=>`<div class="pic" style="${C(p.c)}">${tags(p)}${pack(p,SRC(p.id),`${esc(p.name)}, ${esc(p.sub)}`)}></div><div class="qt"><p class="br">${esc(p.facts.Brand)}</p><h2 id="t5">${esc(p.name)}</h2><p>${esc(p.sub)}</p><p class="price">${rand(p.price)}</p><p>${esc(p.text)}</p>${facts(p,4)}${picker(p,'q')}${caution(p)}<div class="row">${buyBtn(p,1)}<a class="more" href="#p-${p.id}">Full details ${I('arrow')}</a></div></div>`;

/* ---- shop filters: one state (FX), drawn as dropdowns on desktop and as a bottom sheet on phones ---- */
/* z and s spellings match, and so do plurals: moisturizers finds moisturiser */
const norm=t=>t.toLowerCase().replace(/z/g,'s'),words=q=>norm(q).split(/[\s&,]+/).filter(Boolean),catName=p=>CATS.find(c=>c.id===p.cat).name;
const hay=new Map(P.map(p=>[p,norm([p.name,p.sub,p.text,...p.cats.map(k=>CATS.find(c=>c.id===k).name),p.facts.Brand,...p.ing,...p.concerns].join(' '))]));
const says=(p,q)=>words(q).every(w=>hay.get(p).includes(w)||w.length>3&&w.endsWith('s')&&hay.get(p).includes(w.slice(0,-1)));
const uniq=f=>[...new Set(P.flatMap(f))],inC=(p,c)=>!c||p.cats.includes(c);
const COMMON=uniq(p=>p.ing).filter(i=>P.filter(p=>p.ing.includes(i)).length>1).sort();
const same=v=>[v,v];
/* any: a product may match any chosen option. all: it must match every one. one: a single choice. */
const GROUPS=[
 {k:'cat',n:'Category',ic:'grid',how:'one',o:[['','All categories'],...CATS.map(c=>[c.id,c.name])],t:inC},
 {k:'concern',n:'Skin concern',ic:'face',how:'any',o:['Dryness','Dullness','Dark spots','Uneven tone','Irritated skin','Mature skin','Oil control','Sun damage'].map(same),t:(p,v)=>p.concerns.includes(v)},
 {k:'ing',n:'Key ingredient',ic:'sprout',how:'any',o:COMMON.map(same),t:(p,v)=>p.ing.includes(v)},
 {k:'price',n:'Price',ic:'coin',how:'any',o:[['low','Under R200'],['mid','R200 to R400'],['high','Over R400']],t:(p,v)=>v===(p.price<200?'low':p.price<=400?'mid':'high')},
 {k:'open',n:'Availability',ic:'box',how:'any',o:[['stock','In stock'],['out','Out of stock']],t:(p,v)=>v==='stock'?!p.out:p.out},
 {k:'sort',n:'Sort',ic:'sort',how:'one',o:[['','Our order'],['up','Price, low to high'],['down','Price, high to low'],['name','Name, A to Z']]}];
const PICK=GROUPS.filter(g=>g.how!=='one'),group=k=>GROUPS.find(g=>g.k===k);
const FX={cat:'',sort:'',q:''};for(const g of PICK)FX[g.k]=new Set;
const passes=(g,p,S)=>!S.size||[...S][g.how==='all'?'every':'some'](v=>g.t(p,v));
const found=(swap={})=>P.filter(p=>{const c=swap.cat??FX.cat;return inC(p,c)&&says(p,FX.q)&&PICK.every(g=>passes(g,p,swap[g.k]||FX[g.k]))});
const tally=(g,v)=>found({[g.k]:g.k==='cat'?v:g.how==='all'?new Set([...FX[g.k],v]):new Set([v])}).length;
const chosen=()=>PICK.flatMap(g=>[...FX[g.k]].map(v=>[g.k,v,g.o.find(o=>o[0]===v)[1]]));
const isOn=(g,v)=>g.how==='one'?FX[g.k]===v:FX[g.k].has(v);
/* only offer what the current category actually has */
const choices=g=>g.how==='one'?g.o:g.o.filter(([v])=>FX[g.k].has(v)||P.some(p=>inC(p,FX.cat)&&g.t(p,v)));
const useful=g=>g.how==='one'||choices(g).length||FX[g.k].size;
const options=g=>choices(g).map(([v,t])=>{const on=isOn(g,v),n=g.k==='sort'?null:tally(g,v),c=g.k==='cat'&&CATS.find(c=>c.id===v);return `<button class="opt" role="${g.how==='one'?'radio':'checkbox'}" aria-checked="${on}" data-f="${g.k}:${esc(v)}" ${n===0&&!on?'aria-disabled="true"':''}>${c?`<i class="dot" style="background:${c.c}"></i>`:''}<span>${esc(t)}</span>${n===null?'':`<small>${n}<span class="vh"> products</span></small>`}<i class="tick">${I('check')}</i></button>`}).join('');
const selector=g=>`<div class="sel ${g.k==='sort'?'end':''}" data-g="${g.k}"><button class="fb" data-dd="${g.k}" aria-expanded="false" aria-controls="dd-${g.k}">${I(g.ic)}<span>${g.n}</span><b class="n" data-n="${g.k}"></b>${I('down','ch')}</button><div class="pan" id="dd-${g.k}" role="${g.how==='one'?'radiogroup':'group'}" aria-label="${g.n}" data-opts="${g.k}" hidden></div></div>`;
const shopHead=()=>{const c=CATS.find(c=>c.id===FX.cat);return ph(c?c.name:'Shop the edit',c?c.about:'Face care, scrubs, washes, oils and butters, all from %STORE%.',c?c.c:'#E2AE58')};
const shopChips=()=>[{id:'',name:'All',c:'#ffffff'},...CATS].map(c=>`<a style="${C(c.c)}" href="#shop${c.id&&'-'+c.id}" ${c.id===FX.cat?'aria-current="page"':''}>${c.name}</a>`).join('');
const art=()=>`<svg class="nilart" viewBox="0 0 300 200" aria-hidden="true"><use href="#blob" x="55" y="0" width="190" height="190" style="color:#E9BE74"/>${use('shea',150,150,230,169,'#7C7A45',0)}${use('lavender',74,196,84,159,'#000',-14)}${use('rosehip',236,196,130,138,'#000',12)}${soap(150,190,124,'#CC7950')}<circle cx="118" cy="104" r="13" fill="#fff" opacity=".9"/><circle cx="142" cy="88" r="8" fill="#fff" opacity=".9"/><circle cx="42" cy="52" r="13" fill="#C65F3A"/><circle cx="262" cy="38" r="9" fill="#74403B"/></svg>`;
function wipe(){for(const g of PICK)FX[g.k].clear();FX.q=''}
function list(){if(!$('#list'))return;
  for(const g of PICK){const ok=new Set(g.o.map(o=>o[0]).filter(v=>P.some(p=>inC(p,FX.cat)&&g.t(p,v))));for(const v of FX[g.k])if(!ok.has(v))FX[g.k].delete(v)}
  const L=found(),on=chosen(),by={up:(a,b)=>a.price-b.price,down:(a,b)=>b.price-a.price,name:(a,b)=>a.name.localeCompare(b.name)}[FX.sort];if(by)L.sort(by);
  $('#list').innerHTML=L.map(p=>card(p,CATS.find(c=>c.id===FX.cat)?.c)).join('');$('#n').textContent=`${L.length} product${L.length===1?'':'s'}`;
  $('#nil').innerHTML=L.length?'':`<div class="empty nil">${art()}<h3>Nothing on this shelf</h3><p>No products match all of those filters. Try removing one.</p><button class="btn" data-wipe>Clear all filters</button></div>`;
  $('#pills').innerHTML=(FX.q?`<button class="chip" data-f="q:" aria-label="Remove search ${esc(FX.q)}">“${esc(FX.q)}”${I('x')}</button>`:'')+on.map(([k,v,t])=>`<button class="chip" data-f="${k}:${esc(v)}" aria-label="Remove filter ${esc(t)}">${esc(t)}${I('x')}</button>`).join('')+(on.length||FX.q?'<button class="wipe" data-wipe>Clear all</button>':'');
  $$('[data-opts]').forEach(e=>e.innerHTML=options(group(e.dataset.opts)));
  $$('[data-g]').forEach(e=>e.hidden=!useful(group(e.dataset.g)));
  $$('[data-n]').forEach(e=>{const k=e.dataset.n;e.textContent=(k==='all'?on.length:k==='cat'?+!!FX.cat:k==='sort'?0:FX[k].size)||'';e.closest('.fb')?.classList.toggle('on',!!e.textContent||k==='sort'&&!!FX.sort)});
  const s=$('[data-dd=sort] span');s.textContent=FX.sort?group('sort').o.find(o=>o[0]===FX.sort)[1]:'Sort';
  $('#show').textContent=L.length?`Show ${L.length} result${L.length===1?'':'s'}`:'No results yet';$('#sheetWipe').disabled=!on.length&&!FX.cat}
/* change category without leaving the page, so filters and scroll position stay */
function setCat(id,add){FX.cat=id;const h='shop'+(id&&'-'+id);if(location.hash!=='#'+h)history[add?'pushState':'replaceState'](null,'','#'+h);shown=h;
  $('#head').innerHTML=shopHead();$('#chips').innerHTML=shopChips();showChip();document.title=(CATS.find(c=>c.id===id)?.name||'Shop')+' · %STORE%';list()}
function showChip(){const c=$('#chips [aria-current]'),w=$('#chips');if(c)w.scrollLeft=c.offsetLeft-w.offsetLeft-(w.clientWidth-c.offsetWidth)/2}
function choose(key){const i=key.indexOf(':'),k=key.slice(0,i),v=key.slice(i+1),g=group(k);
  if(k==='q')FX.q='';else if(k==='cat')return setCat(v);else if(k==='sort')FX.sort=v;else FX[k].delete(v)||FX[k].add(v);list()}
function panel(k){$$('.sel').forEach(e=>{const o=e.dataset.g===k,b=$('.fb',e);b.setAttribute('aria-expanded',o);$('.pan',e).hidden=!o})}

/* ---- pages ---- */
const V={
home:()=>`<section class="hero">${flow('hero')}${heroMarks()}${still()}<div class="txt"><h1 tabindex="-1">The Glow Edit</h1><p>Scrubs, washes, natural oils and rich moisturisers, with African ingredients like shea and black soap.</p><a class="btn big" href="#shop">Shop the edit ${I('arrow')}</a></div></section>
<section class="sec" aria-labelledby="h-c"><div class="hd"><h2 id="h-c">Pick your ritual</h2><a class="more" href="#shop">See everything ${I('arrow')}</a></div><div class="cats">${CATS.map((c,i)=>`<a class="cat ${i==0||i==5?'w':''}" style="${C(c.c)}" href="#shop-${c.id}">${blob()}${leaf('lf','color-mix(in srgb,currentColor 20%,transparent)')}<h3>${c.name}</h3><span>${c.line}</span><img class="art" src="${SM(c.img)}" alt="" loading="lazy" decoding="async"></a>`).join('')}</div></section>
<div class="club"><p><b>Meet the face range.</b> Gentle, hydrating and made to layer: cleanse, tone, treat, moisturise.</p><a class="btn lite" href="#range">See the routine</a></div>
${CATS.map(shelf).join('')}
<section class="band" style="${C('#3A2118')}">${flow('band')}${wave()}<span class="giant" aria-hidden="true">rooted</span><div class="story wrap"><div class="frames"><div class="frame"><img src="${SRC('range')}" width="800" height="800" alt="Rosehip, vitamin E and vitamin C face oils beside a smoked glass vase of white flowers" loading="lazy" decoding="async"></div><div class="frame two">${flora()}</div></div><div class="t"><h2>Rooted in African ingredients</h2><p>%STORE% is a warm, unhurried place to shop for face and body care.</p><p>Everything here is made by %STORE%, who handcraft their range using African ingredients as far as possible. Their black soap comes straight from the artisans who make it in Ghana.</p><a class="btn lite" href="#about">Read our story ${I('arrow')}</a></div></div>${wave(1)}</section>
<section class="sec" aria-labelledby="h-l"><div class="hd"><div><h2 id="h-l">Good to know</h2><p>Short, friendly guides with no jargon and no miracle claims.</p></div><a class="more" href="#guides">All guides ${I('arrow')}</a></div><div class="learn">${labelCard()}${GUIDES.map(([k,t,d,c])=>`<a class="g" style="${C(c)}" href="#guides-${k}"><div class="sc">${scenes[k]()}</div><h3>${t}</h3><p>${d}</p></a>`).join('')}</div>${safety()}</section>`,

shop:cat=>{FX.cat=CATS.some(c=>c.id===cat)?cat:'';return `<div id="head">${shopHead()}</div>
<button class="sbar" data-open="search">${I('search')}<span>Search the collection</span></button>
<nav class="chips scroll" id="chips" aria-label="Product categories">${shopChips()}</nav>
<div class="fbar"><button class="fb sheetBtn" data-open="sheet" aria-haspopup="dialog">${I('sliders')}<span>Filters</span><b class="n" data-n="all"></b></button>${GROUPS.filter(g=>g.k!=='cat').map(selector).join('')}</div>
<div class="act"><p id="n" role="status"></p><div class="pills" id="pills"></div></div>
<h2 class="vh">Products</h2><ul class="grid" id="list"></ul><div id="nil"></div>`},

p:id=>{const p=byId(id);if(!p)return V.none();const c=CATS.find(c=>c.id===p.cat);return `<nav class="crumb" aria-label="Breadcrumb"><a class="more" href="#shop-${c.id}">${I('arrow').replace('class="i','style="transform:scaleX(-1)" class="i')} ${c.name}</a></nav><div class="pd"><div class="pic" style="${C(p.c)}">${tags(p)}${pack(p,SRC(p.id),`${esc(p.name)}, ${esc(p.sub)}`)}></div><div class="buybox"><h1 tabindex="-1">${esc(p.name)}</h1><p style="font-size:19px;margin-top:12px">${esc(p.sub)}</p><p class="price">${rand(p.price)}</p><p style="margin-bottom:22px;max-width:34em">${esc(p.text)}</p>${picker(p,'p')}<div class="row">${buyBtn(p,1)}</div>${facts(p)}${how(p)}${caution(p)}</div></div><section class="sec"><div class="hd"><h2>Goes well with</h2></div><ul class="grid">${inCatFirst(p.cat).filter(x=>x!==p).slice(0,4).map(x=>card(x)).join('')}</ul></section>`},

range:()=>{const S=[['face-cleanser','Cleanse','Lather in wet hands, massage for 20 seconds and rinse with warm water.','#E3C197'],['facial-toner','Tone','Sweep over with a cotton pad, then give it a minute to dry.','#E2AE58'],['hydrating-hyaluronic-serum','Treat','Press a few drops into damp skin. Prefer an oil? Use rosehip or vitamin E here.','#A8A262'],['face-moisturiser','Moisturise','Finish with shea and cocoa butter to seal everything in.','#CC7950']],ids=S.map(s=>s[0]);
return ph('The face range','%STORE%’s gentle, hydrating face care, in the order you’d use it.','#74403B')+
`<section class="sec"><div class="hd"><div><h2>Four easy steps</h2><p>Use all four, or start with a cleanser and a moisturiser and build from there.</p></div></div><div class="learn steps">${S.map(([id,t,d,c],i)=>{const p=byId(id);return `<div class="g" style="${C(c)}"><div class="pic">${blob()}<img class="pk" src="${SM(id)}" alt="" loading="lazy" decoding="async"></div><h3>${i+1}. ${t}</h3><p>${d}</p><p><a href="#p-${id}" style="font-weight:650;text-underline-offset:5px">${esc(p.name)}</a></p><div class="go"><span class="price">${rand(p.price)}</span>${buyBtn(p)}</div></div>`}).join('')}</div>
<div class="club"><p><b>Want to try before you commit?</b> The Starter Kit has minis of the cleanser, toner, vitamin E oil and moisturiser, plus Shea Soap and Body Cream.</p><a class="btn lite" href="#p-starter-kit">See the kit</a></div></section>
<section class="sec"><div class="hd"><h2>More for your face</h2><a class="more" href="#shop-face">Shop all face care ${I('arrow')}</a></div><ul class="grid">${inCatFirst('face').filter(p=>!ids.includes(p.id)).map(p=>card(p)).join('')}</ul>${safety()}</section>`},

about:()=>ph('Hello from %STORE%','A body care shop with a warm heart and a plain-speaking side.','#3A2118')+
`<section class="sec"><div class="story" style="${C('#E2AE58')}"><div class="frame">${land()}</div><div class="t"><h2>Good ingredients, no miracles</h2><p>Every product page tells you what’s in the jar, how big it is and how to use it. If we don’t know something, we don’t dress it up.</p><p>You won’t find promises to erase or fix your skin here. You will find lovely textures, clear directions and honest guides.</p><a class="btn" href="#guides">Read the guides ${I('arrow')}</a></div></div></section>
<section class="sec"><div class="hd"><div><h2>Ingredients you’ll meet</h2><p>Everything on our shelves is made by %STORE%, a South African brand of natural skincare.</p></div></div><div class="learn">${[['shea-butter','Shea butter','Pressed from the nut of the shea tree. Rich, softening and in most of the butters and creams.','#CC7950'],['african-black-soap','African black soap','Known as Alata Samina, and made by artisans in Ghana. The base of the face cleanser too.','#A8A262'],['rosehip-anti-aging-oil','Rosehip oil','A golden, lightweight oil from the fruit of wild roses. A few drops are plenty.','#E3C197']].map(([i,t,d,c])=>`<div class="g" style="${C(c)}"><div class="pic" style="--c:#ffffff70;aspect-ratio:1.2">${blob()}<img class="pk" src="${SM(i)}" alt="" loading="lazy" decoding="async"></div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>${safety()}</section>`,

info:()=>ph('Policies and contact','The final wording and details still need to be supplied.','#E2AE58')+
`<div class="prose" style="margin-top:18px">${[['Contact','Email, phone and social links','#CC7950'],['Shipping','Delivery areas, times and costs','#E2AE58'],['Returns','How returns, exchanges and refunds work','#A8A262'],['Privacy and cookies','What data is collected, and why','#E3C197'],['Terms','The rules of shopping here','#74403B']].map(([t,d,c])=>`<section style="${C(c)}"><h2>${t}</h2><p>${d}. To be added before launch.</p></section>`).join('')}</div>`,

guides:()=>ph('Good to know','Plain-language guides to labels, ingredients and everyday care.','#A8A262')+
`<div class="learn" style="margin-top:18px">${labelCard()}</div><div class="prose" style="margin-top:18px"><section id="guides-ingredients" style="${C('#E3C197')}">${scenes.ingredients()}<h2>Ingredients, explained</h2><ul><li><b>Shea butter</b> is a rich fat from the nut of the shea tree. It softens skin and slows moisture loss.</li><li><b>African black soap</b> is a traditional West African soap made with plant ash and oils. It cleans deeply, so moisturise after.</li><li><b>Rosehip oil</b> is a light, golden oil from wild rose fruit.</li><li><b>Hyaluronic acid</b> holds water at the skin’s surface. It works best on damp skin.</li><li><b>Kaolin</b> is a soft clay that soaks up extra oil.</li><li><b>Jojoba oil</b> feels light and isn’t greasy.</li></ul></section><section id="guides-use" style="${C('#CC7950')}">${scenes.use()}<h2>A simple routine</h2><ul><li>Cleanse with warm, not hot, water and pat dry.</li><li>Go from thinnest to thickest: toner, serum, oil, then cream or butter.</li><li>Moisturise within a few minutes of washing, while skin is still a little damp.</li><li>Exfoliate once or twice a week. Skip it on sore, broken or sunburnt skin.</li><li>Finish with a sunscreen in the morning. Nothing in this shop is a sunscreen.</li></ul></section><section id="guides-store" style="${C('#A8A262')}">${scenes.store()}<h2>Store it well</h2><ul><li>Keep jars closed, cool, dry and out of direct sun.</li><li>Use clean, dry hands or a small spoon.</li><li>Let soap bars dry between uses.</li><li>Butters can soften in summer. Stir, cool and carry on.</li><li>Colour and scent can vary a little between batches. That’s normal for natural ingredients.</li></ul></section><section style="${C('#E2AE58')}">${land()}<h2>How to patch test</h2><p>Dab a small amount on the inside of your arm, leave it on or rinse it as you normally would, and wait 24 hours.</p><p>If your skin stays calm, go ahead. If it itches, stings or turns red, wash it off and don’t use the product.</p><p>Natural doesn’t always mean gentle. Essential oils and nut oils can still cause a reaction.</p></section></div>${safety()}`,

faqs:()=>ph('Questions, answered','The things people ask most, in plain words.','#E3C197')+
`<section style="margin-top:28px">${[['Where do I start?','A cleanser and a moisturiser are enough to begin with. The Starter Kit has minis of six face and body favourites, so you can try before you buy full sizes.'],['Who makes the products?','Everything here is made by %STORE%, a South African natural skincare brand. They handcraft their range using African ingredients as far as possible.'],['How do I use African black soap?','Make a small lather in your hands instead of rubbing the bar on your skin. Massage gently, rinse after 20 to 30 seconds, and always moisturise afterwards.'],['Can I use a face oil and a moisturiser together?','Yes. Apply 2 to 5 drops of oil to clean skin, wait two or three minutes, then follow with moisturiser.'],['Are the products vegan?','Not all of them. Foot Balm contains beeswax and Vitamin C Overnight Repair Booster contains marine collagen. Check the pack for the full ingredient list.'],['I have sensitive skin. What should I do?','Patch test first and introduce one new product at a time. If you have a skin condition or allergies, speak to your doctor or pharmacist before you start.'],['How should I store everything?','Somewhere cool and dry, away from direct sunlight, with the lids closed.']].map(([q,a],i)=>`<details style="${C(CATS[(i+1)%6].c)}" ${i?'':'open'}><summary>${q}${I('plus')}</summary><p>${a}</p></details>`).join('')}</section>`,
none:()=>ph('This shelf is bare','That page doesn’t exist.','#CC7950')+`<p style="margin-top:26px"><a class="btn" href="#shop">Go to the shop ${I('arrow')}</a></p>`};

/* ---- routing ---- */
const TITLES={home:'%STORE%',shop:'Shop',range:'The face range',about:'Our story',guides:'Guides',faqs:'FAQs',info:'Policies and contact'};
let shown='',view='',keep=false;
function route(first){const h=location.hash.slice(1)||'home',[v,...r]=h.split('-'),arg=r.join('-');
  const key=v==='guides'?v:h;
  $$('dialog[open]').forEach(d=>d.close());drop(false);
  const draw=()=>{shown=key;
    if(v==='shop'&&!keep&&view!=='shop'&&view!=='p')wipe(),FX.sort='';keep=false;view=v;
    $('#main').innerHTML=(Object.hasOwn(V,v)?V[v]:V.none)(arg);
    const n=v==='p'?byId(arg)?.name:v==='shop'&&arg?CATS.find(c=>c.id===arg)?.name:TITLES[v];document.title=v==='home'?n:(n||'Page not found')+' · %STORE%';
    $$('.links>a').forEach(a=>a.getAttribute('href')==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    if($('#list')){list();showChip()}if($('.pts'))point('amount');rails();
    if(first!==true){scrollTo({top:0,behavior:'instant'});$('h1')?.focus({preventScroll:true})}jump()};
  const jump=()=>{watchFlow();if(v==='guides'&&arg)document.getElementById(h)?.scrollIntoView()};
  if(key===shown)return jump();
  if(first===true||calm.matches||!document.startViewTransition)draw();else document.startViewTransition(draw).finished.catch(()=>{})}
function point(k){$$('.pts button').forEach(b=>b.setAttribute('aria-expanded',b.dataset.pt===k));$$('.label [data-k]').forEach(g=>g.classList.toggle('on',g.dataset.k===k))}
function drop(o){$('#drop').hidden=!o;$('#dropBtn').setAttribute('aria-expanded',o)}

/* ---- bag, search, account ---- */
const say=t=>$('#say').textContent=t;
function drawBag(){const L=Object.entries(bag).map(([k,q])=>[line(k)[0],q,k,line(k)[1]]),n=L.reduce((a,[,q])=>a+q,0),t=L.reduce((a,[p,q])=>a+p.price*q,0);
  $('#cnt').textContent=n||'';$('#bagBtn').setAttribute('aria-label',`Shopping bag, ${n} item${n===1?'':'s'}`);
  $('#bag .db').innerHTML=n?L.map(([p,q,k,o])=>`<div class="li">${thumb(p)}<div><h3><a href="#p-${p.id}" style="text-decoration:none">${esc(p.name)}</a></h3><span style="font-size:15px">${esc(p.sub)}${o?`, ${esc(o.toLowerCase())}`:''}</span><div class="r"><span class="qty"><button data-q="${esc(k)},-1" aria-label="${q>1?'Remove one':'Remove'} ${esc(p.name)}">${I('minus')}</button><b>${q}</b><button data-q="${esc(k)},1" aria-label="Add one more ${esc(p.name)}">${I('plus')}</button></span><b>${rand(p.price*q)}</b></div></div></div>`).join(''):`<div class="empty">${leaf('','').replace('style="color:"','style="width:120px;margin:0 auto 16px;color:#7C7A45"')}<h3>Your bag is empty</h3><p style="margin:10px 0 20px">Find something lovely.</p><a class="btn" href="#shop">Browse the shop</a></div>`;
  $('#bag .df').hidden=!n;$('#bag .df').innerHTML=`<div class="tot"><span>Subtotal</span><span>${rand(t)}</span></div><p style="font-size:15px;margin-bottom:14px">Delivery is worked out at checkout.</p><button class="btn full" id="pay">Check out</button><p id="payNote" role="status" style="font-size:15px;margin-top:10px"></p>`;store.set('bag',bag)}
const TERMS=[...CATS.map(c=>c.name),...P.flatMap(p=>[p.name,...p.ing,...p.concerns])].filter((t,i,A)=>A.findIndex(x=>x.toLowerCase()===t.toLowerCase())===i),TRY=['Shea butter','Rosehip oil','Black soap','Dryness','Lavender'];
let inCat='';
function results(){const raw=$('#q').value.trim(),q=raw.toLowerCase();$('#qx').hidden=!raw;
  const top=p=>+(q&&!norm(p.name).includes(norm(q))),hit=P.filter(p=>says(p,q)).sort((a,b)=>top(a)-top(b)),L=hit.filter(p=>inC(p,inCat));
  const ideas=q?TERMS.filter(t=>t.toLowerCase().includes(q)&&t.toLowerCase()!==q).sort((a,b)=>b.toLowerCase().startsWith(q)-a.toLowerCase().startsWith(q)).slice(0,5):TRY;
  const pills=T=>T.map(t=>`<button class="pill" data-s="${esc(t)}">${esc(t)}</button>`).join('');
  $('#sug').innerHTML=ideas.length&&L.length?`<span>${q?'Suggestions':'Try'}</span>${pills(ideas)}`:'';
  $('#scat').innerHTML=[{id:'',name:'All',c:'#ffffff'},...CATS].map(c=>`<button data-c="${c.id}" style="${C(c.c)}" aria-pressed="${c.id===inCat}">${c.name}</button>`).join('');
  $('#res').innerHTML=L.length?(q||inCat?L:L.filter((p,i)=>L.findIndex(x=>x.cat===p.cat)===i)).map(p=>`<a href="#p-${p.id}">${thumb(p)}<span><b>${esc(p.name)}</b>${esc(p.sub)}<small>${catName(p)}${p.out?', out of stock':''}</small></span><span class="price">${rand(p.price)}</span></a>`).join('')
    :`<div class="empty nil">${art()}<h3>${raw?`Nothing found for “${esc(raw)}”`:'Nothing here yet'}</h3><p>${hit.length?`There ${hit.length===1?'is 1 match':`are ${hit.length} matches`} in other categories.`:'Check the spelling, or try one of these.'}</p><div class="sug">${hit.length?'<button class="pill" data-c="">Search all categories</button>':pills(TRY)}</div></div>`;
  $('#resN').textContent=q||inCat?`${L.length} product${L.length===1?'':'s'} found`:'';const all=$('#seeAll');all.hidden=!(L.length&&(q||inCat));all.firstChild.textContent=`See ${L.length===1?'it':'all '+L.length} in the shop `}
function drawAcc(){$('#acc .db').innerHTML=`<div class="empty"><h3>Sign-in comes later</h3><p style="margin:10px 0 0">Accounts aren’t connected in this design preview. You can still browse and fill a bag.</p></div>`}
const open=id=>{const d=$('#'+id);if(!d.open)d.showModal()};

/* ---- start ---- */
document.body.insertAdjacentHTML('afterbegin',DEFS);
$$('[data-i]').forEach(e=>e.insertAdjacentHTML('beforeend',I(e.dataset.i)));$$('.mark').forEach(e=>e.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M25 1c10-1 20 7 22 17s-1 17-7 23S20 49 11 42-1 24 3 14 15 2 25 1Z" fill="#CC7950"/><path d="M24.500 9C31 18 35 22.500 35 29a10.500 10.500 0 0 1-21 0C14 22.500 18 18 24.500 9Z" fill="#FFF3DC"/><path d="M24.500 38V24M24.500 31C24.500 26.500 27 24.500 30.500 24.500 30.500 28.500 28 31 24.500 31M24.500 34.500C24.500 30.500 22 28.500 18.500 28.500 18.500 32.500 21 34.500 24.500 34.500" fill="none" stroke="#74403B" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
$('#drop').innerHTML=CATS.map(c=>`<a href="#shop-${c.id}">${thumb(c)}<span>${c.name}</span></a>`).join('');
$('#menu .db').innerHTML=`<a href="#shop">Shop</a><div class="s">${CATS.map(c=>`<a href="#shop-${c.id}">${thumb(c)}${c.name}</a>`).join('')}</div><a href="#range">Face range</a><a href="#about">About</a><a href="#faqs">FAQs</a><a href="#guides">Guides</a>`;
$('footer').insertAdjacentHTML('afterbegin',symb('shea','dec','0 0 320 235','').replace('style="color:"','style="right:-90px;top:-60px;rotate:18deg"')+symb('moringa','dec','0 0 124 237','').replace('style="color:"','style="left:36%;bottom:-120px;rotate:-12deg"'));
$('#sheet .db').innerHTML=GROUPS.filter(g=>g.k!=='sort').map((g,i)=>`<section class="fold" data-g="${g.k}"><h3><button data-fold="1" aria-expanded="${i<3}" aria-controls="sh-${g.k}">${I(g.ic)}<span>${g.n}</span><b class="n" data-n="${g.k}"></b>${I('down','ch')}</button></h3><div class="inner"><div class="opts" id="sh-${g.k}" role="${g.how==='one'?'radiogroup':'group'}" aria-label="${g.n}" data-opts="${g.k}"></div></div></section>`).join('');
drawBag();drawAcc();results();

addEventListener('hashchange',route);
$('#q').addEventListener('input',results);
document.addEventListener('keydown',e=>{const t=e.target,k=e.key;
  // dropdowns: arrows move between options, Escape closes and returns to the button
  const box=t.closest?.('.sel'),step={ArrowDown:1,ArrowUp:-1,Home:'a',End:'z'}[k];
  if(box&&k==='Escape'&&!$('.pan',box).hidden){panel();$('.fb',box).focus();return}
  if(step&&(box||t.closest?.('[data-opts]'))){const O=$$('.opt',box||t.closest('[data-opts]')),i=O.indexOf(t);e.preventDefault();if(box&&$('.pan',box).hidden)panel(box.dataset.g);(step==='a'?O[0]:step==='z'?O.at(-1):O[(i+step+O.length)%O.length]||O[0]).focus()}
  // search: arrows move between the field and its results
  if((k==='ArrowDown'||k==='ArrowUp')&&t.closest?.('#q,#res a')){const O=[$('#q'),...$$('#res a')],n=O[O.indexOf(t.closest('#q,#res a'))+(k==='ArrowDown'?1:-1)];if(n){e.preventDefault();n.focus()}}
  if(k==='Enter'&&t.id==='q'){e.preventDefault();if(!$('#seeAll').hidden)$('#seeAll').click()}});
document.addEventListener('focusout',e=>{const s=e.target.closest?.('.sel');if(s&&e.relatedTarget&&!s.contains(e.relatedTarget))panel()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#drop').hidden){drop(false);$('#dropBtn').focus()}});
document.addEventListener('click',e=>{const t=e.target,b=t.closest('button,a');
  if(t.matches('dialog'))return t.close();
  if(!t.closest('.dd'))drop(false);if($('.sel')&&!t.closest('.sel'))panel();if(!b)return;const d=b.dataset;
  if(b.id==='dropBtn')drop($('#drop').hidden);
  if(d.open)open(d.open);
  if('close'in d)b.closest('dialog').close();
  if(d.pt)point(d.pt);
  if(d.dd)panel(b.getAttribute('aria-expanded')==='true'?'':d.dd);
  if(d.f!==undefined&&b.getAttribute('aria-disabled')!=='true'){const from=b.closest('[data-opts],.pills');choose(d.f);if(d.f.startsWith('sort:')&&b.closest('.sel')||from.id==='dd-sort'){panel();$('[data-dd=sort]').focus()}else($(`[data-f="${CSS.escape(d.f)}"]`,from)||$('button',from)||$('.fb:not([hidden])')).focus({preventScroll:true})}
  if('wipe' in d){wipe();if(d.wipe)setCat('');else list();const f=b.closest('dialog')?$('#show'):$$('.fb').find(x=>x.offsetParent);f?.focus({preventScroll:true})}
  if(d.fold)b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');
  if(b.id==='qx'){$('#q').value='';results();$('#q').focus()}
  if(b.id==='seeAll'){wipe();FX.q=$('#q').value.trim();keep=true;$('#search').close();if($('#list')){keep=false;setCat(inCat);scrollTo({top:0})}else location.hash='shop'+(inCat&&'-'+inCat)}
  if(b.closest('#chips')){e.preventDefault();const id=b.hash.slice(6);setCat(id,1);$('#chips [aria-current]').focus({preventScroll:true});return}
  if(d.qv){$('#quick .qb').innerHTML=quick(byId(d.qv));open('quick');$('#quick').scrollTop=0}
  if(d.s){$('#q').value=d.s;inCat='';results();$('#q').focus()}
  if('c' in d){inCat=d.c;results();($(`#scat [data-c="${d.c}"]`)).focus()}
  if(d.go&&b.getAttribute('aria-disabled')!=='true')step($('.rail',b.closest('.shelf')),+d.go);
  if(d.add){const p=byId(d.add),o=p.opts&&$('.optset :checked',b.closest('.qt,.buybox'))?.value,k=o?p.id+'~'+o:p.id;bag[k]=(bag[k]||0)+1;drawBag();say(p.name+(o?', '+o:'')+' added to bag');const s=$('span',b),was=b.dataset.was??=s.textContent;s.textContent='Added';$('svg',b).outerHTML=I('check');b.classList.add('done');$('#cnt').classList.remove('bump');void $('#cnt').offsetWidth;$('#cnt').classList.add('bump');clearTimeout(b._t);b._t=setTimeout(()=>{s.textContent=was;$('svg',b).outerHTML=I('bag');b.classList.remove('done')},1400)}
  if(d.q){const[i,n]=d.q.split(',');bag[i]+=+n;if(bag[i]<1)delete bag[i];drawBag();($(`[data-q="${i},${n}"]`)||$('#bag [data-close]')).focus()}
  if(b.id==='pay')$('#payNote').textContent='Checkout isn’t connected in this design preview.';
  if(b.matches('a[href^="#"]')&&b.getAttribute('href')===(location.hash||'#home')){b.closest('dialog')?.close();drop(false);if(!b.hash.startsWith('#guides-'))scrollTo({top:0})}
});

/* ---- category rails: native scrolling, plus arrows and arrow keys. Never moves by itself. ---- */
function step(r,d){const w=r.children[1].offsetLeft-r.children[0].offsetLeft,n=Math.max(1,Math.floor(r.clientWidth/w)-1);r.scrollBy({left:d*n*w,behavior:calm.matches?'instant':'smooth'})}
function ends(r){const x=r.scrollLeft,m=r.scrollWidth-r.clientWidth,[a,b]=$$('.ar',r.parentNode);a.setAttribute('aria-disabled',x<8);b.setAttribute('aria-disabled',x>m-8);a.hidden=b.hidden=m<8}
const sizes=new ResizeObserver(L=>L.forEach(e=>ends(e.target)));
/* moving colour rests while it is off screen */
const flowSeen=new IntersectionObserver(L=>L.forEach(x=>x.target.classList.toggle('rest',!x.isIntersecting)));
function watchFlow(){flowSeen.disconnect();$$('.flow').forEach(f=>flowSeen.observe(f))}
function rails(){sizes.disconnect();$$('.rail').forEach(r=>{let q;r.addEventListener('scroll',()=>{q??=requestAnimationFrame(()=>{q=null;ends(r)})},{passive:true});
  r.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&e.target===r){e.preventDefault();step(r,d)}});sizes.observe(r)})}
route(true);
