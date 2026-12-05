
document.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const img = document.querySelector('.zoom-img');
    const rect = hero.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Calculate how far down the hero is in view (0 at top, 1 fully scrolled past)
    let scrollProgress = Math.min(Math.max(1 - rect.top / windowHeight, 0), 1);

    // Scale between 1 and 1.2 depending on scroll
    img.style.transform = `scale(${1 + scrollProgress * 0.2})`;
});

