// Seed sample data on first run
window.Seed = {
  run(){
    if(localStorage.getItem('buvuma_pos:__seeded__')) return;
    // Prices
    const prices=[
      {pricePerKg:6500, effectiveDate:'2026-01-01', label:'Q1 Wholesale', active:false},
      {pricePerKg:7200, effectiveDate:'2026-03-15', label:'Spring Adjustment', active:false},
      {pricePerKg:7800, effectiveDate:'2026-05-01', label:'Current Market', active:true}
    ];
    prices.forEach(p=>pricesRepo.create(p));

    // Sales — generate ~80 sample sales across recent months
    const buyers=[
      {name:'Nakato Rebecca',phone:'+256 701 234 567'},
      {name:'Mukasa John',phone:'+256 772 998 111'},
      {name:'Kintu Joseph',phone:'+256 703 442 901'},
      {name:'Namata Sarah',phone:'+256 781 220 110'},
      {name:'Wamala Robert',phone:'+256 774 552 008'},
      {name:'Babirye Lillian',phone:'+256 706 119 882'},
      {name:'Sserwadda Paul',phone:'+256 752 663 145'},
      {name:'Achieng Mary',phone:'+256 709 800 712'},
      {name:'Okello David',phone:'+256 778 100 540'},
      {name:'Nansubuga Joan',phone:'+256 705 312 778'}
    ];
    const pays=['Cash','Mobile Money','Bank Transfer'];
    const today=new Date();
    for(let i=0;i<90;i++){
      const d=new Date(today); d.setDate(d.getDate()-Math.floor(Math.random()*120));
      const buyer=buyers[Math.floor(Math.random()*buyers.length)];
      const kg = +(Math.random()*180+10).toFixed(2);
      const unit = [6500,7200,7800][Math.floor(Math.random()*3)];
      SalesService.create({
        date: d.toISOString().slice(0,10),
        buyerName: buyer.name, phone: buyer.phone,
        kilograms: kg, unitPrice: unit,
        paymentMethod: pays[Math.floor(Math.random()*pays.length)],
        notes:''
      });
    }
    CustomersService.rebuild();
    localStorage.setItem('buvuma_pos:__seeded__','1');
  }
};
