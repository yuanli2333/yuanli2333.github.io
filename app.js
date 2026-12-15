'use strict';
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const profile = window.PROFILE;
  const priority = [
    'hme','ecd','long','viewcrafter','sotu','eco','magictime','hbi','volo','madav2',
    'cot','llava','bind','t2t'
  ];
  const rank = p => priority.includes(p.id)?priority.indexOf(p.id):priority.length;
  const selected = [...window.SELECTED].sort((a,b)=>rank(a)-rank(b));
  const index = [...selected, ...(window.DBLP_PAPERS || [])];
  const key = t => t.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const library = Array.from(new Map(index.reverse().map(p => [key(p.title),p])).values()).sort(
    (a,b) => b.year-a.year || Number(a.venue === 'arXiv')-Number(b.venue === 'arXiv') || a.title.localeCompare(b.title,'en')
  );
  const gh = '<path fill="currentColor" stroke="none" d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.25.8-.56v-2.2c-3.3.73-4-1.4-4-1.4-.54-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.72.08-.72 1.18.08 1.8 1.21 1.8 1.21 1.05 1.8 2.75 1.28 3.42.98.1-.77.41-1.28.75-1.58-2.63-.3-5.4-1.32-5.4-5.86 0-1.3.46-2.35 1.22-3.18-.12-.3-.53-1.5.12-3.14 0 0 1-.32 3.23 1.21a11.26 11.26 0 0 1 5.92 0C17.2 4.9 18.2 5.22 18.2 5.22c.65 1.64.24 2.84.12 3.14.76.83 1.22 1.88 1.22 3.18 0 4.56-2.78 5.56-5.42 5.85.43.37.8 1.09.8 2.2v3.25c0 .31.21.67.82.56A11.7 11.7 0 0 0 12 .6Z"/>';
  const orcid = '<circle cx="12" cy="12" r="11.5" stroke="none" fill="currentColor"/><path stroke="white" stroke-width="1.7" d="M7 9v8m4-10h2.3a5 5 0 1 1 0 10H11Z"/><circle fill="white" stroke="none" cx="7" cy="6" r="1.1"/>';
  const icon = name => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' + (name==='Github'?gh:name==='ORCID'?orcid:window.ICONS[name])+'</svg>';
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const url = s => esc(/^https?:\/\/|^mailto:/.test(s) ? s : '#');
  const link = (href,txt,ic='') => '<a href="'+url(href)+'">'+(ic?icon(ic):'')+esc(txt)+'</a>';
  const chosen = id => selected.find(p=>p.id===id);
  const nav = $('#navigation'), menu = $('#menu'), dialog = $('#details');
  let zh = new URLSearchParams(location.search).get('lang')==='zh';
  if (!location.search) try { zh=localStorage.getItem('yuan-language')==='zh'; } catch {}
  let expanded=false, all=false, visible=priority.length;
  const t = (en,cn) => zh?cn:en;
  const tr = pair => pair[Number(zh)];
  const show = (el,text) => {el.textContent=text};
  const year=$('#year'), query=$('#query'), more=$('#more');
  const staticText = $$('[data-zh]').map(el => [el,el.textContent]);
  $('#cy').textContent=new Date().getFullYear();
  $$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
  function paperLinks(p,moreInfo=false,libraryRow=false){
    const scholarId = window.SCHOLAR_IDS?.[key(p.title)];
    const scholarLink = libraryRow && scholarId ? link('https://scholar.google.com/citations?view_op=view_citation&user=-5juAR0AAAAJ&citation_for_view=-5juAR0AAAAJ:'+encodeURIComponent(scholarId), t('Scholar','谷歌学术'), 'GraduationCap') : '';
    return '<div class="paperLinks">'+link(p.url,p.url.startsWith('https://dblp.org/')?'DBLP':t('Paper','论文'),'FileText')+
      (p.code?link(p.code,t('Code','代码'),'CodeXml'):'')+
      scholarLink+(moreInfo?'<button data-project="'+p.id+'">'+icon('BookOpen')+t('Overview','介绍')+'</button>':'')+'</div>';
  }
  function projects(){
    $('#projects').innerHTML=profile.projects.map(p=>'<article class="project"><button type="button" data-project="'+p.id+'" aria-haspopup="dialog" aria-label="'+t('Explore ','了解')+esc(p.name)+'"><span class="cover"><img width="1024" height="505" src="assets/'+p.image+'.webp" alt="'+esc(tr(p.alt))+'"></span><h3>'+esc(p.name)+'</h3></button><p>'+esc(tr(p.summary))+'</p>'+paperLinks(chosen(p.id),true)+'</article>').join('');
  }
  function detail(id) {
    const p=profile.projects.find(p=>p.id===id);
    const primary=chosen(id);
    $('#detailContent').innerHTML='<img src="assets/'+p.image+'.webp" alt="'+esc(tr(p.alt))+'"><div class="dialogBody"><h2 id="dialogTitle">'+esc(p.name)+'</h2><p>'+esc(tr(p.detail))+'</p>'+paperLinks(primary)+'<h3>'+t('Related papers','相关论文')+'</h3>'+[primary,...p.related.map(chosen)].map(q=>'<a class="related" href="'+url(q.url)+'"><small>'+esc(q.venue)+' · '+q.year+'</small>'+esc(q.title)+'</a>').join('')+'</div>';
    dialog.showModal();dialog.scrollTop=0;
  }
  $('#projects').addEventListener('click',e=>{const b=e.target.closest('[data-project]'); if(b)detail(b.dataset.project)});
  $('.close').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  function news(){
    $('#newsItems').innerHTML=profile.news.slice(0,expanded?undefined:4).map(([date,en,cn,ref])=>{
      const d = new Date(date+'-01T12:00:00Z');
      return '<li><a href="'+url(ref)+'"><time datetime="'+date+'">'+d.toLocaleDateString(t('en-US','zh-CN'),{month:t('short','numeric'),year:'numeric',timeZone:'UTC'})+'</time><span>'+esc(t(en,cn))+'</span></a></li>';
    }).join('');
    $('#showNews').innerHTML=(expanded?t('Show less','收起'):t('All news','全部动态'))+icon(expanded?'ChevronUp':'ChevronDown');
    $('#showNews').setAttribute('aria-expanded',String(expanded));
  }
  $('#showNews').onclick=()=>{expanded=!expanded;news()};
  function timeline(){
    const rows=[
      [t('2022 – Present','2022 至今'),t('Peking University','北京大学深圳研究生院'),t('Assistant Professor, Shenzhen Graduate School','科学智能学院、信息工程学院助理教授')],
      ['2017 – 2021',t('National University of Singapore','新加坡国立大学'),t('Ph.D., Learning and Vision Lab','博士，Learning and Vision 实验室')],
      ['2019 – 2020',t('Harvard University','哈佛大学'),t('Visiting Ph.D. student, Livingstone Lab','Livingstone 实验室访问博士生')],
      ['2013 – 2017',t('University of Science and Technology of China','中国科学技术大学'),t('Bachelor of Engineering','工学学士')]
    ];
    $('#timeline').innerHTML=rows.map(([date,inst,role])=>'<div class="position"><time>'+date+'</time><div><h3>'+inst+'</h3><p>'+role+'</p></div></div>').join('');
  }
  function paperHTML(p){
    const names=p.authors.map(x=>x==='Li Yuan'?'<strong>Li Yuan</strong>':esc(x)).join(', ');
    return '<article class="paper"><div class="venue">'+esc(p.venue)+'<time>'+p.year+'</time></div><div><h3><a href="'+url(p.url)+'">'+esc(p.title)+'</a></h3><p class="by">'+names+'</p></div>'+paperLinks(p,false,true)+'</article>';
  }
  function setYears(){
    const active=year.value;
    year.innerHTML='<option value="">'+t('All years','全部年份')+'</option>'+[...new Set(library.map(p=>p.year))].map(y=>'<option>'+y+'</option>').join('');
    year.value=active;
  }
  function refresh(reset=true, keepPosition=false){
    const q=key(query.value), filtering=q || year.value;
    if(reset) visible=all?10:priority.length;
    const filtered=(all?library:selected).filter(p=>(!year.value||p.year===+year.value)&&(!q||key([p.title,p.venue,...p.authors,p.year].join(' ')).includes(q)));
    $('#all').setAttribute('aria-pressed',String(all));
    $('#selected').setAttribute('aria-pressed',String(!all));
    let feedback='';
    if(filtering || all) feedback=filtered.length?t(filtered.length+' papers',filtered.length+' 篇论文'):t('No matching papers.','没有找到匹配的论文。');
    if(filtering) feedback+=' <button id="reset" class="textBtn">'+t('Clear filters','清除筛选')+'</button>';
    $('#feedback').innerHTML=feedback;
    if($('#reset'))$('#reset').onclick=()=>{query.value='';year.value='';refresh();query.focus()};
    const box=$('#papers');
    if(reset)box.innerHTML='';
    const before=box.childElementCount;
    box.insertAdjacentHTML('beforeend',filtered.slice(before,visible).map(paperHTML).join(''));
    if(!reset && !keepPosition && box.children[before]) {
      box.children[before].querySelector('h3 a').focus({preventScroll:true});
      box.children[before].scrollIntoView({block:'start'});
    }
    more.hidden=visible>=filtered.length;
    more.innerHTML=t('Show more papers','查看更多论文')+icon('ChevronDown');
  }
  query.oninput=()=>{if(query.value.trim())all=true;refresh()};
  year.onchange=()=>{if(year.value)all=true;refresh()};
  $('#selected').onclick=()=>{all=false;year.value='';query.value='';refresh()};
  $('#all').onclick=()=>{all=true;refresh()};
  more.onclick=()=>{visible+=all?15:8;refresh(false)};
  function paint(){
    document.documentElement.lang=t('en','zh-CN');
    document.title=t('Li Yuan 袁粒 · Peking University Shenzhen','袁粒 Li Yuan · 北京大学深圳研究生院');
    staticText.forEach(([el,en])=>show(el,t(en,el.dataset.zh)));
    $('#langText').textContent=t('中文','EN');
    $('#language').setAttribute('aria-label',t('切换为中文','Switch to English'));
    nav.setAttribute('aria-label',t('Main','主导航'));
    menu.setAttribute('aria-label',t('Menu','菜单'));
    $('#menu').innerHTML=icon('Menu');
    $('.close').setAttribute('aria-label',t('Close','关闭'));
    $('.tabs').setAttribute('aria-label',t('Publication list','论文列表'));
    query.placeholder=t('Search papers or authors','搜索论文、作者或会议');
    query.setAttribute('aria-label',query.placeholder);
    year.setAttribute('aria-label',t('Year','年份'));
    show($('#intro'),tr(profile.intro));
    show($('#bio'),tr(profile.bio));
    $('#contacts').innerHTML=link('mailto:'+profile.email,profile.email,'Mail')+link(profile.scholar,t('Google Scholar','谷歌学术'),'GraduationCap')+link(profile.github,'GitHub','Github')+link(profile.orcid,'ORCID','ORCID');
    projects();setYears();refresh();news();timeline();activeSection();
  }
  function toggle(open){
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.innerHTML=icon(open?'X':'Menu');
  }
  menu.onclick=()=>toggle(!nav.classList.contains('open'));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
  document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.composedPath().includes(menu))toggle(false)});
  $('#language').onclick=()=>{
    zh=!zh;toggle(false);
    try{localStorage.setItem('yuan-language',t('en','zh'))}catch{}
    try{const href=new URL(location.href);href.searchParams.set('lang',t('en','zh'));history.replaceState(null,'',href)}catch{}
    const current = [...$$('main > section')].reverse().find(s=>s.getBoundingClientRect().top<120);
    const offset = current?.getBoundingClientRect().top;
    const count=visible;
    paint();
    if(visible<count){visible=count;refresh(false,true)}
    if(current && current.id!=='about')window.scrollBy({top:current.getBoundingClientRect().top-offset,behavior:'instant'});
  };
  const navLinks=$$('nav a');
  function activeSection(){
    const nearEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-6;
    let current=navLinks[0];
    for(const a of navLinks) if($(a.hash).getBoundingClientRect().top<=118 || nearEnd)current=a;
    for(const a of navLinks) if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  }
  window.addEventListener('scroll',activeSection,{passive:true});
  window.addEventListener('resize',()=>{if(innerWidth>780)toggle(false);activeSection()});
  paint();
})();
