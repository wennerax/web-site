// Обработка кнопки входа/регистрации
const authBtn = document.getElementById('authBtn');
const authModal = document.getElementById('authModal');
const registerFormModal = document.getElementById('registerForm');
const loginFormModal = document.getElementById('loginForm');

authBtn.onclick = () => {
  authModal.classList.remove('hidden');
};
document.querySelectorAll('.close-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.modal').forEach(mod => mod.classList.add('hidden'));
  };
});

// Переход к регистрации
document.getElementById('registerBtn').onclick = () => {
  authModal.classList.add('hidden');
  registerFormModal.classList.remove('hidden');
};
// Переход к входу
document.getElementById('loginBtn').onclick = () => {
  authModal.classList.add('hidden');
  loginFormModal.classList.remove('hidden');
};

// Регистрация
document.getElementById('regForm').onsubmit = (e) => {
  e.preventDefault();
  const nickname = document.getElementById('regNickname').value;
  const email = document.getElementById('regEmail').value;
  // сохраняем в localStorage
  localStorage.setItem('user', JSON.stringify({nickname, email}));
  alert('Регистрация прошла успешно');
  document.querySelectorAll('.modal').forEach(mod => mod.classList.add('hidden'));
  authBtn.textContent = `Привет, ${nickname}`;
};
// Вход
document.getElementById('loginFormInner').onsubmit = (e) => {
  e.preventDefault();
  const nickname = document.getElementById('loginNickname').value;
  const userData = JSON.parse(localStorage.getItem('user'));
  if (userData && userData.nickname === nickname) {
    alert('Вход успешен');
    document.querySelectorAll('.modal').forEach(mod => mod.classList.add('hidden'));
    authBtn.textContent = `Привет, ${nickname}`;
  } else {
    alert('Пользователь не найден или неправильный никнейм');
  }
};

// Покупка товара
const buyButtons = document.querySelectorAll('.product-card');
buyButtons.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    const product = productsData[index];
    document.getElementById('productName').textContent = product.name;
    document.getElementById('purchaseForm').dataset.productIndex = index;
    document.getElementById('purchaseModal').classList.remove('hidden');
  });
});

// Обработка оформления заказа
document.getElementById('purchaseForm').onsubmit = (e) => {
  e.preventDefault();
  const nickname = document.getElementById('playerNickname').value;
  const email = document.getElementById('playerEmail').value;
  const productIndex = e.target.dataset.productIndex;
  const product = productsData[productIndex];

  // Проверка авторизации
  let user = JSON.parse(localStorage.getItem('user'));
  if (!user) {
    alert('Пожалуйста, зарегистрируйтесь или войдите чтобы продолжить.');
    return;
  }
  // Сохраняем заказ
  const order = {
    user: user.nickname,
    email: email,
    product: product.name,
    date: new Date().toLocaleString()
  };
  let orders = JSON.parse(localStorage.getItem('orders')) || [];
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));

  alert('Для завершения оплаты выберите способ в следующем окне.');

  // Открываем выбор способов оплаты
  document.getElementById('paymentMethods').classList.remove('hidden');
  document.getElementById('purchaseModal').classList.add('hidden');
};

// Обработка выбора способа оплаты
document.querySelectorAll('.payment-logos img').forEach(img => {
  img.onclick = () => {
    const method = img.dataset.method;
    alert(`Оплата через ${method} успешно завершена! Чек отправлен на ${JSON.parse(localStorage.getItem('user')).email}`);
    document.getElementById('paymentMethods').classList.add('hidden');
  };
});