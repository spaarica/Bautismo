(()=>{'use strict';
  const photos=[...document.querySelectorAll('.photo')], dialog=document.getElementById('viewer');
  const displayed=document.getElementById('fullPhoto'), counter=document.getElementById('counter'), file=document.getElementById('filename'), download=document.getElementById('download'), prev=document.getElementById('prev'), next=document.getElementById('next'), close=document.getElementById('close');
  let index=0, origin=null, touchX=null, touchY=null;
  function show(i){
    index=(i+photos.length)%photos.length;
    const card=photos[index], src=card.dataset.full, name=card.dataset.name;
    displayed.src=src; displayed.alt='Fotografía '+(index+1)+' de '+photos.length;
    counter.textContent=(index+1)+' / '+photos.length;file.textContent=name;
    download.href=src;download.download=name;
  }
  function open(i){origin=photos[i];show(i);dialog.showModal();document.body.style.overflow='hidden';close.focus()}
  photos.forEach((p,i)=>p.addEventListener('click',()=>open(i)));
  prev.addEventListener('click',()=>show(index-1));next.addEventListener('click',()=>show(index+1));close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{document.body.style.overflow='';displayed.removeAttribute('src');origin?.focus({preventScroll:true})});
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();show(index+1)}else if(e.key==='ArrowLeft'){e.preventDefault();show(index-1)}});
  displayed.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].screenX;touchY=e.changedTouches[0].screenY},{passive:true});
  displayed.addEventListener('touchend',e=>{if(touchX===null)return;const dx=e.changedTouches[0].screenX-touchX,dy=e.changedTouches[0].screenY-touchY; if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)show(index+(dx<0?1:-1));touchX=null;touchY=null},{passive:true});
})();
