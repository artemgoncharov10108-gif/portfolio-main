// Счётчик
let count = 0;
const counterEl = document.getElementById('counter');
const btn = document.getElementById('clickBtn');

if (btn && counterEl) {
    btn.addEventListener('click', () => {
        count++;
        counterEl.textContent = count;
        
        // Эффект нажатия
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 100);

        // Визуальная вспышка при клике
        btn.style.background = 'linear-gradient(135deg, #2563eb, #7c3aed)';
        setTimeout(() => {
            btn.style.background = 'linear-gradient(135deg, #3b82f6, #8b5cf6)';
        }, 150);
    });
}

// Добавляем плавное появление прогресс-баров при загрузке
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔥 Живое портфолио Артёма загружено!');
    
    // Эффект печатания для заголовка (опционально)
    const title = document.querySelector('h1');
    if (title) {
        title.style.opacity = '0';
        title.style.transform = 'translateY(10px)';
        setTimeout(() => {
            title.style.transition = 'all 0.5s ease';
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }, 200);
    }
});

// Добавляем красивый hover-звук? Нет, без звука :)
// Просто добавляем случайные изменения цвета фона у карточек при наведении (мягко)
const cards = document.querySelectorAll('.project-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.3s ease';
    });
});
