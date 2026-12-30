
"use strict";
var FA="۰۱۲۳۴۵۶۷۸۹";
function fa(n){return String(n).replace(/[0-9]/g,function(d){return FA[d]}).replace(/\./g,"٫").replace(/,/g,"٬")}
function faNum(n,dec){return fa(Number(n).toFixed(dec==null?1:dec).replace(/\.0$/,""))}
function $(id){return document.getElementById(id)}
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Jalali calendar (same logic as live site) */
var BREAKS=[-61,9,38,199,426,686,756,818,1111,1181,1210,1635,2060,2097,2192,2262,2324,2394,2456,3178];
function div(a,b){return ~~(a/b)} function mod(a,b){return a-~~(a/b)*b}
function jalCal(jy){var bl=BREAKS.length,gy=jy+621,leapJ=-14,jp=BREAKS[0],jm,jump,leap,leapG,march,n,i;
 for(i=1;i<bl;i++){jm=BREAKS[i];jump=jm-jp;if(jy<jm)break;leapJ+=div(jump,33)*8+div(mod(jump,33),4);jp=jm}
 n=jy-jp;leapJ+=div(n,33)*8+div(mod(n,33)+3,4);
 if(mod(jump,33)===4&&jump-n===4)leapJ+=1;
 leapG=div(gy,4)-div((div(gy,100)+1)*3,4)-150;march=20+leapJ-leapG;
 if(jump-n<6)n=n-jump+div(jump+4,33)*33;
 leap=mod(mod(n+1,33)-1,4);if(leap===-1)leap=4;
 return{leap:leap,gy:gy,march:march}}
function j2d(jy,jm,jd){var r=jalCal(jy);return g2d(r.gy,3,r.march)+(jm-1)*31-div(jm,7)*(jm-7)+jd-1}
function g2d(gy,gm,gd){var d=div((gy+div(gm-8,6)+100100)*1461,4)+div(153*mod(gm+9,12)+2,5)+gd-34840408;
 return d-div(div(gy+100100+div(gm-8,6),100)*3,4)+752}
function d2g(jdn){var j=4*jdn+139361631,i;j+=div(div(4*jdn+183187720,146097)*3,4)*4-3908;
 i=div(mod(j,1461),4)*5+308;var gd=div(mod(i,153),5)+1,gm=mod(div(i,153),12)+1,gy=div(j,1461)-100100+div(8-gm,6);
 return{gy:gy,gm:gm,gd:gd}}
function toGregorian(jy,jm,jd){return d2g(j2d(jy,jm,jd))}
function toJalaali(gy,gm,gd){var jdn=g2d(gy,gm,gd),gy2=d2g(jdn).gy,jy=gy2-621,r=jalCal(jy),jdn1f=g2d(gy2,3,r.march),k=jdn-jdn1f,jm,jd;
 if(k>=0){if(k<=185){jm=1+div(k,31);jd=mod(k,31)+1}else{k-=186;jm=7+div(k,30);jd=mod(k,30)+1}}
 else{jy-=1;k+=179;if(r.leap===1)k+=1;jm=7+div(k,30);jd=mod(k,30)+1}
 return{jy:jy,jm:jm,jd:jd}}
var MONTHS=["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"];
function fillDateSelects(dayEl,monthEl,yearEl){
 var now=new Date(),tj=toJalaali(now.getFullYear(),now.getMonth()+1,now.getDate()),h,i;
 h='<option value="">روز</option>';for(i=1;i<=31;i++)h+='<option value="'+i+'">'+fa(i)+"</option>";dayEl.innerHTML=h;
 h='<option value="">ماه</option>';for(i=0;i<12;i++)h+='<option value="'+(i+1)+'">'+MONTHS[i]+"</option>";monthEl.innerHTML=h;
 h='<option value="">سال</option>';for(i=tj.jy-1;i>=tj.jy-19;i--)h+='<option value="'+i+'">'+fa(i)+"</option>";yearEl.innerHTML=h;
}
function readBirth(dayEl,monthEl,yearEl){
 var d=+dayEl.value,m=+monthEl.value,y=+yearEl.value;
 if(!d||!m||!y)return null;
 var maxDay=m<=6?31:(m<=11?30:(jalCal(y).leap===0?30:29));
 if(d>maxDay)return{invalid:true};
 var g=toGregorian(y,m,d),birth=new Date(g.gy,g.gm-1,g.gd),today=new Date();today.setHours(0,0,0,0);
 if(birth>today)return{invalid:true};
 var years=today.getFullYear()-birth.getFullYear(),months=today.getMonth()-birth.getMonth(),days=today.getDate()-birth.getDate();
 if(days<0){months--;days+=new Date(today.getFullYear(),today.getMonth(),0).getDate()}
 if(months<0){years--;months+=12}
 return{jy:y,jm:m,jd:d,birth:birth,years:years,months:months,days:days,ageYears:(today-birth)/(365.25*24*3600*1000)};
}
function ageText(b){var p=[];if(b.years>0)p.push(fa(b.years)+" سال");if(b.months>0)p.push(fa(b.months)+" ماه");
 if(b.years===0&&b.months===0)p.push(fa(b.days)+" روز");return p.join(" و ")}

