document.addEventListener('DOMContentLoaded', () => {
    const navContainer = document.getElementById('navContainer');
    const nextPageBtn = document.getElementById('nextPageBtn');
    let currentPage = 1;
    const totalPages = 12;

    // 1. Header (Главная, Правила, 1-10)
    const labels = ["Главная", "Правила", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
    
    labels.forEach((label, index) => {
        const i = index + 1;
        const item = document.createElement('div');
        item.className = `nav-item ${i === 1 ? 'active' : ''}`;
        if (index < 2) item.classList.add('nav-item-text');
        item.innerText = label;
        item.onclick = () => navigateTo(i);
        navContainer.appendChild(item);
    });

    window.navigateTo = (pageNumber) => {
        if (pageNumber < 1 || pageNumber > totalPages) return;
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach((item, index) => {
            item.classList.toggle('active', index + 1 === pageNumber);
        });
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active'));
        const activePage = document.getElementById(`page${pageNumber}`);
        if (activePage) activePage.classList.add('active');
        const targetNav = navItems[pageNumber - 1];
        targetNav.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        currentPage = pageNumber;
        document.querySelectorAll('.flashcard-container').forEach(card => {
            card.classList.remove('flipped');
        });
        document.querySelectorAll('.result-trigger').forEach(btn => {
            btn.innerText = 'ПОКАЗАТЬ РЕЗУЛЬТАТ';
        });
    };

    nextPageBtn.addEventListener('click', () => {
        let next = currentPage + 1;
        if (next > totalPages) next = 1;
        navigateTo(next);
    });

    const video1 = document.getElementById('gameVideo1');
    const playBtn1 = document.getElementById('playBtn1');
    const stopBtn1 = document.getElementById('stopBtn1');
    if (playBtn1 && video1) {
        playBtn1.addEventListener('click', () => {
            video1.muted = false;
            video1.volume = 1;
            video1.play();
            playBtn1.style.background = 'rgba(255, 78, 80, 0.2)';
            stopBtn1.style.background = 'transparent';
        });
    }
    if (stopBtn1 && video1) {
        stopBtn1.addEventListener('click', () => {
            video1.pause();
            stopBtn1.style.background = 'rgba(255, 78, 80, 0.2)';
            playBtn1.style.background = 'transparent';
        });
    }

    const allGamePages = document.querySelectorAll('.page');
    allGamePages.forEach(page => {
        const btn = page.querySelector('.result-trigger');
        const card = page.querySelector('.flashcard-container');
        if (btn && card) {
            btn.addEventListener('click', () => {
                card.classList.toggle('flipped');
                if (card.classList.contains('flipped')) {
                    btn.innerText = 'ПОСМОТРЕТЬ ВОПРОС';
                } else {
                    btn.innerText = 'ПОКАЗАТЬ РЕЗУЛЬТАТ';
                }
            });
        }
    });
});
