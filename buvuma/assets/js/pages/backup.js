window.BackupPage = {
  title:'Backup & Recovery', subtitle:'Export, import, and protect your data',
  render(){
    const root=document.getElementById('page-content');
    root.innerHTML = `
      <div class="grid-3">
        <div class="card-x">
          <h3><i class="fa-solid fa-file-export"></i> Export</h3>
          <p class="muted small">Download a complete backup or specific datasets.</p>
          <div style="display:flex;flex-direction:column;gap:8px">
            <button class="btn btn-primary" id="b-json"><i class="fa-solid fa-file-code"></i> Full Backup (JSON)</button>
            <button class="btn" id="b-sales"><i class="fa-solid fa-file-csv"></i> Sales (CSV)</button>
            <button class="btn" id="b-cust"><i class="fa-solid fa-file-csv"></i> Customers (CSV)</button>
          </div>
        </div>
        <div class="card-x">
          <h3><i class="fa-solid fa-file-import"></i> Restore</h3>
          <p class="muted small">Restore from a previously exported JSON backup. This will replace current data.</p>
          <input type="file" id="b-file" accept="application/json" class="form-control"/>
          <div style="margin-top:10px"><button class="btn btn-primary" id="b-import"><i class="fa-solid fa-upload"></i> Import Backup</button></div>
        </div>
        <div class="card-x">
          <h3><i class="fa-solid fa-triangle-exclamation"></i> Danger Zone</h3>
          <p class="muted small">Permanently delete all local data. This cannot be undone.</p>
          <button class="btn btn-danger" id="b-wipe"><i class="fa-solid fa-trash"></i> Wipe All Data</button>
        </div>
      </div>
    `;
    root.querySelector('#b-json').addEventListener('click',()=>{ BackupService.exportJSON(); Toast.success('Backup downloaded'); });
    root.querySelector('#b-sales').addEventListener('click',()=>BackupService.exportSalesCSV());
    root.querySelector('#b-cust').addEventListener('click',()=>BackupService.exportCustomersCSV());
    root.querySelector('#b-import').addEventListener('click',async()=>{
      const f=document.getElementById('b-file').files[0];
      if(!f){ Toast.warn('Choose a JSON backup file'); return; }
      try{
        const ok = await Swal.fire({title:'Restore backup?',text:'Current data will be replaced.',icon:'warning',showCancelButton:true,confirmButtonText:'Restore'});
        if(!ok.isConfirmed) return;
        await BackupService.importJSON(f);
        Toast.success('Backup restored');
        App.refreshPriceChip();
        App.navigate('dashboard');
      }catch(e){ Toast.error('Import failed: '+e.message); }
    });
    root.querySelector('#b-wipe').addEventListener('click',()=>{
      Swal.fire({title:'Wipe all data?',text:'This action is irreversible.',icon:'error',showCancelButton:true,confirmButtonText:'Yes, wipe',confirmButtonColor:'#ef4444'}).then(r=>{
        if(r.isConfirmed){ storage.clearAll(); localStorage.removeItem('buvuma_pos:__seeded__'); Toast.success('All data cleared'); location.reload(); }
      });
    });
  }
};
