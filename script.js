/* ФАЙЛ script.js */

// Переменная хранит номер текущего открытого слайда (начиная с 0)
let currentSlideIndex = 0;

// Функция для перелистывания слайдов
function changeSlide(direction) {
    // Находим все слайды на странице
    const slides = document.querySelectorAll('.slide');
    
    // Прячем текущий активный слайд, убирая у него класс 'active'
    slides[currentSlideIndex].classList.remove('active');

    // Вычисляем индекс нового слайда
    currentSlideIndex += direction;

    // Если пролистали дальше последней картинки — возвращаемся к первой
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    }
    
    // Если пролистали влево назад за первую картинку — переходим к самой последней
    if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }

    // Показываем новый слайд, добавляя ему класс 'active'
    slides[currentSlideIndex].classList.add('active');
}