/* WHO medians ages 2..18 (same data as live site) */
var WHO={
 boy:{h:[87.1,96.1,103.3,110.0,116.0,121.7,127.3,132.6,137.8,143.1,149.1,156.0,163.2,169.0,172.9,175.2,176.5],
      w:[12.5,14.3,16.3,18.4,20.5,22.9,25.4,28.1,31.2,34.8,39.0,44.0,49.4,54.6,59.3,62.7,65.0]},
 girl:{h:[85.7,95.1,102.7,109.4,115.1,120.8,126.6,132.5,138.6,144.9,151.2,156.4,159.8,161.7,162.5,162.9,163.2],
       w:[12.0,13.9,16.1,18.2,20.2,22.4,25.0,28.2,31.9,36.1,40.6,45.0,48.1,50.2,51.7,52.6,53.3]}
};
function median(age,arr){var a=Math.max(2,Math.min(18,age)),i=Math.floor(a)-2,f=a-Math.floor(a);
 if(i>=16)return arr[16];return arr[i]+(arr[i+1]-arr[i])*f}
/* approx WHO height SD by age 2..18 for percentile (تقریبی) */
var SD={boy:[3.4,3.8,4.2,4.6,5.0,5.4,5.9,6.4,7.0,7.6,8.2,8.4,8.0,7.4,7.0,6.8,6.7],
girl:[3.3,3.7,4.1,4.5,4.9,5.3,5.8,6.3,6.7,6.8,6.6,6.2,5.9,5.7,5.6,5.6,5.6]};
function normCdf(z){var t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2),
 p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));
 return z>0?1-p:p}
function genderOf(segId){var el=document.querySelector("#"+segId+" button.selected");return el?el.getAttribute("data-gender"):null}
function setGender(segId,g){document.querySelectorAll("#"+segId+" button").forEach(function(b){
 var on=b.getAttribute("data-gender")===g;b.classList.toggle("selected",on);b.setAttribute("aria-pressed",on?"true":"false")})}
["calcGenderSeg","formGenderSeg"].forEach(function(segId){
 document.querySelectorAll("#"+segId+" button").forEach(function(b){
  b.addEventListener("click",function(){setGender(segId,b.getAttribute("data-gender"));if(segId==="calcGenderSeg")syncCalcToForm()})})});
function numVal(id){var v=parseFloat(String($(id).value).replace(/[۰-۹]/g,function(d){return FA.indexOf(d)}).replace("٫","."));
 return isNaN(v)?null:v}
function normalizePhone(v){return String(v||"").replace(/[۰-۹]/g,function(d){return FA.indexOf(d)})
 .replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[\s-]/g,"")}

fillDateSelects($("calcDay"),$("calcMonth"),$("calcYear"));
fillDateSelects($("fDay"),$("fMonth"),$("fYear"));
function updateCalcAge(){var b=readBirth($("calcDay"),$("calcMonth"),$("calcYear")),el=$("calcAge");
 if(b&&!b.invalid){el.textContent="سن دقیق فرزندتان: "+ageText(b);el.classList.add("show")}else el.classList.remove("show")}
function updateFormAge(){var b=readBirth($("fDay"),$("fMonth"),$("fYear"));
 $("fAgeInput").value=(b&&!b.invalid)?ageText(b):""}
["calcDay","calcMonth","calcYear"].forEach(function(id){$(id).addEventListener("change",function(){updateCalcAge();syncCalcToForm()})});
["fDay","fMonth","fYear"].forEach(function(id){$(id).addEventListener("change",updateFormAge)});
function syncCalcToForm(){
 var g=genderOf("calcGenderSeg");if(g)setGender("formGenderSeg",g);
 if($("calcDay").value&&$("calcMonth").value&&$("calcYear").value){
  $("fDay").value=$("calcDay").value;$("fMonth").value=$("calcMonth").value;$("fYear").value=$("calcYear").value;updateFormAge()}
 if($("calcHeight").value)$("fHeight").value=$("calcHeight").value;
 if($("calcWeight").value)$("fWeight").value=$("calcWeight").value;
}
["calcHeight","calcWeight"].forEach(function(id){$(id).addEventListener("input",syncCalcToForm)});

