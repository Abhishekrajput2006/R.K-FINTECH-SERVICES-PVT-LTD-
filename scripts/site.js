(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// reveal (alternate left / right)
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>{e.target.classList.remove('rv','l','r','u','z','in');e.target.style.transitionDelay=''},1500)}}),{threshold:.12});
const A=(el,c,d)=>{if(el.classList.contains('rv'))return;el.classList.add('rv',c);el.style.transitionDelay=(d||0)+'ms';io.observe(el)};
let k=0;const side=()=>(k++%2?'r':'l');
$$('.lgrid,.g4,.g3,.g2,.tl,.checks,.feat,.stats,.fg').forEach(g=>[...g.children].forEach((el,i)=>A(el,i%2?'r':'l',(i%4)*90)));
$$('.split,.row2').forEach(g=>[...g.children].forEach((el,i)=>A(el,((i===0)!==g.classList.contains('flip'))?'l':'r',0)));
$$('.lrow,details,.info>*,.tick li').forEach((el,i)=>A(el,i%2?'r':'l',(i%3)*70));
$$('.panels .pn').forEach((el,i)=>A(el,i%2?'r':'l',i*90));
$$('.sh,.cta .wrap,.ph-hero .wrap,.note,.tabs,.cmp,.mq,.calc,.panel,.map,.fb,.par .sh').forEach(el=>{if(!el.closest('.hc,.hcard'))A(el,side(),0)});
// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const b=e.target,n=+b.dataset.n,s=b.dataset.s||'';let i=0;const t=setInterval(()=>{i+=Math.max(1,n/40);if(i>=n){i=n;clearInterval(t)}b.textContent=Math.round(i)+s},35);co.unobserve(b)}));
$$('[data-n]').forEach(b=>co.observe(b));
// EMI
if($('#rA')){const f=n=>'₹ '+Math.round(n).toLocaleString('en-IN');const u=()=>{const P=+rA.value,r=+rR.value/1200,n=+rT.value*12;const e=P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);vA.textContent=f(P);vR.textContent=rR.value+'%';vT.textContent=rT.value+' years';oE.textContent=f(e);oI.textContent=f(e*n-P)};['rA','rR','rT'].forEach(i=>document.getElementById(i).oninput=u);u()}
// loan filter
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');$$('.row2').forEach(r=>r.classList.toggle('hide',b.dataset.f!=='all'&&r.dataset.g!==b.dataset.f))});
// preselect loan from ?loan=
const q=new URLSearchParams(location.search).get('loan'),sel=$('#enq select[name=loan]');
if(q&&sel){const m=[...sel.options].find(o=>o.text.toLowerCase().startsWith(q.slice(0,6)));if(m)sel.value=m.text}
// form -> WhatsApp
const WA='919076755277';
const fm=$('#enq');if(fm)fm.onsubmit=e=>{e.preventDefault();
const lines=[];[...fm.elements].forEach(el=>{if(!el.name||el.type==='submit'||el.type==='button')return;const v=(el.value||'').trim();if(!v)return;const lb=el.closest('label');let t=lb&&lb.firstChild?lb.firstChild.textContent:el.name;t=t.replace('*','').trim()||el.name;lines.push('*'+t+':* '+v)});
const loan=(fm.elements.loan&&fm.elements.loan.value)||'';
const msg='*New Loan Enquiry'+(loan?' - '+loan:'')+'*\nR.K. Fintech website\n\n'+lines.join('\n');
const ok=$('#ok');if(ok){ok.textContent='Thank you! WhatsApp is opening with your enquiry. Just press Send.';ok.hidden=false}
window.location.href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg)};
})();
