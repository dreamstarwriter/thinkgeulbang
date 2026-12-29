/* QA preview only; no network requests. */
(function(){
document.cookie="_ga_QA=local-mock; Path=/; SameSite=Lax";
function render(){
const el=document.getElementById("ga-qa-status");
const views=(window.dataLayer||[]).map(x=>Array.from(x)).filter(x=>x[0]==="event"&&x[1]==="page_view");
if(el)el.textContent="GA4 모의 검수 · 태그 로드 · 페이지뷰 "+views.length+" · "+(window["ga-disable-G-TESTLOCAL"]?"전송 차단":"가상 전송 허용")+" · 실제 Google 전송 없음";
}render();setInterval(render,100);
})();