/* calculator */
$("calcBtn").addEventListener("click",function(){
 var err=$("calcErr"),res=$("calcResult");err.classList.remove("show");
 var g=genderOf("calcGenderSeg"),b=readBirth($("calcDay"),$("calcMonth"),$("calcYear"));
 var h=numVal("calcHeight"),w=numVal("calcWeight");
 function fail(msg){err.textContent=msg;err.classList.add("show");res.className="result"}
 if(!g)return fail("جنسیت فرزندتان را انتخاب کنید.");
 if(!b)return fail("تاریخ تولد را کامل وارد کنید.");
 if(b.invalid)return fail("تاریخ تولد معتبر نیست؛ روز و ماه را بررسی کنید.");
 if(b.ageYears<1.8||b.ageYears>18.9)return fail("این محاسبه برای سن ۲ تا ۱۸ سال است.");
 if(!h||h<60||h>210)return fail("قد را به سانتی‌متر وارد کنید (مثلاً ۱۲۵).");
 if(!w||w<8||w>120)return fail("وزن را به کیلوگرم وارد کنید (مثلاً ۲۴).");
 trackEvent("calculator_result",{});
 var avgH=median(b.ageYears,WHO[g].h),avgW=median(b.ageYears,WHO[g].w);
 var diff=h-avgH,diffW=w-avgW,below=diff<-0.5;
 var diffTxt=(diff>=0?faNum(diff)+" سانتی‌متر بالاتر از میانگین":faNum(Math.abs(diff))+" سانتی‌متر پایین‌تر از میانگین");
 var sd=median(b.ageYears,SD[g]),pct=Math.max(1,Math.min(99,Math.round(normCdf(diff/sd)*100)));
 var taller=100-pct,shorter=pct;
 var html="";
 if(pct<=10){
  html+='<div class="r-title">قد، صبر نمی‌کنه!</div>';
  html+="<p>فرزندتان ("+ageText(b)+") از بیشتر هم‌سن‌هایش کوتاه‌تر است و این فاصله را نباید به امید «خودش درست می‌شود» رها کرد. پنجره رشد تا پایان بلوغ باز است و هرچه زودتر مسیر خواب، تغذیه و فعالیت اصلاح شود، فرصت جبران بیشتر است. همین امروز اقدام کنید.</p>";
 }else if(pct<=25){
  html+='<div class="r-title">قد، صبر نمی‌کنه!</div>';
  html+="<p>فرزندتان ("+ageText(b)+") از میانگین هم‌سن‌هایش کوتاه‌تر است. هنوز فرصت جبران هست، اما پنجره رشد همیشگی نیست؛ هرچه زودتر شرایطش دقیق بررسی و مسیر رشد اصلاح شود، بهتر است. همین حالا اقدام کنید، عقبش نندازید.</p>";
 }else if(pct<50){
  html+='<div class="r-title">کمی پایین‌تر از میانگین؛ وقت اقدام است</div>';
  html+="<p>قد فرزندتان ("+ageText(b)+") کمی پایین‌تر از میانگین هم‌سن‌هاست. الان بهترین وقت است که با خواب، تغذیه و ورزش درست این فاصله بیشتر نشود و مسیر رشدش تقویت شود.</p>";
 }else{
  html+='<div class="r-title">وضعیت رشد فرزندتان خوب است</div>';
  html+="<p>قد فرزندتان ("+ageText(b)+") در محدوده میانگین هم‌سن‌ها یا بالاتر است. با خواب، تغذیه و ورزش درست، همین مسیر خوب را حفظ کنید تا در سال‌های رشد از آن عقب نیفتد.</p>";
 }
 html+='<div class="pct-big">میانگین قد هم‌سن‌هاش حدود <b>'+faNum(avgH)+' سانتی‌متره</b>؛ فرزند شما <b>'+faNum(Math.abs(diff))+' سانتی‌متر '+(diff<0?'کوتاه‌تره':'بلندتره')+'</b><br><small>از هر ۱۰۰ کودک هم‌سن، '+fa(taller)+' نفر از فرزند شما بلندترند.</small></div>';
 html+='<div class="gauge" aria-label="جای تقریبی فرزند شما بین هم‌سن‌ها"><div class="gauge-track"><div class="gauge-dot" style="right:'+pct+'%"></div></div>'
  +'<div class="gauge-labels"><span>کوتاه‌تر از بیشتر هم‌سن‌ها</span><span>جای فرزند شما</span><span>بلندتر از بیشتر هم‌سن‌ها</span></div></div>';
 html+='<div class="r-nums">'
  +'<div class="r-num"><div class="v">'+faNum(h)+' سانتی‌متر</div><div class="k">قد فعلی فرزند شما</div></div>'
  +'<div class="r-num"><div class="v">'+faNum(avgH)+' سانتی‌متر</div><div class="k">میانگین قد هم‌سن‌ها</div></div>'
  +'<div class="r-num"><div class="v">'+faNum(w)+' کیلوگرم</div><div class="k">وزن فعلی فرزند شما</div></div>'
  +'<div class="r-num"><div class="v">'+faNum(avgW)+' کیلوگرم</div><div class="k">میانگین وزن هم‌سن‌ها</div></div></div>';
 html+='<div class="r-diff '+(below?"down":"up")+'">اختلاف قد: '+diffTxt+"</div>";
 html+="<p>اختلاف وزن: "+(diffW>=0?faNum(diffW)+" کیلوگرم بالاتر":faNum(Math.abs(diffW))+" کیلوگرم پایین‌تر")+" از میانگین</p>";
 var weightExplain=Math.abs(diffW)<1
   ? "وزنش نزدیک میانگین هم‌سن‌هاست؛ پس برای فهمیدن علت فاصله قد، فقط وزن کافی نیست و خواب، اشتها، کیفیت غذا، فعالیت و سرعت رشد ماه‌های گذشته هم باید بررسی شود."
   : (diffW<0
     ? "وزنش از میانگین هم‌سن‌ها پایین‌تر است؛ این می‌تواند کنار قد کوتاه‌تر مهم باشد، چون بدن برای رشد به انرژی و مواد مغذی کافی نیاز دارد. اما از روی یک عدد نمی‌شود علت را قطعی گفت؛ اشتها، هضم، خواب و کیفیت وعده‌ها باید کنار هم دیده شود."
     : "وزنش از میانگین هم‌سن‌ها بالاتر است؛ وزن بیشتر به‌تنهایی یعنی رشد قد بهتر نیست. کیفیت غذا، خواب، تحرک و زمان‌بندی بلوغ تعیین می‌کند این انرژی چطور به رشد قد کمک کند.");
 var heightExplain=pct<=25
   ? "یعنی فاصله‌اش با بیشتر هم‌سن‌ها محسوس است. این نتیجه تشخیص بیماری نیست، ولی یک علامت مهم است که نباید فقط منتظر بمانید تا خودش جبران شود؛ اول باید معلوم شود خواب، تغذیه، فعالیت، کمبودها یا نزدیک شدن بلوغ کدام بخش مسیر رشد را کند کرده است."
   : (pct<50
     ? "یعنی کمی پایین‌تر از میانگین است و هنوز می‌شود زود جلوی بیشتر شدن فاصله را گرفت. نکته مهم سرعت رشد در ماه‌های آینده است، نه فقط قد امروز؛ برای همین شرایطش باید دقیق‌تر بررسی شود."
     : "یعنی امروز در محدوده میانگین یا بالاتر است. هدف حالا حفظ همین مسیر تا پایان بلوغ است؛ خواب دیر، غذای ضعیف یا کم‌تحرکی می‌تواند در سال‌های بعدی این جایگاه را پایین بیاورد.");
 html+='<div class="calc-explain"><h3>این نتیجه یعنی چی؟</h3>'
  +'<p><b>قد:</b> '+heightExplain+'</p>'
  +'<p><b>وزن:</b> '+weightExplain+'</p>'
  +'<p>ماشین‌حساب فقط قد و وزن امروز را با هم‌سن‌ها مقایسه می‌کند؛ علت را مشخص نمی‌کند. در مشاوره، همین نتیجه کنار سن، خواب، اشتها، تغذیه، فعالیت و سابقه رشد بررسی می‌شود تا قدم بعدی برای بدن خود فرزندتان روشن شود.</p></div>';
 html+='<div class="calc-need"><h3>'+(below?'چرا نباید این نتیجه را رها کنید؟':'چرا همین مسیر خوب باید مراقبت شود؟')+'</h3>'
  +'<p>'+(below
      ? 'پنجره رشد تا پایان بلوغ باز است و قد، صبر نمی‌کنه. هر ماهی که بدون شناخت علت و برنامه درست بگذرد، از فرصت جبران کم می‌شود؛ مخصوصاً وقتی فاصله با هم‌سن‌ها همین حالا دیده می‌شود.'
      : 'رشد تا پایان بلوغ ادامه دارد و جایگاه امروز تضمین فردا نیست. با بررسی زودهنگام، خواب، تغذیه و فعالیت درست می‌ماند و فرزندتان از مسیر رشدش عقب نمی‌افتد.')
  +'</p><p><b>روش کلینیک چهار قدم دارد:</b></p><div class="calc-steps"><span>۱) خواب درست</span><span>۲) تغذیه شخصی</span><span>۳) ورزش خانگی رشد قد</span><span>۴) مکمل شخصی‌سازی‌شده</span></div>'
  +'<button class="calc-consult-push" id="calcConsultPush" type="button">همین نتیجه را برای مشاوره تخصصی بفرست</button>'
  +'<p style="text-align:center;font-weight:800">مشاوره رایگان افزایش قد؛ فقط اسم و شماره‌ت را در فرم زیر بذار.</p></div>';
 var lateWindow=b.ageYears>=12;
 html+='<div class="urgency"><b>'+(below?"پنجره رشد همیشگی نیست":"این مسیر خوب را حفظ کنید")+'</b><br>'
  +(below
    ? (lateWindow
        ? "فرزندتان به سال‌های پایانی رشد نزدیک‌تر است؛ برای بررسی دقیق شرایطش همین حالا شماره‌تان را بگذارید تا قبل از بسته شدن پنجره رشد راهنمایی‌تان کنیم."
        : "سال‌های طلایی رشد همین حالاست؛ برای بررسی دقیق شرایط فرزندتان همین حالا شماره‌تان را بگذارید تا مسیر درست را از امروز شروع کنید.")
    : "رشد تا پایان بلوغ ادامه دارد؛ اگر می‌خواهید مطمئن شوید خواب، تغذیه و فعالیت فرزندتان درست است، شماره‌تان را بگذارید تا راهنمایی‌تان کنیم.")
  +'</div>';
 html+='<div class="calc-lead"><h3>مشاوره رایگان افزایش قد</h3>'
  +'<p>فقط اسم و شماره‌ت رو بذار؛ خودمون تماس می‌گیریم و با همین نتیجه ماشین‌حساب راهنماییت می‌کنیم.</p>'
  +'<form id="calcLeadForm" novalidate>'
  +'<input id="calcLeadName" placeholder="اسمت" autocomplete="name" aria-label="نام">'
  +'<input id="calcLeadPhone" placeholder="شماره موبایل 09xxxxxxxxx" inputmode="tel" autocomplete="tel" aria-label="شماره تماس">'
  +'<input class="hp-field" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'
  +'<button type="submit" id="calcLeadSubmit">ثبت شماره برای مشاوره رایگان</button></form>'
  +'<p class="form-note">معمولاً ظرف چند ساعت کاری باهات تماس می‌گیریم 🌿 شماره‌ت فقط برای تماس مشاوره‌ست؛ پیامک تبلیغاتی نداره.</p>'
  +'<div class="cl-err" id="calcLeadErr"></div>'
  +'<div class="cl-ok" id="calcLeadOk">ثبت شد ✅ معمولاً ظرف چند ساعت کاری باهات تماس می‌گیریم؛ لطفاً جواب بده 🌿</div><div class="nextsteps" id="ns-calcLeadOk"></div></div>';
 html+='<button class="buybtn calc-buy" id="calcBuyBtn" type="button">من دوره را می‌خواهم تهیه کنم</button>';
 html+='<p style="text-align:center;margin:8px 0 0;font-size:14px;opacity:.85">دوره سلنیوم پلاس از ۹٬۲۰۰٬۰۰۰ تومان، حداقل ۲ ماه؛ روزی حدود ۱۵۳ هزار تومان</p>';
 html+='<a class="calc-full" href="#consult" id="calcToForm">یا فرم کامل مشاوره را پر کنید</a>';
 res.className="result show "+(below?"warn":"ok");res.innerHTML=html;
 $("calcConsultPush").addEventListener("click",function(){syncCalcToForm();trackEvent("cta_click",{cta:"calculator_consult_push"});
  document.querySelector(".calc-lead").scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
  setTimeout(function(){$("calcLeadName").focus()},reduced?0:450)});
 $("calcToForm").addEventListener("click",function(e){e.preventDefault();syncCalcToForm();
  document.getElementById("consult").scrollIntoView({behavior:reduced?"auto":"smooth"})});
 $("calcBuyBtn").addEventListener("click",function(){syncCalcToForm();
  trackEvent("buy_open",{placement:"calculator"});openBuyPanel(true)});
 $("calcLeadForm").addEventListener("submit",function(e){
  e.preventDefault();syncCalcToForm();
  var errEl=$("calcLeadErr");errEl.classList.remove("show");
  var name=$("calcLeadName").value.trim(),phone=normalizePhone($("calcLeadPhone").value);
  if(!name){errEl.textContent="اسمت را بنویس.";errEl.classList.add("show");$("calcLeadName").focus();return}
  if(!/^09\d{9}$/.test(phone)){errEl.textContent="شماره موبایل معتبر بنویس؛ ۱۱ رقمی با ۰۹.";errEl.classList.add("show");$("calcLeadPhone").focus();return}
  var btn=$("calcLeadSubmit");if(btn.disabled)return;
  submitLead(btn,errEl,"مشاوره سریع سایت",{name:name,phone:phone,gender:(g==="boy"?"پسر":"دختر"),birth:b.jy+"/"+b.jm+"/"+b.jd,birthObj:b,age:ageText(b),height:h,weight:w},function(){
  trackEvent("quick_consult_submit",{placement:"calculator"});
  $("calcLeadOk").classList.add("show");
  if(window.showNextSteps)showNextSteps("calcLeadOk","میانگین قد هم‌سن‌هاش حدود "+faNum(avgH)+" سانتی‌متره؛ فرزند شما "+faNum(Math.abs(diff))+" سانتی‌متر "+(diff<0?"کوتاه‌تره":"بلندتره")+" (از هر ۱۰۰ کودک هم‌سن، "+fa(taller)+" نفر بلندترند).");
  $("calcLeadOk").scrollIntoView({behavior:reduced?"auto":"smooth",block:"nearest"});
  });
 });
 res.scrollIntoView({behavior:reduced?"auto":"smooth",block:"nearest"});
});

