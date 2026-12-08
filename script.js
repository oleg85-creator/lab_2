const VARIANT = 19; // номер у журналі групи

// 1. Інформація про ОС та браузер -> localStorage -> футер
const info = {
  userAgent: navigator.userAgent,
  platform: navigator.platform,
  language: navigator.language,
  vendor: navigator.vendor,
  cookiesEnabled: navigator.cookieEnabled,
  online: navigator.onLine,
  cpuCores: navigator.hardwareConcurrency,
  screen: `${screen.width}x${screen.height}`,
};
localStorage.setItem('systemInfo', JSON.stringify(info));

const list = document.getElementById('system-info');
for (let i = 0; i < localStorage.length; i++) {
  const key = localStorage.key(i);
  const li = document.createElement('li');
  li.textContent = `${key}: ${localStorage.getItem(key)}`;
  list.append(li);
}

// 2. Коментарі з сервера
async function loadReviews() {
  const box = document.getElementById('reviews-list');
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
    if (!response.ok) throw new Error(response.status);
    const comments = await response.json();
    box.textContent = '';
    comments.forEach((c) => {
      const article = document.createElement('article');
      article.className = 'job';
      const title = document.createElement('h3');
      title.textContent = c.name;
      const email = document.createElement('p');
      email.className = 'meta';
      email.textContent = c.email;
      const body = document.createElement('p');
      body.textContent = c.body;
      article.append(title, email, body);
      box.append(article);
    });
  } catch (error) {
    box.textContent = 'Не вдалося завантажити відгуки. Оновіть сторінку.';
    console.error(error);
  }
}
loadReviews();

// 3. Модальне вікно через 1 хвилину
const dialog = document.getElementById('feedback');
setTimeout(() => dialog.showModal(), 60000);
document.getElementById('close-feedback').addEventListener('click', () => dialog.close());

// 4. Тема: автоматично за часом + ручний перемикач
const hour = new Date().getHours();
document.body.classList.toggle('dark', hour < 7 || hour >= 21);
document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
