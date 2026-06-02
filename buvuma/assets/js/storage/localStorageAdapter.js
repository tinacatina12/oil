// LocalStorage adapter — single source of low-level persistence.
// Designed so it can be swapped for an HTTP/MySQL adapter later without
// changing repositories or services.
window.LocalStorageAdapter = class {
  constructor(namespace='buvuma_pos'){
    this.ns = namespace;
    this.versionKey = `${namespace}:__version__`;
    this.version = '1.0.0';
    try{ localStorage.setItem(this.versionKey, this.version); }catch(e){}
  }
  _key(col){ return `${this.ns}:${col}`; }
  read(col){
    try{
      const raw = localStorage.getItem(this._key(col));
      if(!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)?parsed:[];
    }catch(e){
      console.error('Storage read error',col,e);
      return [];
    }
  }
  write(col, data){
    try{
      localStorage.setItem(this._key(col), JSON.stringify(data));
      return true;
    }catch(e){
      console.error('Storage write error',col,e);
      Toast.error('Storage error: '+(e.message||'unknown'));
      return false;
    }
  }
  readObject(col){
    try{
      const raw = localStorage.getItem(this._key(col));
      return raw?JSON.parse(raw):null;
    }catch(e){return null}
  }
  writeObject(col,obj){
    try{ localStorage.setItem(this._key(col),JSON.stringify(obj)); return true; }
    catch(e){ console.error(e); return false; }
  }
  clear(col){ localStorage.removeItem(this._key(col)); }
  clearAll(){
    Object.keys(localStorage).filter(k=>k.startsWith(this.ns+':')).forEach(k=>localStorage.removeItem(k));
  }
  exportAll(){
    const out={};
    Object.keys(localStorage).filter(k=>k.startsWith(this.ns+':')).forEach(k=>{
      out[k.slice(this.ns.length+1)] = JSON.parse(localStorage.getItem(k));
    });
    return out;
  }
  importAll(obj){
    if(!obj||typeof obj!=='object') throw new Error('Invalid backup payload');
    Object.entries(obj).forEach(([k,v])=>{
      localStorage.setItem(this._key(k),JSON.stringify(v));
    });
  }
};

window.storage = new LocalStorageAdapter('buvuma_pos');