/* FAQ chips open the matching accordion */
document.querySelectorAll("[data-open-faq]").forEach(function(a){
 a.addEventListener("click",function(){var d=$(a.getAttribute("data-open-faq"));if(d)d.open=true})});


/* ---------- consult + buy auto-log (ported from live site) ---------- */
function formData(){
 var g=genderOf("formGenderSeg");
 var b=readBirth($("fDay"),$("fMonth"),$("fYear"));
 return{
  name:$("fName").value.trim(),
  family:$("fFamily").value.trim(),
  phone:normalizePhone($("fPhone").value),
  gender:g?(g==="boy"?"پسر":"دختر"):"",
  birth:(b&&!b.invalid)?(b.jy+"/"+b.jm+"/"+b.jd):"",
  birthObj:b,
  age:(b&&!b.invalid)?ageText(b):"",
  height:numVal("fHeight"),
  weight:numVal("fWeight")
 };
}
var AUTO_LOG_URL="https://script.google.com/macros/s/AKfycbztRY8wXDpaCNlbVSIkm1m9hvfUGwWNg96F2iaH6C3lHAPI6CHOxE9VCEVIr_MYfxl-/exec";
function heightPercentileLine(d){
 try{
  var g=d.gender==="پسر"?"boy":(d.gender==="دختر"?"girl":null);
  var ageYears=d.birthObj&&!d.birthObj.invalid?d.birthObj.ageYears:null;
  if(!g||!ageYears||ageYears<1.8||ageYears>18.9||!d.height)return "";
  var avg=median(ageYears,WHO[g].h),sd=median(ageYears,SD[g]);
  var pct=Math.max(1,Math.min(99,Math.round(normCdf((d.height-avg)/sd)*100)));
  var d=d.height-avg;return "میانگین قد هم‌سن‌هاش حدود "+faNum(avg)+" سانتی‌متره؛ فرزند شما "+faNum(Math.abs(d))+" سانتی‌متر "+(d<0?"کوتاه‌تره":"بلندتره")+" (از هر ۱۰۰ کودک هم‌سن، "+fa(100-pct)+" نفر بلندترند)";
 }catch(e){return ""}
}
function logConsult(source,override){
 var d=override||formData();
 var pctLine=heightPercentileLine(d);
 var payload={name:d.name||"",family:d.family||"",phone:(d.phone?"'"+d.phone:""),gender:d.gender||"",birth:d.birth||"",age:d.age||"",height:(d.height?d.height+" سانتی‌متر"+(pctLine?"\n"+pctLine:""):""),weight:(d.weight?d.weight+" کیلوگرم":""),percentile:pctLine,source:source+(window.leadChannel?" | از: "+window.leadChannel:"")};
 function attempt(){return fetch(AUTO_LOG_URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify(payload)})}
 return attempt().catch(function(){return new Promise(function(r){setTimeout(r,1200)}).then(attempt)})
  .then(function(){try{localStorage.setItem('leadDone','1')}catch(e){}});
}
/* shared lead submit: loading state, honeypot, honest error with WhatsApp fallback */
window.submitLead=function(btn,errEl,source,override,onOk){
 var hp=btn&&btn.form?btn.form.querySelector('.hp-field'):null;
 if(hp&&hp.value){onOk();return}
 var orig=btn.innerHTML;btn.disabled=true;btn.textContent='در حال ثبت…';
 logConsult(source,override).then(function(){btn.textContent='ثبت شد ✓';onOk()})
 .catch(function(){btn.disabled=false;btn.innerHTML=orig;
  if(errEl){errEl.innerHTML='ثبت نشد؛ اینترنتت رو بررسی کن و دوباره بزن، یا در <a href="https://wa.me/989333118571" target="_blank" rel="noopener">واتساپ پیام بده</a>.';errEl.classList.add('show')}});
};
/* buy mini-form */
function openBuyPanel(scroll){
 var panel=$("buypanel");panel.classList.add("open");$("buy").setAttribute("aria-expanded","true");
 if(scroll)panel.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
}
$("buy").addEventListener("click",function(){
 trackEvent("buy_open",{});
 var panel=$("buypanel"),open=panel.classList.toggle("open");
 this.setAttribute("aria-expanded",open?"true":"false");
 if(open)panel.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
});
$("payPath").addEventListener("click",function(){
 trackEvent("buy_pay_path",{});
 var box=$("payBox");box.hidden=false;this.setAttribute("aria-expanded","true");
 $("buyform").classList.add("open");
 box.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
});
$("copyCard").addEventListener("click",function(){
 var btn=this,card="6219861847161501";
 function done(){btn.textContent="شماره کارت کپی شد ✓";setTimeout(function(){btn.textContent="کپی شماره کارت"},2500)}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(card).then(done).catch(function(){fallback()})}else fallback();
 function fallback(){var t=document.createElement("textarea");t.value=card;document.body.appendChild(t);t.select();try{document.execCommand("copy");done()}catch(e){btn.textContent=card}document.body.removeChild(t)}
});
$("buyform").addEventListener("submit",function(e){
 e.preventDefault();
 var err=$("buyErr");err.classList.remove("show");
 var name=$("buyName").value.trim(),phone=normalizePhone($("buyPhone").value);
 if(!name){err.textContent="نام را وارد کنید.";err.classList.add("show");$("buyName").focus();return}
 if(!/^09\d{9}$/.test(phone)){err.textContent="شماره تماس معتبر وارد کنید؛ موبایل ۱۱ رقمی با ۰۹ (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).";err.classList.add("show");$("buyPhone").focus();return}
 var btn=$("submitBuy");if(btn.disabled)return;
 submitLead(btn,err,"خرید دوره — توضیحات دوره را خواندم، می‌خواهم دوره را تهیه کنم",{name:name,phone:phone},function(){
  trackEvent("buy_submit",{});
  $("buySuccess").classList.add("show"); if(window.showNextSteps)showNextSteps("buySuccess");
  $("buySuccess").scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
 });
});


