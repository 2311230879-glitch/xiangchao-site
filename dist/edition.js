'use strict';
(()=>{
document.querySelectorAll('[data-chapter]').forEach(button=>{const words=button.textContent.trim().split(/\s+/);if(words.length>1){button.replaceChildren();const number=document.createElement('span'),label=document.createElement('span');number.className='chapter-index';number.textContent=words.shift();label.textContent=words.join(' ');button.append(number,label)}});
const header=document.querySelector('.header'),nav=document.querySelector('#site-navigation'),toggle=document.querySelector('.menu-toggle');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','展开导航');toggle.textContent='☰';}
toggle.onclick=()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'关闭导航':'展开导航');toggle.textContent=open?'×':'☰'};
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus()}});
document.addEventListener('click',e=>{if(!header.contains(e.target))closeMenu()});
matchMedia('(min-width: 1101px)').addEventListener('change',closeMenu);
const links=[...nav.querySelectorAll('[data-section]')];const sections=links.map(a=>document.getElementById(a.dataset.section)).filter(Boolean);let queued=false;
function mark(){queued=false;let id='';for(const section of sections){if(section.getBoundingClientRect().top<=innerHeight*.38)id=section.id;}if(!sections.length)id='culture';links.forEach(a=>{if(a.dataset.section===id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});header.classList.toggle('header-scrolled',scrollY>35)}
function update(){if(!queued){queued=true;requestAnimationFrame(mark)}}addEventListener('scroll',update,{passive:true});addEventListener('resize',update,{passive:true});mark();
// Keep article metadata grounded in the displayed text, not invented popularity metrics.
const dialog=document.querySelector('#detail-content');if(dialog){const obs=new MutationObserver(()=>{const title=dialog.querySelector('#detail-title');if(!title||dialog.querySelector('.article-meta')||title.textContent.includes('来源'))return;const paragraphs=[...dialog.querySelectorAll(':scope > p')];const count=paragraphs.map(p=>p.textContent).join('').length;const meta=document.createElement('div');meta.className='article-meta';meta.textContent=`湘·不服 编辑整理 / 约 ${Math.max(1,Math.ceil(count/350))} 分钟阅读`;title.before(meta);});obs.observe(dialog,{childList:true});}
})();
