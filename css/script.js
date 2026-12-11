document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let current = 0;

    slides[0].classList.add('active');
    dots[0].classList.add('active');

    function goTo(n) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = (n + slides.length) % slides.length;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    document.getElementById('next').onclick = () => goTo(current + 1);
    document.getElementById('prev').onclick = () => goTo(current - 1);
    dots.forEach((dot, i) => dot.onclick = () => goTo(i));
});

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    let current = 1;

    function updateCards() {
        cards.forEach((card, i) => {
            card.classList.remove('active', 'side');
            if (i === current) card.classList.add('active');
            else card.classList.add('side');
        });
    }

    document.getElementById('card-next').onclick = () => {
        current = (current + 1) % cards.length;
        updateCards();
    };

    document.getElementById('card-prev').onclick = () => {
        current = (current - 1 + cards.length) % cards.length;
        updateCards();
    };
});

document.addEventListener('DOMContentLoaded', () => {
    const shots = document.querySelectorAll('.screenshot');
    let cur = 1;

    function updateShots() {
        shots.forEach((s, i) => {
            s.classList.remove('active', 'side');
            s.classList.add(i === cur ? 'active' : 'side');
        });
    }

    document.getElementById('s-next').onclick = () => {
        cur = (cur + 1) % shots.length;
        updateShots();
    };

    document.getElementById('s-prev').onclick = () => {
        cur = (cur - 1 + shots.length) % shots.length;
        updateShots();
    };
});