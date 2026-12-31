import {estimate} from './pricing.mjs';
const $=id=>document.getElementById(id), usd=x=>new Intl.NumberFormat('es-CR',{style:'currency',currency:'USD'}).format(x);
let message='';
$('calculator').addEventListener('submit',event=>{
 event.preventDefault();$('error').textContent='';
 try {
 const weight=$('weight').value.trim()===''?null:Number($('weight').value),exchange=$('exchange').value.trim()===''?null:Number($('exchange').value);
 const r=estimate({price:Number($('price').value),quantity:Number($('quantity').value),extras:$('extras').value.trim()===''?0:Number($('extras').value),weight,exchange});
 $('empty').hidden=true;$('output').hidden=false;$('total').textContent=usd(r.subtotal);$('crc').textContent=r.crc===null?'':new Intl.NumberFormat('es-CR',{style:'currency',currency:'CRC',maximumFractionDigits:0}).format(r.crc)+' al cambio que ingresaste';
 for(const [id,key] of [['merchandise','merchandise'],['commission','commission'],['shipping','shipping'],['extra-total','extras']])$(id).textContent=usd(r[key]);
 $('weight-note').textContent=r.weightReview==='unknown'?'Falta confirmar peso y empaque para revisar el envío.':r.weightReview==='quote'?'Más de 2 lb por unidad: requiere cotización individual. El envío de US$10 no queda confirmado.':'Artículo liviano según el peso ingresado. Falta validar empaque, categoría y entrega.';
 $('pending').textContent='El subtotal incluye solo lo que ingresaste. Envío de la tienda, impuestos, recargos y entrega local siguen sujetos a confirmación; dejarlos vacíos o en cero no los vuelve gratuitos.';
 message=`Hola Nana, quiero cotizar un encargo. Precio por unidad: ${usd(Number($('price').value))}. Cantidad: ${$('quantity').value}. Productos: ${usd(r.merchandise)}. Gestión (25%): ${usd(r.commission)}. Envío de referencia: ${usd(r.shipping)}. Cargos ingresados: ${usd(r.extras)}. Subtotal preliminar: ${usd(r.subtotal)}. Peso con empaque por unidad: ${weight===null?'por confirmar':weight+' lb'}. Enlace del producto: [pegar enlace]. ¿Me confirmás el total y la entrega antes de comprar?`;
 $('copy-status').textContent='';
 }catch(error){$('error').textContent=error.message;$('output').hidden=true;$('empty').hidden=false;}
});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message);$('copy-status').textContent='Consulta copiada. Pegala en tu mensaje a Nana.';}catch{$('copy-status').textContent=message;}});
