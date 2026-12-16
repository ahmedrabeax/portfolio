(function(){
var L=(document.documentElement.lang||'ar').slice(0,2),rtl=L==='ar';
var T={ar:{prev:'السابق',next:'التالي',skip:'انتقل إلى المحتوى',w:'الأعمال',s:'الخدمات',e:'الخبرة',c:'تواصل',
ct:'مشروع مميز: «الفراعنة والنار»',p:['المشروع','فيلم أنيميشن عن أكبر سرقة في مصر القديمة، مدته 12 دقيقة.'],r:['دوري','الكتابة والإخراج والمونتاج.'],o:['المخرجات','180 لقطة، و3 دبلجات صوتية، و14 لغة، بدقة 4K.'],watch:'شاهد الفيلم',
how:'كيف نعمل معًا؟',steps:[['الطلب','ترسل الفكرة والجمهور والمدة المطلوبة.'],['العرض','تستلم السعر وموعد التسليم قبل البدء.'],['التنفيذ','سيناريو ولوحة قصة، ثم المشاهد والصوت والمونتاج.'],['التسليم','ملف جاهز للنشر مع التعديلات المتفق عليها.']],
fq:'أسئلة شائعة',faq:[['كم تكلفة المشروع؟','تعتمد على المدة والمطلوب. أرسل التفاصيل وتحصل على السعر قبل البدء.'],['متى أستلم العمل؟','يُتفق على موعد التسليم قبل بدء التنفيذ.'],['ما صيغ التسليم؟','MP4 بدقة تصل إلى 4K، ونسخ للريلز والشورتس، وملفات ترجمة SRT.'],['هل تعمل عن بُعد؟','نعم، بالعربية والإنجليزية، من القاهرة (GMT+2).']],
brief:'أرسل تفاصيل مشروعك',name:'الاسم',svc:'الخدمة',len:'المدة أو الكمية',msg:'فكرة المشروع',wa:'إرسال عبر واتساب',mail:'إرسال بالبريد',waf:'واتساب'},
en:{prev:'Previous',next:'Next',skip:'Skip to content',w:'Work',s:'Services',e:'Experience',c:'Contact',ct:'Featured project: Pharaohs and Fire',p:['Project','A 12-minute animated film about the biggest robbery in ancient Egypt.'],r:['My role','Writing, directing and editing.'],o:['Deliverables','180 shots, 3 audio dubs, 14 languages, 4K.'],watch:'Watch the film',
how:'How we work',steps:[['Brief','You send the idea, audience and length.'],['Quote','You get the price and delivery date before work starts.'],['Production','Script and storyboard, then scenes, voice and edit.'],['Delivery','A publish-ready file with the agreed revisions.']],
fq:'FAQ',faq:[['How much does a project cost?','It depends on length and scope. Send the details and you get a price before work starts.'],['When will I receive it?','The delivery date is agreed before production.'],['What formats do you deliver?','MP4 up to 4K, Reels and Shorts versions, and SRT files.'],['Do you work remotely?','Yes, in Arabic and English, from Cairo (GMT+2).']],
brief:'Tell me about your project',name:'Name',svc:'Service',len:'Length or quantity',msg:'Project idea',wa:'Send on WhatsApp',mail:'Send by email',waf:'WhatsApp'},
es:{prev:'Anterior',next:'Siguiente',skip:'Saltar al contenido',w:'Trabajos',s:'Servicios',e:'Experiencia',c:'Contacto',ct:'Proyecto destacado: Faraones y fuego',p:['Proyecto','Película animada de 12 minutos sobre el mayor robo del antiguo Egipto.'],r:['Mi papel','Guion, dirección y montaje.'],o:['Entregables','180 planos, 3 doblajes, 14 idiomas, 4K.'],watch:'Ver la película',
how:'Cómo trabajamos',steps:[['Briefing','Envías la idea, el público y la duración.'],['Presupuesto','Recibes precio y fecha de entrega antes de empezar.'],['Producción','Guion y storyboard; después escenas, voz y montaje.'],['Entrega','Archivo listo para publicar con los cambios acordados.']],
fq:'Preguntas frecuentes',faq:[['¿Cuánto cuesta un proyecto?','Depende de la duración y el alcance. Recibes el precio antes de empezar.'],['¿Cuándo lo recibo?','La fecha se acuerda antes de la producción.'],['¿Qué formatos entregas?','MP4 hasta 4K, versiones Reels y Shorts, y archivos SRT.'],['¿Trabajas en remoto?','Sí, en árabe e inglés, desde El Cairo (GMT+2).']],
brief:'Cuéntame tu proyecto',name:'Nombre',svc:'Servicio',len:'Duración o cantidad',msg:'Idea del proyecto',wa:'Enviar por WhatsApp',mail:'Enviar por correo',waf:'WhatsApp'}};
var t=T[L]||T.ar;
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;e.setAttribute('data-v2gen','');return e;}
function stopVideos(){[].forEach.call(document.querySelectorAll('.pvwrap'),function(n){n.remove()});}

/* stacked covers */
[].forEach.call(document.querySelectorAll('.vgrid'),function(rail){
var cards=[].filter.call(rail.children,function(c){return c.classList.contains('vcard')});
if(cards.length<2)return;
var cf=el('div','cf'+(rail.classList.contains('s6')?' tall':''));
cf.setAttribute('data-cls',rail.className);
rail.parentNode.insertBefore(cf,rail);cf.appendChild(rail);rail.className='cf-rail';
var nav=el('div','cf-nav'),a=el('button','','‹'),b=el('button','','›'),ct=el('span');
a.type=b.type='button';a.setAttribute('aria-label',rtl?t.next:t.prev);b.setAttribute('aria-label',rtl?t.prev:t.next);
nav.style.direction='ltr';nav.appendChild(a);nav.appendChild(ct);nav.appendChild(b);cf.appendChild(nav);
var n=cards.length,i=0,dir=rtl?-1:1,sx=0,sy=0,dx=0,down=false,moved=false;
cards.forEach(function(c){c.setAttribute('draggable','false');});
function paint(drag){
var w=cards[0].offsetWidth,W=rail.clientWidth;if(!w)return;
var step=Math.max(18,Math.min((W-w)/2/2+w*.04,w*.34)),h=0;
cards.forEach(function(c,k){
var o=k-i;if(o>n/2)o-=n;if(o<-n/2)o+=n;
var d=Math.abs(o),x=o*dir*step+(o===0?(drag||0):0),s=Math.pow(.86,d);
c.style.setProperty('transform','translateX(calc(-50% + '+x+'px)) scale('+s+')','important');
c.style.setProperty('opacity',d>2?'0':'1','important');
c.style.setProperty('--dim',String(Math.min(d*.28,.6)));
c.style.zIndex=20-d;c.style.visibility=d>2?'hidden':'visible';
c.classList.toggle('is-on',o===0);c.tabIndex=o===0?0:-1;c.setAttribute('aria-hidden',o===0?'false':'true');
h=Math.max(h,c.offsetHeight);
});
rail.style.height=(h+34)+'px';ct.textContent=(i+1)+' / '+n;
}
function go(to){stopVideos();i=((to%n)+n)%n;paint();}
a.onclick=function(){go(i-dir)};b.onclick=function(){go(i+dir)};
rail.addEventListener('pointerdown',function(e){if(e.button)return;down=true;moved=false;sx=e.clientX;sy=e.clientY;dx=0;});
rail.addEventListener('pointermove',function(e){if(!down)return;dx=e.clientX-sx;
if(!moved){if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(e.clientY-sy))return;moved=true;rail.classList.add('drag');try{rail.setPointerCapture(e.pointerId)}catch(x){}}
paint(dx);});
function up(){if(!down)return;down=false;rail.classList.remove('drag');if(moved&&Math.abs(dx)>45)go(i+(dx*dir<0?1:-1));else paint();}
rail.addEventListener('pointerup',up);rail.addEventListener('pointercancel',up);
rail.addEventListener('dragstart',function(e){e.preventDefault()});
window.addEventListener('click',function(e){
if(!rail.contains(e.target))return;
var c=e.target.closest('.vcard');
if(moved){moved=false;e.preventDefault();e.stopImmediatePropagation();return;}
if(c&&!c.classList.contains('is-on')){e.preventDefault();e.stopImmediatePropagation();go(cards.indexOf(c));}
},true);
cf.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){go(i-dir);e.preventDefault()}if(e.key==='ArrowRight'){go(i+dir);e.preventDefault()}});
if(window.ResizeObserver)new ResizeObserver(function(){paint()}).observe(rail);else window.addEventListener('resize',function(){paint()});
paint();
});

