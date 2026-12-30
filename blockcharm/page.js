const choice=new URLSearchParams(location.search).get('lang');
const lang=['ru','en'].includes(choice)?choice:(navigator.language.startsWith('ru')?'ru':'en');
document.documentElement.lang=lang;
for(const el of document.querySelectorAll('[data-lang]')) el.hidden=el.dataset.lang!==lang;
document.querySelector('[hreflang="'+lang+'"]').setAttribute('aria-current','true');
for(const a of document.querySelectorAll('a.local'))a.href+='?lang='+lang;
const heading=document.querySelector('article:not([hidden]) h1');
if(heading)document.title=heading.textContent+' · Block Charm';
const buttons=document.querySelectorAll('[data-view]');
for(const button of buttons)button.onclick=()=>{
 for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));
 for(const image of document.querySelectorAll('.gallery img'))image.hidden=image.id!==button.dataset.view;
};
