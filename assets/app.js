(function(){
  var saved=localStorage.getItem('igtools-theme');
  if(saved)document.documentElement.setAttribute('data-theme',saved);
  else if(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.setAttribute('data-theme','dark');
  document.addEventListener('DOMContentLoaded',function(){
    var t=document.getElementById('themeBtn');
    function icon(){t.textContent=document.documentElement.getAttribute('data-theme')==='dark'?'☀':'☾';}
    if(t){icon();t.addEventListener('click',function(){
      var next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
      document.documentElement.setAttribute('data-theme',next);localStorage.setItem('igtools-theme',next);icon();
    });}
    var b=document.getElementById('burger'),n=document.getElementById('mainNav');
    if(b&&n)b.addEventListener('click',function(){n.classList.toggle('open');});
    var s=document.getElementById('toolSearch');
    if(s)s.addEventListener('input',function(){
      var q=s.value.toLowerCase();
      document.querySelectorAll('.tool-card').forEach(function(c){
        c.style.display=c.textContent.toLowerCase().indexOf(q)>-1?'':'none';
      });
    });
    var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
  });
  window.toast=function(msg){
    var el=document.querySelector('.toast');
    if(!el){el=document.createElement('div');el.className='toast';document.body.appendChild(el);}
    el.textContent=msg;el.classList.add('show');
    setTimeout(function(){el.classList.remove('show');},2200);
  };
  window.copyText=function(txt){
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(function(){toast('Copied to clipboard');},function(){fallback();});
    }else fallback();
    function fallback(){
      var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);
      ta.select();try{document.execCommand('copy');toast('Copied to clipboard');}catch(e){toast('Copy failed — select and copy manually');}
      ta.remove();
    }
  };
})();
