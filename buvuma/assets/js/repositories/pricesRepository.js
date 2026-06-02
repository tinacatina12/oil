window.PricesRepository = class extends BaseRepository {
  constructor(){ super('prices'); }
  active(){ return this.all().find(p=>p.active) || null; }
  activate(id){
    const items = this.all().map(p=>({...p, active: p.id===id}));
    storage.write(this.collection, items);
    return items.find(p=>p.id===id);
  }
  deactivate(id){
    return this.update(id,{active:false});
  }
};
window.pricesRepo = new PricesRepository();
