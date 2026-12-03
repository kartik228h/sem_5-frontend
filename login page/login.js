const loginForm = document.getElementById('login');
loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    window.location.href = '../instruction_page/instruction.html';
});