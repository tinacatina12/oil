window.Toast = {
  show(msg, type='info', timeout=3200){
    const c=document.getElementById('toast-container');
    if(!c) return;
    const icons={success:'check-circle',error:'circle-exclamation',info:'circle-info',warn:'triangle-exclamation'};
    const t=DOM.el('div',{class:`toast ${type} animate__animated animate__fadeInRight`},[
      DOM.el('i',{class:`fa-solid fa-${icons[type]||'circle-info'}`}),
      DOM.el('div',{class:'flex-grow-1',html:msg})
    ]);
    c.appendChild(t);
    setTimeout(()=>{t.classList.add('animate__fadeOutRight');setTimeout(()=>t.remove(),300)},timeout);
  },
  success(m){this.show(m,'success')},
  error(m){this.show(m,'error')},
  info(m){this.show(m,'info')},
  warn(m){this.show(m,'warn')},
};
