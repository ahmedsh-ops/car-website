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
function showAlert() {
  alert("We Have Recived Your Order,We Will contact You on E-mail")
}