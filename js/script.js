// Basit client-side RSVP: form doğrulama ve localStorage kaydı
document.addEventListener('DOMContentLoaded',()=>{
  const form=document.getElementById('rsvp-form');
  const msg=document.getElementById('rsvp-msg');
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const name=form.name.value.trim();
    const email=form.email.value.trim();
    const attending=form.attending.value;
    if(!name||!email){msg.textContent='Lütfen isim ve e-posta girin.';msg.style.color='crimson';return}
    const entry={name,email,attending,ts:Date.now()};
    const list=JSON.parse(localStorage.getItem('rsvp-list')||'[]');
    list.push(entry);localStorage.setItem('rsvp-list',JSON.stringify(list));
    msg.textContent='Teşekkürler! RSVP kaydınız alındı.';msg.style.color='green';form.reset();
    setTimeout(()=>msg.textContent='',3500);
  });
});
