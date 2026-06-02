window.BackupService = {
  exportJSON(){
    const payload = { __meta:{ exportedAt:new Date().toISOString(), app:'Buvuma POS', version:'1.0.0'}, data: storage.exportAll() };
    ReportsService.download(`buvuma-backup-${Fmt.todayISO()}.json`, JSON.stringify(payload,null,2), 'application/json');
  },
  exportSalesCSV(){
    const rows = salesRepo.all().map(s=>({
      id:s.id,date:s.date,buyer:s.buyerName,phone:s.phone,kilograms:s.kilograms,
      unit_price:s.unitPrice,amount:s.amount,payment:s.paymentMethod,notes:s.notes||''
    }));
    if(!rows.length){ Toast.warn('No sales to export'); return; }
    ReportsService.download(`buvuma-sales-${Fmt.todayISO()}.csv`, ReportsService.toCSV(rows));
  },
  exportCustomersCSV(){
    const rows = customersRepo.all();
    if(!rows.length){ Toast.warn('No customers to export'); return; }
    ReportsService.download(`buvuma-customers-${Fmt.todayISO()}.csv`, ReportsService.toCSV(rows));
  },
  async importJSON(file){
    const text = await file.text();
    const obj = JSON.parse(text);
    const data = obj.data || obj;
    if(typeof data !== 'object') throw new Error('Invalid backup file');
    storage.importAll(data);
    CustomersService.rebuild();
    return true;
  }
};
