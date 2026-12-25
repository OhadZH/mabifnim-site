// mabifnim.app: decoration and the additive finder. No cookies, no tracking, nothing is sent anywhere. Every page works without it.
{let calm=false;const d=document,$=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)],clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// "stop animations": the device's setting, or the button; the choice lives only in this tab
const less=matchMedia("(prefers-reduced-motion: reduce)").matches,keep={get v(){try{return sessionStorage.getItem("still")==="1"}catch{return false}},set v(x){try{x?sessionStorage.setItem("still","1"):sessionStorage.removeItem("still")}catch{}}};
const still=on=>{calm=less||on;d.documentElement.classList.toggle("still",on);$$("[data-still]").forEach(b=>{b.textContent=on?"הפעלת אנימציות":"עצירת אנימציות"})};still(keep.v);
$$("[data-still]").forEach(b=>{b.hidden=less;b.addEventListener("click",()=>{keep.v=!keep.v;still(keep.v)})});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");if(e.target.id==="score")demo();io.unobserve(e.target)}),{threshold:.16,rootMargin:"0px 0px -4% 0px"});$$("[data-in]").forEach(e=>io.observe(e));
const top=$(".top"),say=$$(".say span"),tilts=$$(".tilt").map((el,i)=>({el,s:i%2?-1:1,v:0})),trust=$(".trust"),lk={v:1},toc=$$(".toc a"),heads=toc.map(a=>d.getElementById(a.hash.slice(1)));let raf=0;
// values glide towards the scroll position instead of jumping with each wheel step
function frame(){raf=0;const h=innerHeight;let more=false;const glide=(o,to)=>{const n=o.v+(to-o.v)*.14;if(Math.abs(to-n)>.002){o.v=n;more=true}else o.v=to};
 top.classList.toggle("on",scrollY>10);
 if(say.length){const r=$(".say p").getBoundingClientRect(),p=calm?1:(h*.86-r.top)/(h*.34+r.height/2);say.forEach((s,i)=>s.classList.toggle("on",p*say.length>i+.4))}
 if(!calm)tilts.forEach(t=>{const r=t.el.getBoundingClientRect();if(r.bottom<-200||r.top>h+200)return;glide(t,clamp((r.top+r.height/2-h/2)/h,-1,1));t.el.style.setProperty("--ry",t.s*(5+t.v*13)+"deg");t.el.style.setProperty("--rz",t.s*(1.4+t.v*3.4)+"deg")});
 if(trust){const r=trust.getBoundingClientRect();if(calm)lk.v=0;else if(r.bottom>-100&&r.top<h+100)glide(lk,clamp((r.top-h*.24)/(h*.42),0,1));trust.style.setProperty("--open",lk.v);trust.classList.toggle("shut",lk.v<.06)}
 if(heads.length){let k=0;heads.forEach((x,i)=>{if(x&&x.getBoundingClientRect().top<h*.36)k=i});toc.forEach((a,i)=>a.classList.toggle("now",i===k))}
 if(more)raf=requestAnimationFrame(frame)}
