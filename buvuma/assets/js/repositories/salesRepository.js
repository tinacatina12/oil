window.SalesRepository = class extends BaseRepository {
  constructor(){ super('sales'); }
  query({search='',from=null,to=null,sortBy='date',sortDir='desc'}={}){
    let items = this.all();
    if(search){
      const s = search.toLowerCase();
      items = items.filter(r =>
        (r.buyerName||'').toLowerCase().includes(s) ||
        (r.phone||'').toLowerCase().includes(s) ||
        (r.id||'').toLowerCase().includes(s) ||
        (r.paymentMethod||'').toLowerCase().includes(s)
      );
    }
    if(from){ items = items.filter(r=>r.date >= from); }
    if(to){ items = items.filter(r=>r.date <= to); }
    items.sort((a,b)=>{
      const av=a[sortBy], bv=b[sortBy];
      if(av<bv) return sortDir==='asc'?-1:1;
      if(av>bv) return sortDir==='asc'?1:-1;
      return 0;
    });
    return items;
  }
};
window.salesRepo = new SalesRepository();
