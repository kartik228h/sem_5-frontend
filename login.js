const loginForm = document.getElementById('login');
const formMessage = document.getElementById('form-message');

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formMessage.textContent = 'The sign-in screen is ready, but authentication is not connected yet.';
    formMessage.classList.add('is-visible');
});