var main=document.querySelector('main');if(!main)return;
main.id=main.id||'content';
var sk=el('a','skip',t.skip);sk.href='#'+main.id;document.body.insertBefore(sk,document.body.firstChild);
var tools=document.querySelector('.nav-tools');
if(tools){var dl=el('div','dlinks','<a href="#work">'+t.w+'</a><a href="#services">'+t.s+'</a><a href="#exp">'+t.e+'</a><a href="#contact">'+t.c+'</a>');tools.parentNode.insertBefore(dl,tools);}

/* featured case study */
var work=document.querySelector('#work .wrap'),head=work&&work.querySelector('.sec-head');
if(head){
var cs=el('article','x-card case','<a class="thumb" href="https://www.youtube.com/watch?v=CRDMka6LlLQ" target="_blank" rel="noopener"><img loading="lazy" src="https://i.ytimg.com/vi/CRDMka6LlLQ/hqdefault.jpg" alt=""></a><div><h3>'+t.ct+'</h3><dl>'+[t.p,t.r,t.o].map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join('')+'</dl><p><a class="btn btn-o" href="https://www.youtube.com/watch?v=CRDMka6LlLQ" target="_blank" rel="noopener">'+t.watch+'</a></p></div>');
head.parentNode.insertBefore(cs,head.nextSibling);
}

