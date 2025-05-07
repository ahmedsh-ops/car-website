let isTheme1 = true; // متغير لتتبع الثيم الحالي
function toggleTheme() {
    if (isTheme1) {
        document.getElementById('theme-style').href = "home2.css";
    } else {
        document.getElementById('theme-style').href = "home1.css";
    }
    isTheme1 = !isTheme1;

    localStorage.setItem('currentTheme', isTheme1 ? 'home1.css' : 'home2.css');
}
window.onload = function() {
    const savedTheme = localStorage.getItem('currentTheme');
    if (savedTheme) {
        document.getElementById('theme-style').href = savedTheme;
        isTheme1 = (savedTheme === 'home1.css');
    }
};     


let key = [
    {name: 'BMW', link: '/abderhman/home page-dark/home.html'},
    {name: 'Porsche', link: '/Amr_Adel/porsche_web.html'},
    {name: 'Lamborghini', link: '/El-hassan/Lamborghini.html'},
    {name: 'Mercedes-Benz', link: '/HTML5 _ ADLY OMAR.html'},
    {name: 'McLaren', link: 'test.html'}
];

const reBox = document.querySelector(".re-box");
const reInput = document.getElementById("search-input");

reInput.addEventListener('input', function() {
    let input = this.value.trim();
    let result = [];
    
    if(input.length) {
        result = key.filter((car) => {
            return car.name.toLowerCase().includes(input.toLowerCase());
        });
    }
    
    display(result);
});

window.onload = function() {
    const savedTheme = localStorage.getItem('currentTheme');
    if (savedTheme) {
        document.getElementById('theme-style').href = savedTheme;
        isTheme1 = (savedTheme === 'home1.css');
    }
};  


window.onload = function () {
    const el = document.getElementById("welcome");
    el.style.opacity = 1;
    el.style.transform = "translateX(0)";
  };


  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  });

  const boxes = document.querySelectorAll('.box');
  boxes.forEach(box => {
    observer.observe(box);
  });

        

