window.setupWatchlistLanguage = function setupWatchlistLanguage(data,searchIndex,norm,render){
  const L=window.WATCHLIST_CS,D=window.WATCHLIST_CS_ENTRIES;
  if(!L||!D)return {t:s=>s, isCs:()=>false};
  const operations=[], skip=new Set();
  const key='history-watchlist-language-v1';
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  let lang='en';
  try{const saved=localStorage.getItem(key);lang=saved==='cs'||saved==='en'?saved:(navigator.language||'en').toLowerCase().startsWith('cs')?'cs':'en'}catch(e){lang=(navigator.language||'en').toLowerCase().startsWith('cs')?'cs':'en'}
  const t=s=>lang==='cs'?(L.ui[s]||s):s;
  function text(el,cs){if(!el||cs==null)return;const en=el.textContent;skip.add(el);operations.push(c=>{el.textContent=c?cs:en})}
  function html(el,cs){if(!el||cs==null)return;const en=el.innerHTML;skip.add(el);operations.push(c=>{el.innerHTML=c?cs:en})}
  function attr(el,name,cs){if(!el||cs==null)return;const en=el.getAttribute(name);operations.push(c=>{if(c)el.setAttribute(name,cs);else if(en===null)el.removeAttribute(name);else el.setAttribute(name,en)})}
  function translatedNode(node,cs){const en=node.nodeValue;operations.push(c=>node.nodeValue=c?cs:en)}
  function period(s){
    const special={
      '1974–1997 (prologue: 2001)':'1974–1997 (prolog: 2001)',
      '1984, 1988 and 1998':'1984, 1988 a 1998',
      '356–323 BC':'356–323 př. n. l.','52–30 BC':'52–30 př. n. l.','AD 9–16':'9–16 n. l.',
      '1730s–1760s':'30.–60. léta 18. století','1760s–1780':'60. léta 18. století – 1780','Late 1770s–1780s':'Konec 70. let až 80. léta 18. století','1780s–1791':'80. léta 18. století – 1791','1853–1860s':'1853 – 60. léta 19. století','1890s':'90. léta 19. století','1920s–1933':'20. léta 20. století – 1933','1930s (with earlier flashbacks)':'30. léta 20. století (s retrospektivami)','1930s (focus: 3 September 1939)':'30. léta 20. století (těžiště: 3. září 1939)','1940s (non-linear narrative)':'40. léta 20. století (nelineární vyprávění)','Mid-1940s (non-linear narrative)':'Polovina 40. let 20. století (nelineární vyprávění)','1945–1950s':'1945 – 50. léta 20. století','Late 1940s (non-linear narrative)':'Konec 40. let 20. století (nelineární vyprávění)','Late 1940s–early 1950s (non-linear narrative)':'Konec 40. a počátek 50. let 20. století (nelineární vyprávění)','Early 1950s (non-linear narrative)':'Počátek 50. let 20. století (nelineární vyprávění)','1960s–1973':'60. léta 20. století – 1973','1980s (culmination: Soviet withdrawal, 1989)':'80. léta 20. století (vyvrcholení: odchod sovětských vojsk roku 1989)','1940s–1994 (focus: 1994)':'40. léta 20. století – 1994 (těžiště: rok 1994)','October 1943–early 1944':'Říjen 1943 – počátek roku 1944','11–12 October 1986':'11.–12. října 1986','1942–1945 (focus: July–August 1945; later hearings)':'1942–1945 (těžiště: červenec–srpen 1945 a pozdější slyšení)','1957–1962 (focus: February 1962)':'1957–1962 (těžiště: únor 1962)','July 1987 (with flashbacks to April 1986)':'Červenec 1987 (retrospektivy k dubnu 1986)','2001–January 2002':'2001 – leden 2002','2012–March 2013 (with earlier flashbacks)':'2012 – březen 2013 (s retrospektivami)','2004–2013 (focus: June 2013)':'2004–2013 (těžiště: červen 2013)','2019–2021 (focus: September–October 2021)':'2019–2021 (těžiště: září–říjen 2021)'};
    if(special[s])return special[s];
    const map={'aftermath of the coup':'po převratu','main narrative':'hlavní děj','focus:':'těžiště:','central wartime phase':'hlavní válečné období','approx.':'přibližně','with earlier flashbacks':'s retrospektivami','political arc; earlier and later memories':'politická dráha a vzpomínky na dřívější i pozdější období','central phase; broader biographical timeline':'hlavní období děje v širším životopisném rámci','January':'leden','February':'únor','March':'březen','April':'duben','May':'květen','June':'červen','July':'červenec','August':'srpen','September':'září','October':'říjen','November':'listopad','December':'prosinec','Spring':'jaro','Autumn':'podzim','autumn':'podzim','summer':'léto'};
    return s.replace(new RegExp(Object.keys(map).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g'),m=>map[m]).replace(/^([a-zá-ž])/,x=>x.toUpperCase());
  }
  const names={'Rome':'Řím','Barbarians':'Barbaři','Medici':'Medicejové','Shōgun':'Šógun','Maria Theresa':'Marie Terezie','Catherine the Great':'Kateřina Veliká','Victoria':'Viktorie','The Empress':'Císařovna','Genius':'Génius','Czech Century':'České století','The Crown':'Koruna','Band of Brothers':'Bratrstvo neohrožených','Masters of the Air':'Vládcové nebes','Chernobyl':'Černobyl'};
  const episodeNames={'Join or Die':'Spojit se, nebo zemřít','Independence':'Nezávislost',"Don't Tread on Me":'Nešlapej po mně','Reunion':'Shledání','Unite or Die':'Sjednotit se, nebo zemřít','Unnecessary War':'Zbytečná válka','The Happiness of All Mankind':'Štěstí všeho lidstva','Vichnaya Pamyat':'Věčná paměť','Avalanche':'Lavina','War':'Válka','Points':'Body','Cri de Coeur':'Výkřik srdce','Sleep, Dearie Sleep':'Spi, drahoušku, spi','Wolferton Splash':'Wolferton Splash','Currahee':'Currahee','Matrimonium':'Matrimonium','Peacefield':'Peacefield'};
  const nums={One:'1',Two:'2',Three:'3',Four:'4',Five:'5',Six:'6',Seven:'7',Eight:'8',Nine:'9',Ten:'10'};
  function title(x){
    if(x.id===137)return 'Příslib (The Promise)';
    if(L.titles[x.id]&&![8,34,36].includes(x.id))return L.titles[x.id];
    let [base,ep]=x.title.split(' · ');
    for(const [a,b] of Object.entries(names))if(base===a||base.startsWith(a+' ')){base=b+base.slice(a.length);break}
    if(x.originalEpisode)ep=x.originalEpisode;
    else if(ep){ep=episodeNames[ep]||ep.replace(/Episode (\d+)/,'$1. díl').replace(/Part (\d+)/,'$1. část').replace(/Part (One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten)/,(_,n)=>nums[n]+'. část').replace(/Chapter (One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten)/,(_,n)=>nums[n]+'. kapitola')}
    return base+(ep?' · '+ep:'');
  }
  const byEntry=new Map(data.entries.map(x=>[x.id,x]));
  for(const [i,s] of data.sections.entries()){
    const z=L.sections[i], ch=document.getElementById('era-'+s.roman), link=$('#eraNav a[href="#era-'+s.roman+'"]');
    if(!z||!ch)continue;
    text($('.chapter-title',ch),z[0]);text($('.chapter-era',ch),z[1]);
    $$('.chapter-text p',ch).forEach((p,j)=>text(p,z[3+j]));
    text($('small',link),z[2]);attr(link,'title',z[0]+' · '+z[1]);
  }
  for(const card of $$('.entry')){
    const id=Number(card.dataset.entry),x=byEntry.get(id);if(!x)continue;
    const ctitle=title(x).replace(/\b((?:S\d+E|S|E)\d+) to ((?:S\d+E|S|E)\d+)\b/g,'$1 až $2'),cperiod=period(x.period),cfocus=D[id];
    text($('.entry-title',card),ctitle);text($('.entry-focus',card),cfocus);
    const kind=$('.entry-kind',card);text(kind,x.type==='film'?'Film':'Seriál');
    const date=$('.entry-date span:first-child',card);
    if(date){const n=[...date.childNodes].find(n=>n.nodeType===3&&n.nodeValue.trim());if(n)translatedNode(n,' '+cperiod)}
    const input=$('.watch-input',card);attr(input,'aria-label','Označit blok '+x.position+' jako zhlédnutý');
    const tags=$$('.person-tag',card);for(const el of tags){const cs=L.people[el.dataset.filterPerson];if(cs)text(el,cs)}
    for(const el of $$('.thread-tag',card)){const cs=L.threads[el.dataset.filterCountry];if(cs){text(el,cs);attr(el,'title','Filtrovat: '+cs)}}
    const chapter=L.sections[data.sections.findIndex(s=>s.roman===x.era)];
    searchIndex.set(id,searchIndex.get(id)+' '+norm([ctitle,cperiod,cfocus,...x.people.map(p=>L.people[p]||p),...x.historicalThreads.map(p=>L.threads[p]||p),chapter?.[0]].join(' ')));
  }
  for(const el of $$('#personFilter option')){if(el.value&&L.people[el.value])text(el,L.people[el.value])}
  for(const el of $$('#countryFilter option')){if(el.value&&L.threads[el.value])text(el,L.threads[el.value])}
  $$('#about .intro-body p').forEach((p,i)=>text(p,L.about[i]));
  $$('#project .intro-body p').forEach((p,i)=>html(p,i===1?L.project[i].replace('Mnichov: Na prahu války','<em>Mnichov: Na prahu války</em>').replace('Masarykovi','<em>Masarykovi</em>'):L.project[i]));
  const description=$('meta[name="description"]');attr(description,'content','Chronologická cesta světovými dějinami od Alexandra Velikého po digitální věk.');
  const englishTitle=document.title;
  operations.push(c=>{document.title=c?'Dějiny na plátně · '+data.entries.length+' bloků ke zhlédnutí':englishTitle});
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let node;while(node=walker.nextNode()){
    const p=node.parentElement;if(!p||p.closest('script,style')||[...skip].some(el=>el.contains(node)))continue;
    const raw=node.nodeValue,trimmed=raw.trim();const cs=L.ui[trimmed]||(trimmed==='I Medici (Italian release title)'?'I Medici (italský distribuční název)':null);
    if(cs!==undefined&&cs!==null)translatedNode(node,raw.replace(trimmed,cs));
  }
  for(const el of $$('[aria-label],[title],[placeholder],[alt]'))for(const name of ['aria-label','title','placeholder','alt']){const en=el.getAttribute(name);if(en&&L.ui[en]&&!el.matches('.watch-control,.thread-tag,.era-pill'))attr(el,name,L.ui[en])}
  const nav=$('.topnav'),group=document.createElement('span');group.className='lang-switch';group.setAttribute('role','group');group.setAttribute('aria-label','Language / Jazyk');
  const buttons={};for(const [code,label] of [['en','EN'],['cs','CZ']]){const b=document.createElement('button');b.type='button';b.textContent=label;b.lang=code;b.setAttribute('aria-label',code==='cs'?'Čeština':'English');group.appendChild(b);buttons[code]=b;b.addEventListener('click',()=>{lang=code;try{localStorage.setItem(key,code)}catch(e){}apply();render()})}
  nav.appendChild(group);
  function apply(){const cs=lang==='cs';document.documentElement.lang=cs?'cs':'en-GB';for(const op of operations)op(cs);for(const code of Object.keys(buttons))buttons[code].setAttribute('aria-pressed',String(lang===code));const options=$$('#countryFilter option').slice(1);options.sort((a,b)=>a.text.localeCompare(b.text,cs?'cs':'en'));const select=$('#countryFilter'),value=select.value;for(const opt of options)select.appendChild(opt);select.value=value}
  apply();return {t,isCs:()=>lang==='cs',apply};
};
