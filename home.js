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
            {name: 'BMW', link: 'test.html'},
            {name: 'Porsche', link: 'porsche_web.html'},
            {name: 'Lamborghini', link: 'index.html'},
            {name: 'Mercedes-Benz', link: 'HTML5 _ ADLY OMAR.html'},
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
        
        function display(result) {
            const content = result.map((car) => {
                return `<li><a href="${car.link}">${car.name}</a></li>`;
            }).join('');
            
            reBox.innerHTML = content ? `<ul>${content}</ul>` : '';
        }

