(function(){
 var bar=document.createElement('div');bar.id='read-progress';document.body.appendChild(bar);
 function prog(){var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max*100):0)+'%';}
 addEventListener('scroll',prog,{passive:true});prog();
 var wrap=document.querySelector('.article-wrap');if(!wrap)return;
 var heads=[].slice.call(wrap.querySelectorAll(':scope > h2'));
 heads.forEach(function(h,i){h.id=h.id||('sec-'+(i+1));h.classList.add('c'+((i%5)+1));
   var n=document.createElement('span');n.className='h2n';n.textContent=(i+1).toLocaleString('fa-IR');h.prepend(n);});
 if(heads.length>2){
   var toc=document.createElement('nav');toc.id='toc';toc.setAttribute('aria-label','فهرست مقاله');
   heads.forEach(function(h){var a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent.replace(/^[۰-۹0-9]+\s*/,'');toc.appendChild(a);});
   var anchor=wrap.querySelector('.short-answer')||wrap.querySelector('.author-byline')||wrap.querySelector('h1');
   if(anchor)anchor.after(toc);
 }
})();
