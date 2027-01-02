// ReservoirAI website interactions
(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  var navbar = document.getElementById('navbar');
  function onScroll(){ if(navbar) navbar.classList.toggle('scrolled', window.scrollY>24); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  var toggle=document.getElementById('menuToggle'), menu=document.getElementById('mobileMenu');
  function setMenu(open){
    if(!toggle||!menu) return;
    menu.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded', open?'true':'false');
    toggle.setAttribute('aria-label', open?'Close menu':'Open menu');
    if(open){ var f=menu.querySelector('a'); if(f) f.focus(); }
  }
  if(toggle&&menu){
    toggle.addEventListener('click',function(){ setMenu(!menu.classList.contains('open')); });
    menu.querySelectorAll('a').forEach(function(l){ l.addEventListener('click',function(){ setMenu(false); }); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&menu.classList.contains('open')){ setMenu(false); toggle.focus(); } });
    document.addEventListener('click',function(e){ if(menu.classList.contains('open')&&!menu.contains(e.target)&&!toggle.contains(e.target)) setMenu(false); });
  }
  var form=document.getElementById('pilotForm'), status=document.getElementById('formStatus'), btn=document.getElementById('pilotSubmit');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var name=document.getElementById('f-name').value.trim();
      var company=document.getElementById('f-company').value.trim();
      var email=document.getElementById('f-email').value.trim();
      var message=document.getElementById('f-message').value.trim();
      function show(t,ok){ if(status){ status.textContent=t; status.className='form-status '+(ok?'ok':'err'); } }
      if(!name||!message||email.indexOf('@')<0){ show('Please fill name, a valid email, and message.',false); return; }
      btn.disabled=true; btn.textContent='Sending…';
      fetch('https://formsubmit.co/ajax/ebrahimalhajri441@gmail.com',{
        method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify({name:name,company:company,email:email,message:message,_subject:'ReservoirAI pilot request from '+name})
      }).then(function(r){ if(!r.ok) throw new Error('failed'); return r.json(); })
      .then(function(){ show('Thank you — your pilot request was sent. We reply within a few business days.',true); form.reset(); })
      .catch(function(){ show('Sending failed. Please email ebrahimalhajri441@gmail.com directly.',false); })
      .finally(function(){ btn.disabled=false; btn.textContent='Send pilot request'; });
    });
  }
})();
