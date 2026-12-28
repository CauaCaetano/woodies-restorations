(function(){
var K=document.body.dataset.site,S={};try{S=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
document.querySelectorAll('[data-k]').forEach(function(e){var v=S[e.dataset.k];if(v!=null&&v!=='')e.textContent=v});
var d=document.createElement('dialog');d.className='z';d.innerHTML='<button aria-label="Close photo">\u00d7</button><img alt="">';document.body.append(d);
document.addEventListener('click',function(e){var b=e.target.closest('.g');if(b){var i=b.querySelector('img');d.lastChild.src=b.dataset.z||i.src;d.lastChild.alt=i.alt;d.showModal()}else if(d.open&&(e.target===d||e.target===d.firstChild))d.close()});
document.querySelectorAll('form[data-to]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var t=[];f.querySelectorAll('[name]').forEach(function(i){if(i.value)t.push(i.dataset.l+': '+i.value)});
var b=encodeURIComponent(t.join('\n')),sms=(e.submitter||{}).value==='sms';location.href=sms?'sms:'+f.dataset.sms+'?&body='+b:'mailto:'+f.dataset.to+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+b})});
var ed=document.getElementById('ed');if(ed){var F=JSON.parse(document.getElementById('campos').textContent);ed.innerHTML=F.map(function(c){return '<label>'+c[1]+'<input data-e="'+c[0]+'"></label>'}).join('');
F.forEach(function(c){var i=ed.querySelector('[data-e="'+c[0]+'"]');i.value=S[c[0]]!=null?S[c[0]]:c[2]});var ok=document.getElementById('ok');
document.getElementById('sv').onclick=function(){var o={};ed.querySelectorAll('[data-e]').forEach(function(i){o[i.dataset.e]=i.value.trim()});localStorage.setItem(K,JSON.stringify(o));ok.textContent='Saved. Open any page of the site and you will see it.'};
document.getElementById('rs').onclick=function(){localStorage.removeItem(K);F.forEach(function(c){ed.querySelector('[data-e="'+c[0]+'"]').value=c[2]});ok.textContent='Back to how it was.'}}
})();