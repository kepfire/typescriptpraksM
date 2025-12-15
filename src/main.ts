// =====================
// Модальне вікно
// =====================
const modalBtn: HTMLElement | null = document.querySelector('#openModal');
const modal: HTMLElement | null = document.querySelector('#modal');
const closeModal: HTMLElement | null = document.querySelector('#closeModal');

modalBtn?.addEventListener('click', () => {
    if (modal) {
        modal.style.display = 'flex';
        // Анімація появи
        modal.style.opacity = '0';
        let opacity = 0;
        const fadeIn = setInterval(() => {
            if (modal) {
                opacity += 0.05;
                modal.style.opacity = opacity.toString();
                if (opacity >= 1) clearInterval(fadeIn);
            }
        }, 20);
    }
});

closeModal?.addEventListener('click', () => {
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

// =====================
// Fetch даних з JSONPlaceholder
// =====================
interface Post {
    id: number;
    title: string;
    body: string;
}

const postsContainer: HTMLElement | null = document.querySelector('#posts');

fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response) => response.json())
    .then((data: Post[]) => {
        if (postsContainer) {
            data.slice(0, 5).forEach((post: Post) => {
                const div: HTMLDivElement = document.createElement('div');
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
const header: HTMLElement | null = document.querySelector('#header');
header?.addEventListener('click', () => {
    if (header) {
        header.style.color = header.style.color === 'red' ? 'black' : 'red';
    }
});
