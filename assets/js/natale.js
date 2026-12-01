/* Pizzeria da Lello - VESTE NATALIZIA (versione A scelta dal cliente, 01/12/2026)
   Si accende da sola dal 1 dicembre 2026 e si spegne da sola dopo il 6 gennaio 2027:
   poi il sito torna quello normale senza toccare nulla.
   Per un altro anno: cambiare le due date qui sotto (DAL / AL).
   Prova in qualsiasi giorno: ?natale=1 (resta attiva in quella scheda), ?natale=0 per spegnerla.
   Grafica in assets/css/natale.css, immagini in assets/img/sfondi/natale-* e assets/img/natale,
   disegni in assets/bg/natale. */
(function(){
'use strict';
var DAL=new Date(2026,11,1);          /* 1 dicembre 2026, dalle 00:00 */
var AL =new Date(2027,0,7);           /* fino al 6 gennaio 2027 compreso (si spegne il 7 alle 00:00) */

var oggi=new Date(), on=(oggi>=DAL && oggi<AL);
try{
  var q=(location.search.match(/[?&]natale=([01])\b/)||[])[1];
  if(q){ sessionStorage.setItem('lello-natale',q); }
  q=q||sessionStorage.getItem('lello-natale');
  if(q==='1'||q==='0') on=(q==='1');
}catch(e){}
if(!on) return;
var root=document.documentElement;
root.setAttribute('data-stagione','natale');
root.setAttribute('data-natale','a');

var mobile=function(){ return innerWidth<700; };
var calma=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var DIS=['stella','agrifoglio','abete','pallina','campanella'];

/* disegni a linea natalizi al posto di 2 su 3 di quelli normali (stessa posizione, stessa parallasse) */
function addobbi(){
  var k=0;
  [].forEach.call(document.querySelectorAll('.deco'),function(s){
    if(k%3!==2){
      var u='url(assets/bg/natale/'+DIS[k%DIS.length]+'.svg)';
      s.style.webkitMaskImage=u; s.style.maskImage=u;
      if(k%4===1) s.classList.add('deco-c3n');
    }
    k++;
  });
}
function el(tag,cls,html){ var e=document.createElement(tag); e.className=cls; e.setAttribute('aria-hidden','true'); if(html) e.innerHTML=html; return e; }
function r(a,b){ return a+Math.random()*(b-a); }

/* neve fitta nella hero, con fiocchi veri */
function neve(h){
  if(calma) return;
  var n=mobile()?40:90, html='';
  for(var i=0;i<n;i++){
    var f=Math.random()<.35, s=f?r(12,22):r(5,10);
    html+='<i class="'+(f?'f':'')+'" style="left:'+r(0,100).toFixed(1)+'%;--s:'+s.toFixed(1)+'px;--o:'+r(.6,1).toFixed(2)+
      ';--d:'+r(8,17).toFixed(1)+'s;--r:-'+r(0,17).toFixed(1)+'s;--x:'+r(-30,30).toFixed(0)+'px"></i>';
  }
  h.insertBefore(el('div','neve',html),h.firstChild);
}
/* palline appese ai lati */
var COL=['#B3261E','#B8860B','#1F4D3A','#B3261E','#C9A227'];
function pallina(c,stella){
  return stella
   ? '<svg viewBox="0 0 40 40"><path d="M20 3l4.9 10.6 11.6 1.3-8.6 7.9 2.4 11.4L20 28.4 9.7 34.2l2.4-11.4L3.5 14.9l11.6-1.3z" fill="'+c+'"/></svg>'
   : '<svg viewBox="0 0 40 46"><rect x="15" y="0" width="10" height="7" rx="1.5" fill="#C9A227"/><circle cx="20" cy="26" r="18" fill="'+c+'"/><ellipse cx="13" cy="19" rx="5" ry="3.2" fill="#fff" opacity=".35" transform="rotate(-35 13 19)"/><path d="M4 26c8 4 24 4 32 0" stroke="#fff" stroke-opacity=".45" stroke-width="2" fill="none"/></svg>';
}
function appese(box,quante,piccole,lati){
  lati=lati||['l','r']; var html='';
  lati.forEach(function(lato,j){
    for(var i=0;i<quante;i++){
      var x=(piccole?3:2)+i*(piccole?9:5.2)+r(-1,1), lung=(piccole?30:60)+((i+j)%3)*(piccole?22:46)+r(0,20);
      var c=COL[(i+j*2)%COL.length], st=(i===quante-1 && !piccole);
      html+='<span class="pend" style="'+(lato==='l'?'left':'right')+':'+x.toFixed(1)+'%;--l:'+lung.toFixed(0)+'px;--w:'+(piccole?18:r(26,36)).toFixed(0)+'px;--t:'+r(3.2,5).toFixed(1)+'s;--dl:-'+r(0,4).toFixed(1)+'s">'+pallina(c,st)+'</span>';
    }
  });
  box.innerHTML=html;
}

function monta(){
  var h=document.querySelector('.hero')||document.querySelector('.e404');   /* home e menu: hero; pagina 404 */
  if(h && !h.querySelector('.neve,.ghirlanda')){
    neve(h);
    h.appendChild(el('div','ghirlanda'));
    h.appendChild(el('div','cumulo'));
    var p=el('div','appese'); appese(p,mobile()?2:4,mobile()); h.appendChild(p);
  }
  /* sezioni della home: rametto in un angolo e palline sull'altro lato */
  /* sezioni della home: un rametto per angolo; dal rametto opposto pendono 2-3 palline, cosi non fluttuano */
  ['storia','dove','faq'].forEach(function(id,i){
    var s=document.getElementById(id); if(!s || s.querySelector('.rametto')) return;
    var lato=i%2?'l':'r', html='', pos=mobile()?[.62]:[.5,.68,.86];
    pos.forEach(function(f,j){
      html+='<span class="pend" style="'+(lato==='l'?'left':'right')+':calc(var(--rw) * '+f+');--l:'+(18+((i+j)%3)*16+r(0,8)).toFixed(0)+'px;--w:'+(mobile()?14:18)+'px;--t:'+r(3.2,5).toFixed(1)+'s;--dl:-'+r(0,4).toFixed(1)+'s">'+pallina(COL[(i+j*2)%COL.length],false)+'</span>';
    });
    var p=el('div','appese appese-sec',html); s.appendChild(p);
    s.appendChild(el('div','rametto rametto-l'));
    s.appendChild(el('div','rametto rametto-r'));
  });
  var lg=document.querySelector('main.legal');                            /* privacy: solo la ghirlanda in alto */
  if(lg && !lg.querySelector('.ghirlanda')) lg.appendChild(el('div','ghirlanda'));
  var pr=document.getElementById('prenota')||document.querySelector('body[data-page="menu"] main > section.sec:last-of-type');
  if(pr && !pr.querySelector('.ghirlanda')) pr.appendChild(el('div','ghirlanda ghirlanda-sec'));
  var f=document.querySelector('.ftr'); if(f && !f.querySelector('.ghirlanda')) f.appendChild(el('div','ghirlanda ghirlanda-ftr'));
  addobbi();
}
/* parte dopo main.js e tema.js, che disegnano testata, footer e decorazioni */
function via(){ setTimeout(monta,60); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',via); else via();
})();
