// Mostrar/Ocultar secciones de habilidades 
document.querySelectorAll('.toggle-btn').forEach(button => {
    button.addEventListener('click', () => {
        const target = document.querySelector(`.${button.dataset.target}`);
        target.classList.toggle('oculto');
    });
});

// Modo oscuro persistente 
const toggleDark = document.createElement('button');
toggleDark.textContent = "Modo oscuro";
toggleDark.classList.add("toggle-dark");
document.body.prepend(toggleDark);

const darkMode = () => document.body.classList.toggle('dark-mode');

toggleDark.addEventListener('click', darkMode);

// Persistencia en localStorage 
if (localStorage.getItem('modo') === 'oscuro') {
    document.body.classList.add('dark-mode');
}

document.querySelector('.toggle-dark').addEventListener('click', () => {
    const estado = document.body.classList.contains('dark-mode') ? 'oscuro' : 'claro';
    localStorage.setItem('modo', estado);
});

// CSS para ocultar secciones dinámicamente 
const style = document.createElement('style');
style.textContent = `
.oculto { display: none; }
.dark-mode {
    background-color: #0e0e14;
    color: #f0f0f0;
}
`;
document.head.appendChild(style);
