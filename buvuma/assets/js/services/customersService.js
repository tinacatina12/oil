window.CustomersService = {
  _key(name,phone){ return (name||'').trim().toLowerCase()+'|'+(phone||'').trim(); },
  rebuild(){
    const map = new Map();
    salesRepo.all().forEach(s=>{
      const k=this._key(s.buyerName,s.phone);
      if(!map.has(k)){
        map.set(k,{
          id:DOM.uid('cus'),
          name:s.buyerName, phone:s.phone||'',
          totalPurchases:0, totalKg:0, totalSpent:0, lastPurchase:null, firstPurchase:null
        });
      }
      const c=map.get(k);
      c.totalPurchases += 1;
      c.totalKg += s.kilograms||0;
      c.totalSpent += s.amount||0;
      if(!c.lastPurchase || s.date>c.lastPurchase) c.lastPurchase = s.date;
      if(!c.firstPurchase || s.date<c.firstPurchase) c.firstPurchase = s.date;
    });
    const arr = [...map.values()].sort((a,b)=>b.totalSpent-a.totalSpent);
    customersRepo.replaceAll(arr);
    return arr;
  },
  syncFromSale(){ this.rebuild(); },
  all(){ return customersRepo.all(); },
  search(q){
    if(!q) return this.all();
    const s=q.toLowerCase();
    return this.all().filter(c=>(c.name||'').toLowerCase().includes(s)||(c.phone||'').toLowerCase().includes(s));
  }
};
