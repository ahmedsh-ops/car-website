const form = document.querySelector('.contact-form form');
form.addEventListener('submit', (e) => {
    alert('We have recieved your feed back,we will contact you soon!.');
});
// let inputBox = document.querySelector(".input-box");
// let search = document.querySelector(".search");
// search.addEventListener("click", () => inputBox.classList.add("open"));
let darkmode = localStorage.getItem('darkmode')
const themeSwitch = document.getElementById('theme-switch')
const enableDarkmode = () => {
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode','active')
}
const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode',null)
}

if(darkmode === "active") enableDarkmode()
    
themeSwitch.addEventListener("click", () => {
    darkmode !== "active" ? enableDarkmode() : disableDarkmode()
})