(function(){
 var bar=document.createElement('div');bar.id='read-progress';document.body.appendChild(bar);
 function prog(){var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max*100):0)+'%';}
 addEventListener('scroll',prog,{passive:true});prog();
 var wrap=document.querySelector('.article-wrap');if(!wrap)return;
 var heads=[].slice.call(wrap.querySelectorAll(':scope > h2'));
 heads.forEach(function(h,i){h.id=h.id||('sec-'+(i+1));h.classList.add('c'+((i%5)+1));
   var n=document.createElement('span');n.className='h2n';n.textContent=(i+1).toLocaleString('fa-IR');h.prepend(n);});
 /* Easy Table of Contents: boxed, collapsible, h2 + h3, active-section highlight */
 var skip={'مقاله‌های مرتبط':1,'قد، صبر نمی‌کنه!':1};
 var items=heads.filter(function(h){return !skip[h.textContent.replace(/^[۰-۹0-9]+\s*/,'').trim()];});
 if(items.length>2){
   var toc=document.createElement('nav');toc.id='toc';toc.className='easy-toc';
   toc.setAttribute('aria-label','فهرست مطالب این مقاله');
   var head=document.createElement('button');head.type='button';head.className='toc-head';
   head.setAttribute('aria-expanded','true');
   head.innerHTML='<span class="toc-title">📑 فهرست مطالب این مقاله</span><span class="toc-toggle">بستن ▴</span>';
   toc.appendChild(head);
   var list=document.createElement('ol');list.className='toc-list';
   var links={};
   items.forEach(function(h,i){
     var li=document.createElement('li');li.className='toc-l2';
     var a=document.createElement('a');a.href='#'+h.id;
     var num=document.createElement('span');num.className='toc-num';num.textContent=(i+1).toLocaleString('fa-IR');
     a.appendChild(num);a.appendChild(document.createTextNode(h.textContent.replace(/^[۰-۹0-9]+\s*/,'')));
     li.appendChild(a);links[h.id]=a;
     var sub=document.createElement('ol');sub.className='toc-sub';var k=0;
     var el=h.nextElementSibling;
     while(el&&el.tagName!=='H2'){
       if(el.tagName==='H3'){k++;el.id=el.id||(h.id+'-'+k);
         var sli=document.createElement('li');
         var sa=document.createElement('a');sa.href='#'+el.id;sa.textContent=el.textContent;
         sli.appendChild(sa);sub.appendChild(sli);links[el.id]=sa;}
       el=el.nextElementSibling;
     }
     if(k)li.appendChild(sub);
     list.appendChild(li);
   });
   toc.appendChild(list);
   head.addEventListener('click',function(){
     var open=toc.classList.toggle('toc-closed')===false;
     head.setAttribute('aria-expanded',open?'true':'false');
     head.querySelector('.toc-toggle').textContent=open?'بستن ▴':'باز کردن ▾';
   });
   var anchor=wrap.querySelector('.short-answer')||wrap.querySelector('.author-byline')||wrap.querySelector('h1');
   if(anchor)anchor.after(toc);
   if('IntersectionObserver' in window){
     var io=new IntersectionObserver(function(es){
       es.forEach(function(e){if(e.isIntersecting&&links[e.target.id]){
         Object.keys(links).forEach(function(id){links[id].classList.remove('toc-active');});
         links[e.target.id].classList.add('toc-active');}});
     },{rootMargin:'-80px 0px -70% 0px'});
     Object.keys(links).forEach(function(id){var t=document.getElementById(id);if(t)io.observe(t);});
   }
 }
})();
