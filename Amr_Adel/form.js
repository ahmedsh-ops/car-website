const urlParams = new URLSearchParams(window.location.search);
// بجيب البيانات من اللينك
const carName = urlParams.get('car');
const carPrice = urlParams.get('price');
// بجيب اسم العربية وسعرها و بحطهم في متغيرات
let carname=document.getElementById('car');
let price=document.getElementById('price');
if (carName) {
  carname.value = decodeURIComponent(carName);
}
if (carPrice) {
  price.value = decodeURIComponent(carPrice);
}
// بحط اسم العربية وسعرها لو موجودين