const kick=()=>{raf=raf||requestAnimationFrame(frame)};addEventListener("scroll",kick,{passive:true});addEventListener("resize",kick);kick();
// the additive finder on the home page: the list is fetched only when someone gets near it
const box=$("#hit"),inp=$("#e");if(box&&inp){const T={green:"ללא חשש ידוע",yellow:"חשש נמוך",orange:"חשש בינוני",red:"חשש גבוה"};let A=null,touched=false,t=0,cur=1;
 const load=()=>load.p=load.p||fetch("/additives/list.json").then(r=>r.json()).then(x=>A=x).catch(()=>{load.p=null}),by=c=>A&&A.find(a=>a[0]===c);
 const put=(code,name,tier,text,href)=>{clearTimeout(t);box.classList.add("swap");t=setTimeout(()=>{const e=$(".e",box),p=$(".pill",box);e.textContent=code;e.className="e t-"+(tier||"yellow");$("h3 span",box).textContent=name;p.textContent=T[tier]||"";p.className=tier?"pill t-"+tier:"pill";p.hidden=!tier;$("p",box).textContent=text;box.href=href;box.classList.remove("swap")},calm?0:220)};
 const show=a=>{$$(".ec").forEach(b=>b.classList.toggle("on",b.textContent===a[0]));put(a[0],a[1],a[2],a[3],"/additives/"+(a[4]||a[0].toLowerCase())+"/")};
 inp.addEventListener("focus",load);inp.addEventListener("input",async()=>{touched=true;box.setAttribute("aria-live","polite");await load();if(!A)return;const v=inp.value.trim().toLowerCase().replace(/^e[\s-]*(?=\d)/,"");if(!v)return show(by("E920"));
  const a=A.find(x=>x[0].toLowerCase()==="e"+v)||A.find(x=>x[0].toLowerCase().startsWith("e"+v)||x[1].toLowerCase().includes(v));a?show(a):put("?","לא מצאנו","","אפשר לחפש לפי מספר, כמו 420, או לפי שם, כמו סורביטול.","/additives/")});
 inp.form&&inp.form.addEventListener("submit",e=>{e.preventDefault();if(A&&$(".e",box).textContent!=="?")location.href=box.href});
 $$(".ec").forEach(b=>b.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||b.classList.contains("on"))return;const a=by(b.textContent);if(a){e.preventDefault();touched=true;show(a)}}));
 new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){load();o.disconnect()}},{rootMargin:"400px"}).observe(box);
 const tour=$$(".ec").map(b=>b.textContent);let seen=false;new IntersectionObserver(es=>seen=es[0].isIntersecting).observe(box);setInterval(()=>{if(calm||touched||!seen||d.hidden||!A)return;const a=by(tour[cur++%tour.length]);a&&show(a)},4200)}
// the full list: type to filter
const fl=$("#filter");if(fl){const rows=$$("#all a"),none=$("#none"),txt=rows.map(r=>r.textContent.toLowerCase());fl.addEventListener("input",()=>{const v=fl.value.trim().toLowerCase().replace(/^e[\s-]*(?=\d)/,"e"),w=/^\d/.test(v)?"e"+v:v;let n=0;rows.forEach((r,i)=>{const ok=!w||txt[i].includes(w);r.hidden=!ok;n+=ok});none.hidden=n>0})}
// score examples: one fixed number for each word
const words = $$(".words button"), num = $("#num"); let shown = 82, run = 0, auto = 0;
function pick(b) {
  const from = shown, to = Number(b.dataset.v), t0 = performance.now(), id = ++run, col = "var(--b" + b.dataset.b + ")";
  words.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  $("#word").textContent = b.textContent; num.parentNode.style.color = col;
  const step = (t) => {
    if (id !== run) return;
    const p = calm ? 1 : clamp((t - t0) / 900, 0, 1);
    shown = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 4))); num.textContent = shown;
    $$("#tk path").forEach((x, k) => { x.style.stroke = k < shown ? col : ""; });
    if (p < 1) requestAnimationFrame(step);
  };
  step(t0);
}
function demo() {
  if (calm || !words.length) return;
  const order = [4, 3, 2, 1]; let k = 0;
  const next = () => { if (calm) return; pick(words[order[k]]); k += 1; if (k < order.length) auto = setTimeout(next, 1700); };
  next();
}
words.forEach((b) => b.addEventListener("click", () => { clearTimeout(auto); pick(b); }));
if (words.length) pick(words[1]);
// the phone menu closes on a tap outside or Escape
const menu=$(".menu");if(menu){d.addEventListener("click",e=>{if(!menu.contains(e.target))menu.open=false});d.addEventListener("keydown",e=>{if(e.key==="Escape")menu.open=false})}}
