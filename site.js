const menu=document.querySelector('header button')
menu.onclick=()=>menu.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'))
const form=document.querySelector('form')
if(form)form.onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(form)
 const subject='Demande Ingetys – '+data.get('sujet')
 const body=data.get('message')+'\r\n\r\n'+data.get('nom')+'\r\n'+data.get('email')
 document.querySelector('#result').textContent='Si votre messagerie ne s’ouvre pas, copiez votre message et envoyez-le à contact@ingetys.fr.'
 window.location.href='mailto:contact@ingetys.fr?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
}
for(const item of document.querySelectorAll('[data-region]')){
 const path=document.querySelector('[data-code="'+item.dataset.region+'"]')
 if(!path)continue
 path.dataset.active=''
 path.onclick=()=>item.open=!item.open
 item.ontoggle=()=>path.classList.toggle('active',item.open)
}
const capture=document.querySelector('#interface .capture a')
if(capture)capture.onclick=e=>{
 e.preventDefault()
 const d=document.createElement('dialog')
 d.innerHTML='<button>Fermer</button>'
 d.append(capture.firstElementChild.cloneNode())
 document.body.append(d)
 d.querySelector('button').onclick=()=>d.close()
 d.onclose=()=>d.remove()
 d.showModal()
}
