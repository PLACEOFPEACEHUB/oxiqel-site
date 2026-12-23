function syncStorage(){
  var isOne=document.getElementById('model').value==='OXIQEL ONE (home console)';
  var storage=document.getElementById('storage');
  var opt=document.getElementById('storage-4tb');
  opt.disabled=!isOne;
  if(!isOne && storage.value===opt.value){ storage.value='2 TB'; }
}
syncStorage();
function quote(){
  syncStorage();
  var m=document.getElementById('model').value;
  var s=document.getElementById('storage').value;
  var p=document.getElementById('pads').value;
  var w=document.getElementById('warranty').value;
  var d=document.getElementById('ship').value;
  document.getElementById('summary').textContent=
  'CONFIGURATION RECORDED (prototype only)\nModel: '+m+'\nStorage: '+s+'\nControllers: '+p+'\nWarranty: '+w+'\nDestination: '+d+
  '\nPrice: NOT SET. No verified manufacturer quotation exists yet, so no total can be shown honestly.\nProduction estimate: PENDING MANUFACTURER QUOTE.\nCheckout is locked. This is not an offer to sell.';
}
document.getElementById('model').addEventListener('change', syncStorage);
document.getElementById('quote-btn').addEventListener('click', quote);
