const AR=n=>Number(n).toLocaleString('en-US',{maximumFractionDigits:2,minimumFractionDigits:2});
const $=id=>document.getElementById(id);
const num=id=>{const v=parseFloat(($(id).value||'').replace(/,/g,''));return isNaN(v)?0:v};
function nav(cur){
 const l=[['index.html','الرئيسية'],['freelancer.html','صافي الفريلانس'],['salary.html','صافي المرتب'],['loan.html','تكلفة القرض'],['invoice.html','مولّد الفواتير']];
 document.getElementById('nav').innerHTML='<div class="in"><a class="brand" href="index.html">حاسبة</a>'+l.slice(1).map(x=>`<a href="${x[0]}" ${x[0]==cur?'class="cur"':''}>${x[1]}</a>`).join('')+'</div>';
}