/* ISO drink buy */
$("isoBuy").addEventListener("click",function(){
 trackEvent("iso_buy_open",{});
 var panel=$("isoPanel"),open=panel.classList.toggle("open");
 this.setAttribute("aria-expanded",open?"true":"false");
 if(open)panel.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
});
$("isoPayPath").addEventListener("click",function(){
 trackEvent("iso_buy_pay_path",{});
 var box=$("isoPayBox");box.hidden=false;this.setAttribute("aria-expanded","true");
 box.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
});
$("isoCopyCard").addEventListener("click",function(){
 var btn=this,card="6219861847161501";
 function done(){btn.textContent="شماره کارت کپی شد ✓";setTimeout(function(){btn.textContent="کپی شماره کارت"},2500)}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(card).then(done).catch(function(){btn.textContent=card})}else{btn.textContent=card}
});
$("isoForm").addEventListener("submit",function(e){
 e.preventDefault();
 var err=$("isoErr");err.classList.remove("show");
 var name=$("isoName").value.trim(),phone=normalizePhone($("isoPhone").value);
 if(!name){err.textContent="نام را وارد کنید.";err.classList.add("show");$("isoName").focus();return}
 if(!/^09\d{9}$/.test(phone)){err.textContent="شماره تماس معتبر وارد کنید؛ موبایل ۱۱ رقمی با ۰۹.";err.classList.add("show");$("isoPhone").focus();return}
 var btn=$("submitIso");if(btn.disabled)return;
 submitLead(btn,err,"خرید نوشیدنی ISO — بسته ۱۲ تایی، ۳٬۹۸۰٬۰۰۰ تومان",{name:name,phone:phone},function(){
  trackEvent("iso_buy_submit",{});
  $("isoSuccess").classList.add("show"); if(window.showNextSteps)showNextSteps("isoSuccess");
  $("isoSuccess").scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
 });
});

