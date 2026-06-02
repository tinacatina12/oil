window.SalesService = {
  create(data){
    const errors = Validate.sale(data);
    if(errors.length){ throw new Error(errors.join('. ')); }
    const amount = Number(data.kilograms) * Number(data.unitPrice);
    const rec = salesRepo.create({
      date:data.date,
      buyerName:data.buyerName.trim(),
      phone:(data.phone||'').trim(),
      kilograms:Number(data.kilograms),
      unitPrice:Number(data.unitPrice),
      amount,
      paymentMethod:data.paymentMethod||'Cash',
      notes:(data.notes||'').trim()
    });
    CustomersService.syncFromSale(rec);
    return rec;
  },
  update(id,data){
    const errors = Validate.sale(data);
    if(errors.length){ throw new Error(errors.join('. ')); }
    const amount = Number(data.kilograms) * Number(data.unitPrice);
    const rec = salesRepo.update(id,{
      date:data.date,
      buyerName:data.buyerName.trim(),
      phone:(data.phone||'').trim(),
      kilograms:Number(data.kilograms),
      unitPrice:Number(data.unitPrice),
      amount,
      paymentMethod:data.paymentMethod||'Cash',
      notes:(data.notes||'').trim()
    });
    CustomersService.rebuild();
    return rec;
  },
  remove(id){
    salesRepo.remove(id);
    CustomersService.rebuild();
  },
  totals(items=null){
    const arr = items||salesRepo.all();
    return {
      count:arr.length,
      revenue:arr.reduce((s,r)=>s+(r.amount||0),0),
      kg:arr.reduce((s,r)=>s+(r.kilograms||0),0),
      avg: arr.length? arr.reduce((s,r)=>s+(r.amount||0),0)/arr.length : 0
    };
  },
  betweenDates(fromISO,toISO){
    return salesRepo.all().filter(r=>r.date>=fromISO && r.date<=toISO);
  }
};
