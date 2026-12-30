/* Clinic Roshd lead form: same Apps Script endpoint/mechanism as homepage quick form. */
(function(){
var AUTO_LOG_URL="https://script.google.com/macros/s/AKfycbztRY8wXDpaCNlbVSIkm1m9hvfUGwWNg96F2iaH6C3lHAPI6CHOxE9VCEVIr_MYfxl-/exec";
function normalizePhone(v){return String(v||"").replace(/[۰-۹]/g,function(d){return "۰۱۲۳۴۵۶۷۸۹".indexOf(d)}).replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[\s-]/g,"")}
document.querySelectorAll("form.lead-form").forEach(function(form){
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var box=form.closest(".lead-box"),err=box.querySelector(".lead-err"),ok=box.querySelector(".lead-ok");
  err.classList.remove("show");
  var name=form.querySelector("[name=name]").value.trim();
  var phone=normalizePhone(form.querySelector("[name=phone]").value);
  var hp=form.querySelector(".hp-field");
  if(hp&&hp.value){ok.classList.add("show");return}
  if(!name){err.textContent="اسمت را بنویس.";err.classList.add("show");return}
  if(!/^09\d{9}$/.test(phone)){err.textContent="شماره موبایل معتبر بنویس؛ ۱۱ رقمی با ۰۹.";err.classList.add("show");return}
  var btn=form.querySelector("button[type=submit]");if(btn.disabled)return;
  var orig=btn.textContent;btn.disabled=true;btn.textContent="در حال ثبت…";
  var payload={name:name,family:"",phone:"'"+phone,gender:"",birth:"",age:"",height:"",weight:"",percentile:"",source:form.getAttribute("data-source")||"سایت"};
  function attempt(){return fetch(AUTO_LOG_URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify(payload)})}
  attempt().catch(function(){return new Promise(function(r){setTimeout(r,1200)}).then(attempt)})
  .then(function(){btn.textContent="ثبت شد ✓";ok.classList.add("show");try{localStorage.setItem("leadDone","1")}catch(x){}})
  .catch(function(){btn.disabled=false;btn.textContent=orig;
   err.innerHTML='ثبت نشد؛ اینترنتت رو بررسی کن و دوباره بزن، یا در <a href="https://wa.me/989333118571" target="_blank" rel="noopener">واتساپ پیام بده</a>.';
   err.classList.add("show")});
 });
});
})();
