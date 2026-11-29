'use strict';
(() => {
  const root = document.documentElement;
  const storage = {get(key) {try{return localStorage.getItem(key);}catch{return null;}},set(key,value){try{localStorage.setItem(key,value);}catch{/* Preferences are optional. */}}};
  const themeButton = document.querySelector('.theme-toggle');
  const deskLamp = document.querySelector('#desk-lamp');
  function setTheme(theme) {
    const dark = theme === 'cocoa';
    root.dataset.theme = dark ? 'cocoa' : 'blush';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', dark ? 'Switch to blush afternoon theme' : 'Switch to cocoa evening theme');
    deskLamp.setAttribute('aria-label', dark ? 'Switch the desk to blush afternoon' : 'Switch the desk to cocoa evening');
    document.querySelector('.scene-time').textContent = dark ? 'a cocoa evening' : 'a blush afternoon';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#2e211e' : '#f8f2eb';
    storage.set('indah-theme', root.dataset.theme);
  }
  function toggleTheme(){setTheme(root.dataset.theme === 'cocoa' ? 'blush' : 'cocoa');}
  if (storage.get('indah-theme') === 'cocoa') setTheme('cocoa');
  themeButton.addEventListener('click',toggleTheme);
  deskLamp.addEventListener('click',toggleTheme);
  deskLamp.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleTheme();}});

  const motionButton = document.querySelector('#motion-toggle');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  function setMotion(paused, persist = false) {
    root.classList.toggle('motion-paused', paused);
    motionButton.setAttribute('aria-pressed', String(paused));
    motionButton.innerHTML = paused ? 'Motion paused <span aria-hidden="true">▷</span>' : 'Pause motion <span aria-hidden="true">Ⅱ</span>';
    motionButton.setAttribute('aria-label', paused ? (motionPreference.matches ? 'Motion is reduced by your device settings' : 'Resume animations') : 'Pause animations');
    if(persist)storage.set('indah-motion',paused?'paused':'running');
  }
  setMotion(motionPreference.matches || storage.get('indah-motion') === 'paused');
  motionButton.addEventListener('click',()=>{if(motionPreference.matches){setMotion(true);return;}setMotion(!root.classList.contains('motion-paused'),true);});
  motionPreference.addEventListener?.('change',event=>setMotion(event.matches || storage.get('indah-motion')==='paused'));

  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  function closeMenu(){menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation');nav.classList.remove('open');}
  menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open);});
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){closeMenu();menuToggle.focus();}});
  document.addEventListener('click',event=>{if(!event.target.closest('.site-header'))closeMenu();});
  window.matchMedia('(min-width: 801px)').addEventListener?.('change',event=>{if(event.matches)closeMenu();});

  const hint=document.querySelector('#scene-hint');
  const defaultHint=hint.innerHTML;
  document.querySelectorAll('[data-hint]').forEach(object=>{
    const show=()=>{hint.textContent='↳ '+object.dataset.hint;};
    const reset=()=>{hint.innerHTML=defaultHint;};
    object.addEventListener('mouseenter',show);object.addEventListener('focus',show);
    object.addEventListener('mouseleave',reset);object.addEventListener('blur',reset);
  });

  if('IntersectionObserver' in window){
    root.classList.add('js-reveal');
    const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:.06});
    document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));
    const sectionObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){nav.querySelectorAll('a').forEach(link=>{if(link.hash==='#'+entry.target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}});},{rootMargin:'-15% 0px -65% 0px'});
    document.querySelectorAll('main>section[id]').forEach(section=>sectionObserver.observe(section));
  }
  const progress=document.querySelector('.reading-progress');
  let scrollPending=false;
  function updateProgress(){const total=root.scrollHeight-window.innerHeight;progress.style.width=(total>0?Math.min(100,Math.max(0,window.scrollY/total*100)):0)+'%';scrollPending=false;}
  window.addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(updateProgress);}},{passive:true});
  window.addEventListener('resize',updateProgress);
  updateProgress();

  const filterStatus=document.querySelector('#filter-status');
  document.querySelectorAll('[data-filter]').forEach(button=>{
    button.addEventListener('click',()=>{
      document.querySelectorAll('[data-filter]').forEach(other=>{const selected=other===button;other.classList.toggle('active',selected);other.setAttribute('aria-pressed',String(selected));});
      let visible=0;
      document.querySelectorAll('.publication').forEach(paper=>{paper.hidden=button.dataset.filter!=='all'&&paper.dataset.status!==button.dataset.filter;if(!paper.hidden){paper.classList.add('visible');visible++;}});
      filterStatus.textContent=`Showing ${visible} ${button.dataset.filter==='all'?'research works':button.dataset.filter==='review'?'manuscript under review':'published articles'}.`;
      updateProgress();
    });
  });

  const copyButton=document.querySelector('#copy-email');
  const copyStatus=document.querySelector('#copy-status');
  let feedbackTimer;
  copyButton.addEventListener('click',async()=>{
    const email='indahtrihartini14@gmail.com';
    try{
      if(!navigator.clipboard?.writeText)throw new Error('Clipboard not available');
      await navigator.clipboard.writeText(email);
      copyButton.innerHTML='Email copied <span aria-hidden="true">✓</span>';
      copyStatus.textContent='Copied. A new conversation is one paste away.';
    }catch{
      const range=document.createRange();range.selectNodeContents(document.querySelector('.email-link'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
      copyStatus.textContent='Select and copy: '+email;
    }
    clearTimeout(feedbackTimer);feedbackTimer=setTimeout(()=>{copyButton.innerHTML='Copy email <span aria-hidden="true">+</span>';copyStatus.textContent='';},6000);
  });

  // Open all experience details for printing, then restore the visitor's state.
  let printOpenState=[];
  window.addEventListener('beforeprint',()=>{printOpenState=[...document.querySelectorAll('.job')].map(job=>[job,job.open]);printOpenState.forEach(([job])=>job.open=true);});
  window.addEventListener('afterprint',()=>printOpenState.forEach(([job,open])=>job.open=open));
})();
