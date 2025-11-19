const btn = document.getElementById('scroll-up-btn');
window.addEventListener('scroll', () => {
    if(window.scrollY > 4000) {
        btn.classList.remove('scroll-up-hidden');
    }
    else if(window.scrollY < 4000) {
        btn.classList.add('scroll-up-hidden');
    }
})

btn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
})