window.SalesPage = {
  title:'Sales', subtitle:'Manage all palm oil sales transactions',
  _filters:{search:'',from:'',to:''},
  render(){
    const root=document.getElementById('page-content');
    root.innerHTML = `
      <div class="card-x">
        <div class="toolbar">
          <div class="left">
            <div class="search-input"><i class="fa-solid fa-magnifying-glass"></i>
              <input id="s-search" class="form-control" placeholder="Search buyer, phone, ID..." value="${this._filters.search}"/>
            </div>
            <input type="date" id="s-from" class="form-control" value="${this._filters.from}" title="From"/>
            <input type="date" id="s-to" class="form-control" value="${this._filters.to}" title="To"/>
          </div>
          <div class="right">
            <button class="btn btn-ghost" id="s-clear"><i class="fa-solid fa-rotate"></i> Reset</button>
            <button class="btn btn-primary" id="s-new"><i class="fa-solid fa-plus"></i> New Sale</button>
          </div>
        </div>
      </div>
      <div class="card-x" style="padding:0">
        <div class="table-wrap"><table id="sales-table" class="dt-table" style="width:100%"></table></div>
      </div>
    `;
    this._bind();
    this._renderTable();
  },
  _bind(){
    const root=document.getElementById('page-content');
    root.querySelector('#s-new').addEventListener('click',()=>this.openForm());
    ['s-search','s-from','s-to'].forEach(id=>{
      root.querySelector('#'+id).addEventListener('input',(e)=>{
        const k=id==='s-search'?'search':id==='s-from'?'from':'to';
        this._filters[k]=e.target.value;
        this._renderTable();
      });
    });
    root.querySelector('#s-clear').addEventListener('click',()=>{
      this._filters={search:'',from:'',to:''};
      this.render();
    });
  },
  _renderTable(){
    const items = salesRepo.query(this._filters);
    const tbl = document.getElementById('sales-table');
    if($.fn.DataTable.isDataTable(tbl)) $(tbl).DataTable().destroy();
    tbl.innerHTML = `
      <thead><tr>
        <th>Date</th><th>ID</th><th>Buyer</th><th>Phone</th>
        <th>KG</th><th>Unit</th><th>Amount</th><th>Payment</th><th>Actions</th>
      </tr></thead>
      <tbody>${
        items.map(s=>`
          <tr>
            <td>${Fmt.date(s.date)}</td>
            <td><code>${s.id.slice(0,8)}</code></td>
            <td>${s.buyerName}</td>
            <td>${s.phone||'—'}</td>
            <td>${Fmt.number(s.kilograms,2)}</td>
            <td>${Fmt.currency(s.unitPrice)}</td>
            <td><b>${Fmt.currency(s.amount)}</b></td>
            <td><span class="badge-pill">${s.paymentMethod||'—'}</span></td>
            <td>
              <button class="btn btn-sm" data-edit="${s.id}"><i class="fa-solid fa-pen"></i></button>
              <button class="btn btn-sm btn-danger" data-del="${s.id}"><i class="fa-solid fa-trash"></i></button>
            </td>
          </tr>`).join('') ||
        `<tr><td colspan="9" class="empty"><i class="fa-solid fa-inbox"></i><div>No sales match your filters</div></td></tr>`
      }</tbody>`;
    if(items.length){
      $(tbl).DataTable({ pageLength:10, lengthMenu:[5,10,25,50,100], order:[], language:{search:'',searchPlaceholder:'Quick filter'} });
    }
    tbl.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>this.openForm(b.dataset.edit)));
    tbl.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=>this._delete(b.dataset.del)));
  },
  openForm(id=null){
    const s = id ? salesRepo.find(id) : null;
    const active = PricingService.active();
    const defaultUnit = s?.unitPrice ?? active?.pricePerKg ?? '';
    const form = DOM.el('form',{id:'sale-form',class:'form-grid'});
    form.innerHTML = `
      <div class="field"><label>Date</label><input type="date" name="date" required value="${s?.date||Fmt.todayISO()}"/></div>
      <div class="field"><label>Buyer Name</label><input name="buyerName" required value="${s?.buyerName||''}" placeholder="Full name"/></div>
      <div class="field"><label>Phone</label><input name="phone" value="${s?.phone||''}" placeholder="Optional"/></div>
      <div class="field"><label>Kilograms</label><input type="number" min="0" step="0.01" name="kilograms" required value="${s?.kilograms||''}"/></div>
      <div class="field"><label>Unit Price (UGX/kg)</label><input type="number" min="0" step="1" name="unitPrice" required value="${defaultUnit}"/></div>
      <div class="field"><label>Amount</label><input name="amountPreview" readonly value="${s?Fmt.currency(s.amount):'UGX 0'}" style="font-weight:700"/></div>
      <div class="field"><label>Payment Method</label>
        <select name="paymentMethod">
          ${['Cash','Mobile Money','Bank Transfer','Credit'].map(p=>`<option ${s?.paymentMethod===p?'selected':''}>${p}</option>`).join('')}
        </select>
      </div>
      <div class="field" style="grid-column:1/-1"><label>Notes</label><textarea name="notes" rows="2">${s?.notes||''}</textarea></div>
    `;
    const recalc=()=>{
      const kg=Number(form.kilograms.value)||0;
      const up=Number(form.unitPrice.value)||0;
      form.amountPreview.value = Fmt.currency(kg*up);
    };
    form.kilograms.addEventListener('input',recalc);
    form.unitPrice.addEventListener('input',recalc);

    Modal.open({
      title: id?'Edit Sale':'New Sale',
      body: form,
      actions:[
        {label:'Cancel',onClick:()=>Modal.close()},
        {label:id?'Update Sale':'Save Sale',variant:'btn-primary',onClick:()=>{
          const fd = new FormData(form);
          const data=Object.fromEntries(fd.entries());
          try{
            if(id){ SalesService.update(id,data); Toast.success('Sale updated'); }
            else { SalesService.create(data); Toast.success('Sale saved'); }
            Modal.close();
            this._renderTable();
            App.refreshPriceChip();
          }catch(e){ Toast.error(e.message); }
        }}
      ]
    });
  },
  _delete(id){
    Swal.fire({
      title:'Delete sale?',text:'This action cannot be undone.',
      icon:'warning',showCancelButton:true,confirmButtonText:'Delete',
      confirmButtonColor:'#ef4444'
    }).then(r=>{
      if(r.isConfirmed){
        SalesService.remove(id);
        Toast.success('Sale deleted');
        this._renderTable();
      }
    });
  }
};
