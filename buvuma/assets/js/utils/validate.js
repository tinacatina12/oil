window.Validate = {
  required(v){ return v!==null&&v!==undefined&&String(v).trim()!==''; },
  positiveNumber(v){ const n=Number(v); return !isNaN(n)&&n>0; },
  nonNegative(v){ const n=Number(v); return !isNaN(n)&&n>=0; },
  phone(v){ if(!v) return true; return /^[+0-9 \-()]{7,20}$/.test(v); },
  sale(data){
    const errors=[];
    if(!this.required(data.date)) errors.push('Date is required');
    if(!this.required(data.buyerName)) errors.push('Buyer name is required');
    if(!this.positiveNumber(data.kilograms)) errors.push('Kilograms must be > 0');
    if(!this.positiveNumber(data.unitPrice)) errors.push('Unit price must be > 0');
    if(!this.phone(data.phone)) errors.push('Phone number is invalid');
    return errors;
  },
  price(data){
    const errors=[];
    if(!this.positiveNumber(data.pricePerKg)) errors.push('Price per kg must be > 0');
    if(!this.required(data.effectiveDate)) errors.push('Effective date required');
    return errors;
  }
};