/* quick consult form: name + phone only */
$("quickForm").addEventListener("submit",function(e){
 e.preventDefault();
 var err=$("quickErr");err.classList.remove("show");
 var name=$("quickName").value.trim(),phone=normalizePhone($("quickPhone").value);
 if(!name){err.textContent="اسمت را بنویس.";err.classList.add("show");$("quickName").focus();return}
 if(!/^09\d{9}$/.test(phone)){err.textContent="شماره موبایل معتبر بنویس؛ ۱۱ رقمی با ۰۹.";err.classList.add("show");$("quickPhone").focus();return}
 var btn=$("submitQuick");if(btn.disabled)return;
 submitLead(btn,err,"مشاوره سریع سایت",{name:name,phone:phone},function(){
  trackEvent("quick_consult_submit",{placement:"strip"});
  $("quickSuccess").classList.add("show"); if(window.showNextSteps)showNextSteps("quickSuccess");
 });
});

/* consult form */
$("consultForm").addEventListener("submit",function(e){
 e.preventDefault();
 var err=$("consultErr");err.classList.remove("show");
 function fail(msg,focusEl){err.textContent=msg;err.classList.add("show");if(focusEl)focusEl.focus()}
 var b=readBirth($("fDay"),$("fMonth"),$("fYear"));
 if(!$("fName").value.trim())return fail("نام را وارد کنید.",$("fName"));
 if(!$("fFamily").value.trim())return fail("نام خانوادگی را وارد کنید.",$("fFamily"));
 if(!/^09\d{9}$/.test(normalizePhone($("fPhone").value)))return fail("شماره تماس معتبر وارد کنید؛ موبایل ۱۱ رقمی با ۰۹ (مثلاً ۰۹۱۲۳۴۵۶۷۸۹).",$("fPhone"));
 if(!genderOf("formGenderSeg"))return fail("جنسیت فرزندتان را انتخاب کنید.",document.querySelector("#formGenderSeg button"));
 if(!b)return fail("تاریخ تولد را کامل وارد کنید.",$("fDay"));
 if(b.invalid)return fail("تاریخ تولد معتبر نیست؛ روز و ماه را بررسی کنید.",$("fDay"));
 var h=numVal("fHeight"),w=numVal("fWeight");
 if(!h||h<60||h>210)return fail("قد را به سانتی‌متر وارد کنید (مثلاً ۱۲۵).",$("fHeight"));
 if(!w||w<8||w>120)return fail("وزن را به کیلوگرم وارد کنید (مثلاً ۲۴).",$("fWeight"));
 updateFormAge();
 var btn=$("submitConsult");if(btn.disabled)return;
 submitLead(btn,err,"سایت",null,function(){
  trackEvent("consult_submit",{});
  $("sendSuccess").classList.add("show"); if(window.showNextSteps)showNextSteps("sendSuccess",heightPercentileLine(formData()));
  $("sendSuccess").scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
 });
});

