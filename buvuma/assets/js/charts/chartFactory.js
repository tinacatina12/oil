window.ChartFactory = {
  _instances:{},
  themeColors(){
    const css=getComputedStyle(document.documentElement);
    return {
      primary: css.getPropertyValue('--primary').trim() || '#0b6e3f',
      primary2: css.getPropertyValue('--primary-2').trim() || '#13a05a',
      accent: css.getPropertyValue('--accent').trim() || '#f59e0b',
      text: css.getPropertyValue('--text').trim() || '#0f172a',
      muted: css.getPropertyValue('--muted').trim() || '#64748b',
      border: 'rgba(148,163,184,0.2)'
    };
  },
  destroy(key){ if(this._instances[key]){ this._instances[key].destroy(); delete this._instances[key]; } },
  destroyAll(){ Object.keys(this._instances).forEach(k=>this.destroy(k)); },
  make(key,ctx,config){
    this.destroy(key);
    const c = new Chart(ctx,config);
    this._instances[key]=c;
    return c;
  },
  lineRevenue(key,canvas,labels,values,label='Revenue'){
    const t=this.themeColors();
    const grad = canvas.getContext('2d').createLinearGradient(0,0,0,260);
    grad.addColorStop(0, t.primary+'66');
    grad.addColorStop(1, t.primary+'00');
    return this.make(key,canvas,{
      type:'line',
      data:{labels,datasets:[{label,data:values,borderColor:t.primary,backgroundColor:grad,tension:.35,fill:true,pointRadius:3,pointBackgroundColor:t.primary}]},
      options:{responsive:true,maintainAspectRatio:false,
        plugins:{legend:{display:false},tooltip:{callbacks:{label:(c)=>Fmt.currency(c.parsed.y)}}},
        scales:{x:{grid:{display:false},ticks:{color:t.muted}},y:{grid:{color:t.border},ticks:{color:t.muted,callback:v=>Fmt.number(v)}}}
      }
    });
  },
  barMonthly(key,canvas,labels,values){
    const t=this.themeColors();
    return this.make(key,canvas,{
      type:'bar',
      data:{labels,datasets:[{label:'Revenue',data:values,backgroundColor:t.primary,borderRadius:8}]},
      options:{responsive:true,maintainAspectRatio:false,
        plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>Fmt.currency(c.parsed.y)}}},
        scales:{x:{grid:{display:false},ticks:{color:t.muted}},y:{grid:{color:t.border},ticks:{color:t.muted}}}
      }
    });
  },
  doughnutPayments(key,canvas,labels,values){
    const t=this.themeColors();
    return this.make(key,canvas,{
      type:'doughnut',
      data:{labels,datasets:[{data:values,backgroundColor:[t.primary,t.accent,t.primary2,'#0ea5e9','#a855f7','#ef4444'],borderWidth:0}]},
      options:{responsive:true,maintainAspectRatio:false,cutout:'65%',plugins:{legend:{position:'bottom',labels:{color:t.muted}}}}
    });
  },
  weekdayBar(key,canvas,labels,values){
    const t=this.themeColors();
    return this.make(key,canvas,{
      type:'bar',
      data:{labels,datasets:[{label:'Revenue',data:values,backgroundColor:t.accent,borderRadius:8}]},
      options:{responsive:true,maintainAspectRatio:false,
        plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>Fmt.currency(c.parsed.y)}}},
        scales:{x:{grid:{display:false},ticks:{color:t.muted}},y:{grid:{color:t.border},ticks:{color:t.muted}}}
      }
    });
  }
};
