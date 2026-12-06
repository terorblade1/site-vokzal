function searchTrain(e) {
  e.preventDefault();
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;
  const date = document.getElementById('date').value;
  alert(`Поиск билетов:\n${from} → ${to}\nДата: ${date}\n\nНайдено 3 рейса (демо).`);
  window.location.href = 'buy.html';
}

function buyTicket(e) {
  e.preventDefault();
  const from = document.getElementById('bFrom').value;
  const to = document.getElementById('bTo').value;
  const date = document.getElementById('bDate').value;
  const type = document.getElementById('bType').options[document.getElementById('bType').selectedIndex].text;
  alert(`Билет оформлен!\n${from} → ${to}\nДата: ${date}\nТип: ${type}\n\nОплата прошла успешно (демо).`);
}

function loginUser(e) {
  e.preventDefault();
  alert('Вход выполнен (демо).');
  window.location.href = 'index.html';
}

function registerUser(e) {
  e.preventDefault();
  alert('Аккаунт создан! Теперь войдите (демо).');
  window.location.href = 'login.html';
}