;

/* funnel tracking: CTA + outbound clicks */
document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a') : null;
  if (!a) return;
  var href = a.getAttribute('href') || '';
  if (href === '#consult') trackEvent('cta_click', { cta: 'consult' });
  else if (href === '#course') trackEvent('cta_click', { cta: 'course' });
  else if (href === '#calculator') trackEvent('cta_click', { cta: 'calculator' });
  else if (href === '#iso-drink') trackEvent('cta_click', { cta: 'iso-drink' });
  else if (href === '#faq') trackEvent('cta_click', { cta: 'faq' });
  else if (href.indexOf('tel:') === 0) trackEvent('call_click', {});
  else if (/^https?:\/\//.test(href) && href.indexOf(location.host) === -1) {
    var dest = href.indexOf('instagram') > -1 ? 'instagram' : href.indexOf('ble.ir') > -1 ? 'bale' : href.indexOf('t.me') > -1 ? 'telegram' : href.indexOf('rubika') > -1 ? 'rubika' : href.indexOf('eitaa') > -1 ? 'eitaa' : href.indexOf('wa.me') > -1 ? 'whatsapp' : 'other';
    trackEvent('outbound_click', { destination: dest });
  }
});
/* post-submit next steps: guide mother to calculator/FAQ/supplements before the call */
window.showNextSteps=function(sid,detail){
  var box=document.getElementById('ns-'+sid); if(!box||box.classList.contains('show'))return;
  box.innerHTML='<h4>مامان عزیز، شماره‌ت ثبت شد 🌿</h4>'
    +'<div class="ns-need"><b>قد، صبر نمی‌کنه.</b><br>پنجره رشد فرزندت تا پایان بلوغ بازه و هر ماهی که بدون برنامه درست بگذره، از همین فرصت کم می‌شه. برای همین تا وقتی تماس می‌گیریم، اول با روش ما آشنا شو تا موقع مشاوره با خیال راحت تصمیم بگیری.'
    +(detail?'<span class="ns-detail">'+detail+'</span>':'')
    +'</div>'
    +'<p>از اینجا شروع کن؛ توضیحات کامل کلینیک، دوره و مکمل‌ها جدا جدا آماده است:</p>'
    +'<a class="ns-primary" href="#explain" data-cta="post-explain"><span class="ns-ic">👈</span><span>اول توضیحات رو ببین و با ما آشنا شو<small>چرا دوره ما؟ مکمل‌ها چیه؟ دوره سلنیوم پلاس چطور کار می‌کنه؟</small></span></a>'
    +'<a href="#course" data-cta="post-course"><span class="ns-ic">🎓</span><span>توضیحات دوره سلنیوم پلاس<small>خواب، تغذیه شخصی، ورزش خانه و مکمل در یک دوره</small></span></a>'
    +'<a href="#iso-drink" data-cta="post-iso"><span class="ns-ic">🥤</span><span>شربت افزایش قد Dynamin ISO<small>بدون شکر، بدون کافئین، بدون داروی شیمیایی</small></span></a>'
    +(sid==='calcLeadOk'?'':'<a href="#calculator" data-cta="post-calculator"><span class="ns-ic">📏</span><span>قد فرزندت رو با هم‌سن‌هاش مقایسه کن<small>ببین میانگین قد هم‌سن‌هاش چقدره و فرزندت کجای این مقایسه است</small></span></a>')
    +'<a href="#faq" data-cta="post-faq"><span class="ns-ic">❓</span><span>سوالات متداول مادرها<small>عوارض، نتیجه، سن مناسب و هزینه</small></span></a>';
  box.classList.add('show');
  box.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){trackEvent('post_submit_click',{target:a.getAttribute('data-cta')});var pop=document.getElementById('qcPop');if(pop)pop.classList.remove('show')})});
  var pop=document.getElementById('qcPop');
  if(sid==='popSuccess'&&pop){pop.style.maxHeight='86vh';pop.style.overflowY='auto'}
};
/* quick consult popup: once per session, after 45s or 55% scroll */
(function(){
  var pop=document.getElementById('qcPop'); if(!pop) return;
  var shown=false;
  function done(){ try{return sessionStorage.getItem('qcDone')==='1'}catch(e){return false} }
  function mark(){ try{sessionStorage.setItem('qcDone','1')}catch(e){} }
  function show(){
    if(shown||done())return; try{if(localStorage.getItem('leadDone')==='1')return}catch(e){} var ae=document.activeElement; if(ae&&(ae.tagName==='INPUT'||ae.tagName==='SELECT'||ae.tagName==='TEXTAREA'))return; shown=true; mark();
    pop.classList.add('show'); trackEvent('popup_show',{});
  }
  document.getElementById('qcClose').addEventListener('click',function(){
    pop.classList.remove('show'); trackEvent('popup_close',{});
  });
  setTimeout(show,75000);
  window.addEventListener('scroll',function(){
    var d=document.documentElement;
    if(d.scrollHeight>0 && (window.scrollY+window.innerHeight)/d.scrollHeight>0.70) show();
  },{passive:true});
  document.getElementById('popForm').addEventListener('submit',function(e){
    e.preventDefault();
    var err=document.getElementById('popErr'); err.classList.remove('show');
    var name=document.getElementById('popName').value.trim();
    var phone=String(document.getElementById('popPhone').value||'').replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/[\s-]/g,'');
    if(!name){err.textContent='اسمت را بنویس.';err.classList.add('show');return}
    if(!/^09\d{9}$/.test(phone)){err.textContent='شماره موبایل معتبر بنویس؛ ۱۱ رقمی با ۰۹.';err.classList.add('show');return}
    var btn=document.getElementById('submitPop'); if(btn.disabled)return;
    submitLead(btn,err,'مشاوره سریع سایت',{name:name,phone:phone},function(){
    trackEvent('quick_consult_submit',{placement:'popup'});
    document.getElementById('popSuccess').classList.add('show'); if(window.showNextSteps)showNextSteps('popSuccess');
    });
    /* stay open so mother can read next steps; close button dismisses */
  });
})();

