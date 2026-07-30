const Nav_Bar = document.querySelector('.Nav-Bar');
const Board_View = document.getElementById("Board");
const Table_View = document.getElementById("Table");
const Calendar = document.getElementById("Calendar");

Board_View.addEventListener('click', function() {
    Nav_Bar.querySelectorAll('*').forEach(child => {
        child.classList.remove('border');
    });
    this.classList.add('border');
});

Table_View.addEventListener('click', function() {
    Nav_Bar.querySelectorAll('*').forEach(child => {
        child.classList.remove('border');
    });
    this.classList.add('border');
});

Calendar.addEventListener('click', function() {
    Nav_Bar.querySelectorAll('*').forEach(child => {
        child.classList.remove('border');
    });
    this.classList.add('border');
});