/* process, faq, brief */
var box=el('div','v2x');
var opts=[].map.call(document.querySelectorAll('.svc-chip b'),function(x){return '<option>'+x.textContent+'</option>'}).join('');
box.innerHTML='<section class="x"><h2>'+t.how+'</h2><ol class="steps2">'+t.steps.map(function(s){return '<li class="x-card"><b>'+s[0]+'</b><div>'+s[1]+'</div></li>'}).join('')+'</ol></section>'
+'<section class="x faq"><h2>'+t.fq+'</h2>'+t.faq.map(function(f){return '<details class="x-card"><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>'}).join('')+'</section>'
+'<section class="x" id="brief"><h2>'+t.brief+'</h2><form class="x-card brief"><label>'+t.name+'<input name="n" required autocomplete="name"></label><label>'+t.svc+'<select name="s">'+opts+'</select></label><label class="full">'+t.len+'<input name="l"></label><label class="full">'+t.msg+'<textarea name="m" rows="4" required></textarea></label><div class="row full"><button type="submit" value="wa">'+t.wa+'</button><button type="submit" value="mail">'+t.mail+'</button></div></form></section>';
main.appendChild(box);
box.querySelector('form').addEventListener('submit',function(e){
e.preventDefault();var f=e.target,q=function(k){return f.elements[k].value.trim()};
var txt=t.name+': '+q('n')+'\n'+t.svc+': '+q('s')+'\n'+t.len+': '+q('l')+'\n'+t.msg+': '+q('m');
if(e.submitter&&e.submitter.value==='mail')location.href='mailto:ahmedrabea20030gjb@gmail.com?subject='+encodeURIComponent(t.brief)+'&body='+encodeURIComponent(txt);
else window.open('https://wa.me/201503995998?text='+encodeURIComponent(txt),'_blank','noopener');
});
var wa=el('a','wa',t.waf);wa.href='https://wa.me/201503995998';wa.target='_blank';wa.rel='noopener';document.body.appendChild(wa);
})();

/* sticky section bar: switch or close tabs from anywhere */
(function(){
var L=(document.documentElement.lang||'ar').slice(0,2);
var closeTxt={ar:'إغلاق القسم',en:'Close section',es:'Cerrar sección'}[L]||'Close';
var tabs=[].slice.call(document.querySelectorAll('.tab'));
var nav=document.getElementById('nav');
function navH(){return nav?nav.offsetHeight:0;}
function setVar(){document.documentElement.style.setProperty('--navh',navH()+'px');}
setVar();window.addEventListener('resize',setVar);window.addEventListener('scroll',setVar,{passive:true});
[].forEach.call(document.querySelectorAll('.panel'),function(p){
var bar=document.createElement('div');bar.className='pbar';bar.setAttribute('data-v2gen','');
tabs.forEach(function(t){
var b=document.createElement('button');b.type='button';b.className='pb';
b.textContent=t.querySelector('.t-name').textContent;
var name=t.getAttribute('data-tab');
if(name===p.getAttribute('data-tab'))b.setAttribute('aria-current','true');
b.addEventListener('click',function(){
var target=document.getElementById('panel-'+name);
if(target.hidden)t.click();
/* wait for the open/close animation, then go to the start of the section */
setTimeout(function(){window.scrollTo({top:target.getBoundingClientRect().top+window.pageYOffset-navH(),behavior:'smooth'});},340);
});
bar.appendChild(b);
});
var x=document.createElement('button');x.type='button';x.className='pbx';x.textContent='✕';x.setAttribute('aria-label',closeTxt);
x.addEventListener('click',function(){p.querySelector('.p-close').click();});
bar.appendChild(x);
p.insertBefore(bar,p.firstChild);
});
})();
