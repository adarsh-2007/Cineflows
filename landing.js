const reveals=[...document.querySelectorAll('.reveal')];
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
reveals.forEach(el=>io.observe(el));

document.querySelectorAll('[data-scroll]').forEach(a=>a.addEventListener('click',e=>{
 const id=a.getAttribute('href'); if(id && id.startsWith('#')){e.preventDefault();document.querySelector(id)?.scrollIntoView({behavior:'smooth'})}
}));

const nav=document.querySelector('.site-nav');
addEventListener('scroll',()=>nav.style.borderBottom=scrollY>20?'1px solid rgba(255,255,255,.08)':'1px solid transparent',{passive:true});
