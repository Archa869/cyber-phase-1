// Toggle images
const toggleBtn = document.getElementById('toggleBtn');
const productsSection = document.getElementById('productsSection');

toggleBtn.addEventListener('click', () => {
  if (productsSection.style.display === 'none') {
    productsSection.style.display = 'grid';
    toggleBtn.textContent = 'Hide Images';
  } else {
    productsSection.style.display = 'none';
    toggleBtn.textContent = 'Show Images';
  }
});

// Basic login simulation
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');

loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  if(username === 'user' && password === '1234') {
    loginMessage.style.color = 'green';
    loginMessage.textContent = 'Login successful!';
  } else {
    loginMessage.style.color = 'red';
    loginMessage.textContent = 'Invalid username or password.';
  }
});
