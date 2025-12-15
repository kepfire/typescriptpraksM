// Примітивні типи
const modalBtn: HTMLElement | null = document.querySelector('#openModal');
const modal: HTMLElement | null = document.querySelector('#modal');
const closeModal: HTMLElement | null = document.querySelector('#closeModal');

// Відкриття модального вікна
modalBtn?.addEventListener('click', () => {
    if(modal) modal.style.display = 'block';
});

// Закриття модального вікна
closeModal?.addEventListener('click', () => {
    if(modal) modal.style.display = 'none';
});

// Scroll event
window.addEventListener('scroll', () => {
    const scrollY: number = window.scrollY;
    console.log(`Scroll: ${scrollY}px`);
});

// Fetch data і відображення
const dataContainer: HTMLElement | null = document.querySelector('#data');

fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response: Response) => response.json())
    .then((data: any[]) => {
        if(dataContainer) {
            data.slice(0, 5).forEach((post: any) => {
                const div: HTMLDivElement = document.createElement('div');
                div.innerHTML = `<h3>${post.title}</h3><p>${post.body}</p>`;
                dataContainer.appendChild(div);
            });
        }
    })
    .catch((err: any) => console.error(err));
