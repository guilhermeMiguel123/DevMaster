// Efeito de animação ao enviar o formulário
document.getElementById('lead-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input').value;
    const btn = this.querySelector('button');
    
    btn.innerText = "Enviando...";
    btn.style.opacity = "0.7";
    
    setTimeout(() => {
        alert(`Sucesso! Enviamos os detalhes para ${email}`);
        btn.innerText = "Garantir acesso";
        btn.style.opacity = "1";
        this.reset();
    }, 1500);
});

// Efeito de scroll suave na navbar
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.background = "rgba(2, 6, 23, 0.9)";
        nav.style.backdropFilter = "blur(10px)";
    } else {
        nav.style.background = "transparent";
    }
});