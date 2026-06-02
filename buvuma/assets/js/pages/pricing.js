window.PricingPage = {
  title:'Pricing', subtitle:'Manage palm oil prices and history',
  render(){
    const items = PricingService.history();
    const root=document.getElementById('page-content');
    root.innerHTML = `
      <div class="card-x">
        <div class="toolbar">
          <div class="left"><h3 style="margin:0"><i class="fa-solid fa-tags"></i> Price History</h3></div>
          <div class="right"><button class="btn btn-primary" id="p-new"><i class="fa-solid fa-plus"></i> Add Price</button></div>
        </div>
      </div>
      <div class="card-x" style="padding:0">
        <div class="table-wrap"><table class="dt-table">
          <thead><tr><th>Effective Date</th><th>Label</th><th>Price /kg</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${items.map(p=>`
              <tr>
                <td>${Fmt.date(p.effectiveDate)}</td>
                <td>${p.label||'—'}</td>
                <td><b>${Fmt.currency(p.pricePerKg)}</b></td>
                <td>${p.active?'<span class="badge-pill">Active</span>':'<span class="badge-pill muted">Inactive</span>'}</td>
                <td>
                  ${p.active
                    ? `<button class="btn btn-sm" data-deact="${p.id}"><i class="fa-solid fa-pause"></i> Deactivate</button>`
                    : `<button class="btn btn-sm btn-primary" data-act="${p.id}"><i class="fa-solid fa-bolt"></i> Activate</button>`}
                  <button class="btn btn-sm" data-edit="${p.id}"><i class="fa-solid fa-pen"></i></button>
                  <button class="btn btn-sm btn-danger" data-del="${p.id}"><i class="fa-solid fa-trash"></i></button>
                </td>
              </tr>`).join('') || `<tr><td colspan="5" class="empty"><i class="fa-solid fa-inbox"></i><div>No prices defined</div></td></tr>`}
          </tbody>
        </table></div>
      </div>
    `;
    root.querySelector('#p-new').addEventListener('click',()=>this.openForm());
    root.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click',()=>{ PricingService.activate(b.dataset.act); Toast.success('Price activated'); this.render(); App.refreshPriceChip(); }));
    root.querySelectorAll('[data-deact]').forEach(b=>b.addEventListener('click',()=>{ PricingService.deactivate(b.dataset.deact); Toast.info('Price deactivated'); this.render(); App.refreshPriceChip(); }));
    root.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>this.openForm(b.dataset.edit)));
    root.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=>{
      Swal.fire({title:'Delete price?',icon:'warning',showCancelButton:true,confirmButtonColor:'#ef4444'}).then(r=>{
        if(r.isConfirmed){ PricingService.remove(b.dataset.del); Toast.success('Price deleted'); this.render(); App.refreshPriceChip(); }
      });
    }));
  },
  openForm(id=null){
    const p = id?pricesRepo.find(id):null;
    const form = DOM.el('form',{class:'form-grid'});
    form.innerHTML = `
      <div class="field"><label>Effective Date</label><input type="date" name="effectiveDate" required value="${p?.effectiveDate||Fmt.todayISO()}"/></div>
      <div class="field"><label>Price per KG (UGX)</label><input type="number" min="0" step="1" name="pricePerKg" required value="${p?.pricePerKg||''}"/></div>
      <div class="field" style="grid-column:1/-1"><label>Label</label><input name="label" placeholder="e.g. Q2 Wholesale" value="${p?.label||''}"/></div>
      <div class="field" style="grid-column:1/-1"><label><input type="checkbox" name="active" ${p?.active?'checked':''}/> Set as Active Price</label></div>
    `;
    Modal.open({
      title: id?'Edit Price':'Add Price',
      body: form,
      actions:[
        {label:'Cancel',onClick:()=>Modal.close()},
        {label:'Save',variant:'btn-primary',onClick:()=>{
          const fd=new FormData(form);
          const data=Object.fromEntries(fd.entries());
          data.active = !!fd.get('active');
          try{
            if(id) PricingService.update(id,data); else {
              const r = PricingService.create(data);
              if(data.active) PricingService.activate(r.id);
            }
            Toast.success('Price saved');
            Modal.close(); this.render(); App.refreshPriceChip();
          }catch(e){ Toast.error(e.message); }
        }}
      ]
    });
  }
};
