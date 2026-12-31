export function estimate({price,quantity=1,extras=0,weight=null,exchange=null}) {
 if(!Number.isFinite(price)||price<=0) throw new Error('Ingresá un precio mayor a cero.');
 if(!Number.isInteger(quantity)||quantity<1||quantity>100) throw new Error('La cantidad debe ser un entero entre 1 y 100.');
 if(!Number.isFinite(extras)||extras<0) throw new Error('Revisá los cargos adicionales.');
 if(weight!==null&&(!Number.isFinite(weight)||weight<=0)) throw new Error('Ingresá un peso positivo o dejalo vacío.');
 if(exchange!==null&&(!Number.isFinite(exchange)||exchange<=0)) throw new Error('Ingresá un tipo de cambio positivo o dejalo vacío.');
 const round=x=>Math.round((x+Number.EPSILON)*100)/100;
 const merchandise=round(price*quantity), commission=round(merchandise*.25), shipping=round(10*quantity);
 const subtotal=round(merchandise+commission+shipping+extras);
 return {merchandise,commission,shipping,extras:round(extras),subtotal,crc:exchange===null?null:Math.ceil(subtotal*exchange),weightReview:weight===null?'unknown':weight>2?'quote':'light'};
}