;

/* MotionSites scroll-story: reveals + pinned ruler + hero parallax (transform/opacity only) */
(function(){
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* --- section reveals with stagger --- */
  var sel='section > .wrap > h2, section > .wrap > .sub, section > .wrap > .eyebrow, .why-card, .chem-card, .expbtn, .get, .step, .tstat, .tcard, .art, .box, .trust, .quickconsult, .explain, .course, .faqwrap, .support-card, .card';
  var els=document.querySelectorAll(sel);
  if(reduced||!('IntersectionObserver' in window)){
    els.forEach(function(e){e.classList.add('in')});
  }else{
    els.forEach(function(e){e.classList.add('rv')});
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          var sibs=en.target.parentElement?Array.prototype.indexOf.call(en.target.parentElement.children,en.target):0;
          en.target.style.transitionDelay=Math.min(sibs,4)*0.08+'s';
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    },{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(e){io.observe(e)});
    /* failsafe: never leave content hidden */
    setTimeout(function(){els.forEach(function(e){e.classList.add('in')})},6000);
  }
  if(reduced)return;
  /* --- pinned height ruler: grows with scroll, chapter label per section --- */
  var ruler=document.getElementById('ruler'),fill=document.getElementById('rulerFill'),
      sprout=document.getElementById('rulerSprout'),chap=document.getElementById('rulerChap');
  for(var i=1;i<10;i++){var t=document.createElement('div');t.className='tick'+(i%3===0?' major':'');t.style.bottom=(i*10)+'%';ruler.appendChild(t)}
  var chapters=[
    ['top','قد، صبر نمی‌کنه'],['explain','توضیحات'],['why-course','چرا دوره ما؟'],
    ['no-chemical','بدون داروی شیمیایی'],['course','دوره سلنیوم پلاس'],['faq','سؤالات مادرها'],
    ['calculator','ماشین‌حساب قد'],['supplements','مکمل‌ها'],['results','رضایت مادرها'],
    ['consult','مشاوره رایگان افزایش قد'],['articles','مقاله‌ها']
  ].map(function(c){return{el:document.getElementById(c[0]),label:c[1]}}).filter(function(c){return c.el});
  var heroImg=document.querySelector('.hero .arch img'),
      fc1=document.querySelector('.fc1'),fc2=document.querySelector('.fc2'),
      ticking=false,lastChap='';
  function frame(){
    ticking=false;
    var d=document.documentElement,max=d.scrollHeight-window.innerHeight,
        p=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
    ruler.classList.toggle('on',window.scrollY>window.innerHeight*0.55);
    fill.style.height=(p*100)+'%';
    sprout.style.bottom=(p*100)+'%';
    chap.style.bottom=(p*100)+'%';
    var mid=window.scrollY+window.innerHeight*0.45,cur='';
    for(var j=0;j<chapters.length;j++){if(chapters[j].el.offsetTop<=mid)cur=chapters[j].label}
    if(cur&&cur!==lastChap){lastChap=cur;chap.textContent=cur;chap.classList.add('show');
      clearTimeout(chap._t);chap._t=setTimeout(function(){chap.classList.remove('show')},2200)}
    /* hero parallax while hero on screen */
    if(window.scrollY<window.innerHeight*1.2){
      var y=window.scrollY;
      if(heroImg)heroImg.style.transform='scale(1.12) translateY('+(y*0.06)+'px)';
      if(fc1)fc1.style.transform='translateY('+(-y*0.05)+'px)';
      if(fc2)fc2.style.transform='translateY('+(y*0.04)+'px)';
    }
  }
  window.addEventListener('scroll',function(){
    if(!ticking){ticking=true;requestAnimationFrame(frame)}
  },{passive:true});
  frame();
})();
/* floating support button */
(function(){
  var fab=document.getElementById('supFab'),panel=document.getElementById('supPanel');
  if(!fab||!panel)return;
  function set(open){panel.classList.toggle('show',open);fab.setAttribute('aria-expanded',open?'true':'false')}
  fab.addEventListener('click',function(e){e.stopPropagation();set(!panel.classList.contains('show'))});
  panel.addEventListener('click',function(e){e.stopPropagation()});
  document.addEventListener('click',function(){set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  panel.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
    if(typeof trackEvent==='function')trackEvent('support_fab_click',{target:a.href});
    set(false);
  })});
})();
