// Base repository — wraps storage adapter to provide CRUD over a collection.
window.BaseRepository = class {
  constructor(collection){ this.collection = collection; }
  all(){ return storage.read(this.collection); }
  find(id){ return this.all().find(r=>r.id===id) || null; }
  create(data){
    const items = this.all();
    const rec = { id: DOM.uid(this.collection.slice(0,3)), createdAt:new Date().toISOString(), ...data };
    items.unshift(rec);
    storage.write(this.collection, items);
    return rec;
  }
  update(id, patch){
    const items = this.all();
    const i = items.findIndex(r=>r.id===id);
    if(i<0) return null;
    items[i] = { ...items[i], ...patch, updatedAt:new Date().toISOString() };
    storage.write(this.collection, items);
    return items[i];
  }
  remove(id){
    const items = this.all().filter(r=>r.id!==id);
    storage.write(this.collection, items);
    return true;
  }
  replaceAll(items){ storage.write(this.collection, items); }
  count(){ return this.all().length; }
};
