const menuBtn=document.querySelector('.menu-btn'),nav=document.querySelector('.nav');
menuBtn?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open)});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const services={
 placement:{title:'Verified Worker Placement',text:'ShaqoTrust provides end-to-end sourcing, worker matching, identity and reference verification, employment documentation, placement follow-up and replacement support in accordance with agreed service terms.'},
 managed:{title:'Managed Workforce Programs',text:'For ongoing workforce needs, ShaqoTrust can coordinate worker records, agreed salary schedules, payroll coordination, payment documentation, attendance and deployment records, communication, follow-up, replacement coordination and basic issue escalation.'},
 training:{title:'Worker Registration & Training',text:'Workers can register into the ShaqoTrust verified worker pool and receive role-appropriate orientation and basic skills development for approved entry-level roles.'},
 support:{title:'Replacement & Ongoing Support',text:'ShaqoTrust coordinates structured replacement and post-placement support where the agreed replacement period and service conditions apply, with ongoing communication for managed employment clients.'},
 vendor:{title:'NGO & Institutional Vendor Services',text:'A vendor-ready workforce service package helps NGOs, INGOs, companies and institutions engage ShaqoTrust as a structured workforce service provider.'}
};
const modal=document.getElementById('modal');
document.querySelectorAll('[data-modal]').forEach(btn=>btn.addEventListener('click',()=>{
 const s=services[btn.dataset.modal]; document.getElementById('modalTitle').textContent=s.title; document.getElementById('modalText').textContent=s.text; modal.classList.add('open'); modal.setAttribute('aria-hidden','false');
}));
document.querySelector('.modal-close')?.addEventListener('click',()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true')});
modal?.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open')});

document.getElementById('year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const form=document.getElementById('contactForm'),note=document.getElementById('formNote');
form?.addEventListener('submit',async e=>{
 if(form.action.includes('YOUR_FORM_ID')){e.preventDefault();note.textContent='Form setup needed: replace YOUR_FORM_ID in index.html with your Formspree form ID before going live.';note.style.color='#a05a00';return;}
 e.preventDefault(); note.textContent='Sending…';
 try{const res=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(res.ok){form.reset();note.textContent='Thanks — your enquiry has been sent.';}else{note.textContent='There was a problem sending the form. Please email shaqotrust@gmail.com.'}}catch(err){note.textContent='Please email shaqotrust@gmail.com if the form does not send.'}
});
