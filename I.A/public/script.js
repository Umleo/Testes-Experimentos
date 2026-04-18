// Elementos do DOM
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const startBtn = document.getElementById('startBtn');
const dropdownBtn = document.getElementById('dropdownBtn');
const dropdownMenu = document.getElementById('dropdownMenu');
const dropdownArrow = document.getElementById('dropdownArrow');

// Função para abrir/fechar o menu
function toggleMenu() {
    const isOpen = sidebar.classList.contains('translate-x-0');
    
    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
}

// Abrir menu
function openMenu() {
    sidebar.classList.remove('-translate-x-full');
    sidebar.classList.add('translate-x-0');
    overlay.classList.remove('opacity-0', 'pointer-events-none');
    overlay.classList.add('opacity-50');
    document.body.style.overflow = 'hidden';
}

// Fechar menu
function closeMenu() {
    sidebar.classList.add('-translate-x-full');
    sidebar.classList.remove('translate-x-0');
    overlay.classList.add('opacity-0', 'pointer-events-none');
    overlay.classList.remove('opacity-50');
    document.body.style.overflow = 'auto';
}

// Função para alternar dropdown
function toggleDropdown() {
    const isOpen = dropdownMenu.classList.contains('hidden');
    
    if (isOpen) {
        dropdownMenu.classList.remove('hidden');
        dropdownArrow.style.transform = 'rotate(180deg)';
    } else {
        dropdownMenu.classList.add('hidden');
        dropdownArrow.style.transform = 'rotate(0deg)';
    }
}

// Event Listeners
menuBtn.addEventListener('click', toggleMenu);
overlay.addEventListener('click', closeMenu);
dropdownBtn.addEventListener('click', toggleDropdown);

// Fechar menu ao clicar em um link
const navLinks = sidebar.querySelectorAll('a');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.getAttribute('href') === '#') {
            e.preventDefault(); 
        }
        closeMenu();
    });
});

// Botão INICIAR
startBtn.addEventListener('click', () => {
    console.log('Botão INICIAR foi clicado!');
    // Aqui você pode adicionar a lógica que desejar
    alert('Página inicializada com sucesso! 🎉');
});

// Fechar menu com tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMenu();
    }
});

// Log de inicialização
console.log('Página carregada com sucesso!');
