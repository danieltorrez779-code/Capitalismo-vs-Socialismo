// Contadores animados
function animateCounter(elementId, target, suffix = '', isDecimal = false) {
    const element = document.getElementById(elementId);
    if (!element) return;
    let start = 0;
    const duration = 1500;
    const steps = duration / 16;
    const increment = target / steps;
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.innerText = (isDecimal ? target.toFixed(1) : Math.round(target)) + suffix;
            clearInterval(timer);
        } else {
            element.innerText = (isDecimal ? start.toFixed(1) : Math.floor(start)) + suffix;
        }
    }, 16);
}
function animateCounterChina(elementId, target) {
    const element = document.getElementById(elementId);
    if (!element) return;
    let count = 0;
    const step = target / 60;
    const interval = setInterval(() => {
        count += step;
        if (count >= target) {
            element.innerText = target + '%';
            clearInterval(interval);
        } else {
            element.innerText = count.toFixed(1) + '%';
        }
    }, 25);
}
function animateCounterSweden(elementId, target) {
    const element = document.getElementById(elementId);
    if (!element) return;
    let count = 0;
    const step = target / 60;
    const interval = setInterval(() => {
        count += step;
        if (count >= target) {
            element.innerText = target;
            clearInterval(interval);
        } else {
            element.innerText = count.toFixed(1);
        }
    }, 25);
}
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('counter1')) animateCounter('counter1', 80, 'k USD');
    if (document.getElementById('counter2')) animateCounterChina('counter2', 6.5);
    if (document.getElementById('counter3')) animateCounter('counter3', 4.8, '%', true);
    if (document.getElementById('counter4')) animateCounterSweden('counter4', 64.5);
});
// Cerrar menú colapsable en móviles
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            new bootstrap.Collapse(navbarCollapse, { toggle: false }).hide();
        }
    });
});
console.log("✅ app.js cargado");