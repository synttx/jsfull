const form = document.getElementById('registerForm');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const terms = document.getElementById('terms');
const successBanner = document.getElementById('successBanner');

const setError = (element, message) => {
  const parent = element.parentElement;
  let errorEl;
  if (element.type === 'checkbox') {
    errorEl = document.getElementById('termsError');
  } else {
    errorEl = document.getElementById(`${element.id}Error`);
    parent.classList.add('error');
  }
  errorEl.textContent = message;
};

const clearError = (element) => {
  const parent = element.parentElement;
  let errorEl;
  if (element.type === 'checkbox') {
    errorEl = document.getElementById('termsError');
  } else {
    errorEl = document.getElementById(`${element.id}Error`);
    parent.classList.remove('error');
  }
  errorEl.textContent = '';
};

const validateEmail = (val) => {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return re.test(String(val).toLowerCase());
};

const validateForm = () => {
  let isValid = true;

  if (username.value.trim().length < 3) {
    setError(username, 'Ім\'я користувача має містити щонайменше 3 символи');
    isValid = false;
  } else {
    clearError(username);
  }

  if (!validateEmail(email.value.trim())) {
    setError(email, 'Введіть коректну електронну адресу');
    isValid = false;
  } else {
    clearError(email);
  }

  if (password.value.length < 6) {
    setError(password, 'Пароль має бути не менше 6 символів');
    isValid = false;
  } else {
    clearError(password);
  }

  if (confirmPassword.value !== password.value || !confirmPassword.value) {
    setError(confirmPassword, 'Паролі не співпадають');
    isValid = false;
  } else {
    clearError(confirmPassword);
  }

  if (!terms.checked) {
    setError(terms, 'Ви повинні погодитися з правилами та умовами');
    isValid = false;
  } else {
    clearError(terms);
  }

  return isValid;
};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  successBanner.style.display = 'none';

  if (validateForm()) {
    successBanner.style.display = 'block';
    form.reset();
    [username, email, password, confirmPassword].forEach(el => clearError(el));
  }
});

[username, email, password, confirmPassword].forEach(input => {
  input.addEventListener('input', () => {
    if (input.parentElement.classList.contains('error')) {
      validateForm();
    }
  });
});

terms.addEventListener('change', () => {
  if (terms.checked) {
    clearError(terms);
  }
});
