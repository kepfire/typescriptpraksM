"use strict";
// =====================
// Модальне вікно
// =====================
const modalBtn = document.querySelector('#openModal');
const modal = document.querySelector('#modal');
const closeModal = document.querySelector('#closeModal');
modalBtn === null || modalBtn === void 0 ? void 0 : modalBtn.addEventListener('click', () => {
    if (modal) {
        modal.style.display = 'flex';
        // Анімація появи
        modal.style.opacity = '0';
        let opacity = 0;
        const fadeIn = setInterval(() => {
            if (modal) {
                opacity += 0.05;
                modal.style.opacity = opacity.toString();
                if (opacity >= 1)
                    clearInterval(fadeIn);
            }
        }, 20);
    }
});
closeModal === null || closeModal === void 0 ? void 0 : closeModal.addEventListener('click', () => {
    if (modal) {
        // Анімація зникнення
        let opacity = 1;
        const fadeOut = setInterval(() => {
            if (modal) {
                opacity -= 0.05;
                modal.style.opacity = opacity.toString();
                if (opacity <= 0) {
                    modal.style.display = 'none';
                    clearInterval(fadeOut);
                }
            }
        }, 20);
    }
});
// =====================
// Scroll event
// =====================
window.addEventListener('scroll', () => {
    console.log('Сторінка скролиться');
});
const postsContainer = document.querySelector('#posts');
fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response) => response.json())
    .then((data) => {
    if (postsContainer) {
        data.slice(0, 5).forEach((post) => {
            const div = document.createElement('div');
            div.style.border = '1px solid #ccc';
            div.style.padding = '10px';
            div.style.margin = '10px 0';
            div.style.borderRadius = '5px';
            div.innerHTML = `<h3>${post.title}</h3><p>${post.body}</p>`;
            postsContainer.appendChild(div);
        });
    }
})
    .catch((error) => console.error('Помилка при fetch:', error));
// =====================
// Click анімація для header
// =====================
const header = document.querySelector('#header');
header === null || header === void 0 ? void 0 : header.addEventListener('click', () => {
    if (header) {
        header.style.color = header.style.color === 'red' ? 'black' : 'red';
    }
});
