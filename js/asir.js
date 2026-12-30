/* Asir only: the month picker on the home page and the painted wall on people.html */
(function(){
'use strict';
var d=document;
var w=d.getElementById('when');
if(w){var M=JSON.parse(w.dataset.months),bs=[].slice.call(w.querySelectorAll('[data-m]')),u=d.getElementById('mo-u'),t=d.getElementById('mo-t');
 var set=function(n){var m=M[n];u.textContent=m[0];t.textContent=m[1];u.parentNode.classList.toggle('ok',m[2]!=='tihama');t.parentNode.classList.toggle('ok',m[2]!=='sarat');bs.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===n))})};
 bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});
 set(new Date(Date.now()+108e5).getUTCMonth())}
var q=d.getElementById('qm');
if(q){var Q=JSON.parse(q.dataset.qatt),L=Q.s.slice(),ks=Object.keys(Q.m),MAX=8;
 var draw=function(){var y=0,o='';L.forEach(function(r){var p=Q.p[r[1]],c={A:p[0],B:p[1],C:p[2],K:'#10191b',W:'#fbfaf4'},s=Q.m[r[0]].replace(/"([ABCKW])"/g,function(_,k){return'"'+c[k]+'"'}),g='';
   for(var i=0;i<10;i++)g+='<g transform="translate('+i*60+' 0)">'+s+'</g>';
   o+='<svg x="0" y="'+y+'" width="600" height="60" viewBox="0 0 600 60">'+g+'</svg><path d="M0 '+(y+60)+'h600v6H0z" fill="#10191b"/>';y+=66});
  var v=d.getElementById('qw');v.setAttribute('viewBox','0 0 600 '+Math.max(y,66));v.innerHTML=o};
 q.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.q){if(L.length>=MAX)L.shift();L.push([b.dataset.q,L.length?(L[L.length-1][1]+1)%Q.p.length:0])}
  else if(b.id==='q-mix'){L=[];var last='';for(var i=0;i<6;i++){var k;do{k=ks[Math.floor(Math.random()*ks.length)]}while(k===last);last=k;L.push([k,Math.floor(Math.random()*Q.p.length)])}}
  else if(b.id==='q-col')L=L.map(function(r){return[r[0],(r[1]+1)%Q.p.length]});
  else if(b.id==='q-del'){if(L.length>1)L.pop()}else return;draw()})}
})();
