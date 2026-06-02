window.Modal = {
  open({title='', body='', actions=[]}){
    const root=document.getElementById('modal-root');
    document.getElementById('modal-title').textContent=title;
    const bodyEl=document.getElementById('modal-body');
    bodyEl.innerHTML='';
    if(typeof body==='string') bodyEl.innerHTML=body; else bodyEl.appendChild(body);
    const foot=document.getElementById('modal-foot');
    foot.innerHTML='';
    actions.forEach(a=>{
      const b=DOM.el('button',{class:`btn ${a.variant||''}`,onclick:()=>a.onClick&&a.onClick()},a.label);
      foot.appendChild(b);
    });
    root.classList.add('show');
    root.setAttribute('aria-hidden','false');
  },
  close(){
    const root=document.getElementById('modal-root');
    root.classList.remove('show');
    root.setAttribute('aria-hidden','true');
  }
};
document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('modal-close').addEventListener('click',()=>Modal.close());
  document.getElementById('modal-root').addEventListener('click',(e)=>{ if(e.target.id==='modal-root') Modal.close(); });
});
