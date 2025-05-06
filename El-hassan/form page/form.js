const urlParams = new URLSearchParams(window.location.search);
// بجيب البيانات من اللينك
const carName = urlParams.get('car');
const carPrice = urlParams.get('price');
// بجيب اسم العربية وسعرها و بحطهم في متغيرات
if (carName) {
  document.getElementById('car').value = decodeURIComponent(carName);
}
// بحط اسم العربية وسعرها لو موجودين
if (carPrice) {
  document.getElementById('price').value = decodeURIComponent(carPrice);
}
function showAlert(){ 
  alert("We Have Recieved Your Order,We Will Contact You At Your E-mail");
}