window.DOM = {
  el(tag, attrs={}, children=[]){
    const e=document.createElement(tag);
    for(const k in attrs){
      if(k==='class') e.className=attrs[k];
      else if(k==='html') e.innerHTML=attrs[k];
      else if(k.startsWith('on')) e.addEventListener(k.slice(2).toLowerCase(),attrs[k]);
      else if(attrs[k]!==null&&attrs[k]!==undefined) e.setAttribute(k,attrs[k]);
    }
    (Array.isArray(children)?children:[children]).forEach(c=>{
      if(c==null) return;
      e.appendChild(typeof c==='string'?document.createTextNode(c):c);
    });
    return e;
  },
  qs(s,r=document){return r.querySelector(s)},
  qsa(s,r=document){return [...r.querySelectorAll(s)]},
  empty(el){while(el.firstChild)el.removeChild(el.firstChild)},
  uid(p='id'){return p+'_'+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4)}
};
