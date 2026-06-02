window.PricingService = {
  create(data){
    const errors = Validate.price(data);
    if(errors.length) throw new Error(errors.join('. '));
    return pricesRepo.create({
      pricePerKg:Number(data.pricePerKg),
      effectiveDate:data.effectiveDate,
      label:(data.label||'').trim(),
      active:!!data.active
    });
  },
  update(id,data){
    const errors = Validate.price(data);
    if(errors.length) throw new Error(errors.join('. '));
    return pricesRepo.update(id,{
      pricePerKg:Number(data.pricePerKg),
      effectiveDate:data.effectiveDate,
      label:(data.label||'').trim()
    });
  },
  activate(id){ return pricesRepo.activate(id); },
  deactivate(id){ return pricesRepo.deactivate(id); },
  remove(id){ pricesRepo.remove(id); },
  active(){ return pricesRepo.active(); },
  history(){ return pricesRepo.all().sort((a,b)=> (b.effectiveDate||'').localeCompare(a.effectiveDate||'')); }
};
