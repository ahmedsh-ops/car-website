window.addEventListener('load', function () {
  setTimeout(function () {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('main-content').style.display = 'block';
  }, 3000);
});

let isTheme1 = true;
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
    {name: 'Mercedes-Benz', link: '/adly omar/HTML5 _ ADLY OMAR.html'},
    {name: 'McLaren', link: '/Ali/mclaren/maclaren.html'}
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
/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Updates the inner HTML of the 'reBox' element with a list of car names and their corresponding links.
 * 
 * @param {Array} result - An array of objects, each containing 'name' and 'link' properties for cars.
 */

/*******  d7637421-301c-41ef-a3a9-dc9b085477a9  *******/
function display(result) {
    const content = result.map((car) => {
        return `<li><a href="${car.link}">${car.name}</a></li>`;
    }).join('');
    
    reBox.innerHTML = content ? `<ul>${content}</ul>` : '';
}




const observerr = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show-car");
      }
    });
  });

  const cars = document.querySelectorAll('.welcome');
  cars.forEach(car => {
    observerr.observe(car);
  });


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

        

