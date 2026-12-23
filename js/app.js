import { createUniverse } from './universe.js';
const canvas = document.querySelector('#universe-transition');
const universe = createUniverse(canvas, document.querySelector('#universe-fallback'));
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
let busy=false;
let pendingHash=null;
// The browser owns history navigation; explicit section links use the signature transition.
document.addEventListener('click',async e=>{
  const a=e.target.closest('a[data-universe]');
  if(!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const hash=a.getAttribute('href');
  if(!hash||!hash.startsWith('#'))return;
  const target=document.getElementById(hash.slice(1));
  if(!target)return;
  e.preventDefault();
  if(busy)return;
  // Skip a repeated activation when this section is already at the top of the viewport.
  const top=target.getBoundingClientRect().top;
  if(location.hash===hash && Math.abs(top-92)<20){closeMenu();return;}
  const rect=a.getBoundingClientRect();
  closeMenu();busy=true;pendingHash=hash;
  const main=document.querySelector('main');
  main.setAttribute('aria-busy','true');
  try {
    await universe.play({reverse:hash==='#home',origin:{x:rect.x+rect.width/2,y:rect.y+rect.height/2},commit:()=>{
      if(pendingHash!==hash)return;
      if(location.hash!==hash)history.pushState(null,'',hash);
      target.scrollIntoView({block:'start',behavior:'instant'});
      target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
    }});
  } finally {busy=false;pendingHash=null;main.removeAttribute('aria-busy');}
});
window.addEventListener('popstate',()=>{pendingHash=null;closeMenu();});
const filters=[...document.querySelectorAll('.filter')],posts=[...document.querySelectorAll('.feed-card')],status=document.getElementById('feed-status');
filters.forEach(button=>button.addEventListener('click',()=>{
  const category=button.dataset.filter;
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  posts.forEach(p=>p.hidden=category!=='all'&&p.dataset.category!==category);
  const count=posts.filter(p=>!p.hidden).length;
  status.textContent=count+' example '+(count===1?'post':'posts')+' shown.';
}));
document.querySelectorAll('.appreciate').forEach(button=>button.addEventListener('click',()=>{
  const liked=button.getAttribute('aria-pressed')!=='true';
  button.setAttribute('aria-pressed',String(liked));
  button.textContent=liked?'✦ Appreciated':'✦ Appreciate';
  status.textContent=liked?'Appreciation marked in this preview.':'Preview appreciation removed.';
}));
