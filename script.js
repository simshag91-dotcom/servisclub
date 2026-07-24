const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (burgerBtn && mobileMenu) {
  burgerBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('is-open');
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('is-open');
    });
  });
}

const servicePrices = {
  to: 4500,
  diagnostic: 1500,
  suspension: 6000,
  brakes: 4000,
  engine: 9000,
  ac: 3500
};

let lastCalcData = null;

const calcBtn = document.getElementById('calcBtn');
const sendCalcBtn = document.getElementById('sendCalcBtn');
const calcPrice = document.getElementById('calcPrice');
const calcMessage = document.getElementById('calcMessage');

function showMessage(element, type, text) {
  element.className = 'form-message';
  if (type === 'success') {
    element.classList.add('is-success');
  } else {
    element.classList.add('is-error');
  }
  element.textContent = text;
}

if (calcBtn) {
  calcBtn.addEventListener('click', () => {
    const brand = document.getElementById('calcBrand').value;
    const model = document.getElementById('calcModel').value.trim();
    const service = document.getElementById('calcService').value;
    const urgency = document.getElementById('calcUrgency').value;
    const comment = document.getElementById('calcComment').value.trim();
    const name = document.getElementById('calcName').value.trim();
    const phone = document.getElementById('calcPhone').value.trim();

    if (!brand || !model || !service || !name || !phone) {
      showMessage(calcMessage, 'error', 'Пожалуйста, заполните обязательные поля для расчета.');
      return;
    }

    let price = servicePrices[service] || 0;

    if (brand === 'Hyundai') {
      price += 300;
    }

    if (urgency === 'urgent') {
      price += 1200;
    }

    calcPrice.textContent = price.toLocaleString('ru-RU') + ' ₽';
    sendCalcBtn.disabled = false;

    const serviceNames = {
      to: 'Плановое ТО',
      diagnostic: 'Диагностика',
      suspension: 'Подвеска',
      brakes: 'Тормозная система',
      engine: 'Двигатель',
      ac: 'Кондиционер'
    };

    lastCalcData = {
      name,
      phone,
      brand,
      model,
      service: serviceNames[service] || service,
      urgency: urgency === 'urgent' ? 'Срочно' : 'Стандартно',
      comment: comment || '-',
      price: price.toLocaleString('ru-RU') + ' ₽'
    };

    showMessage(calcMessage, 'success', 'Стоимость рассчитана. Теперь можно отправить заявку.');
  });
}

if (sendCalcBtn) {
  sendCalcBtn.addEventListener('click', () => {
    if (!lastCalcData) {
      showMessage(calcMessage, 'error', 'Сначала выполните расчет.');
      return;
    }

    const subject = encodeURIComponent('Заявка с сайта: сервисный калькулятор');
    const body = encodeURIComponent(
      'Тип заявки: Сервисный калькулятор\n' +
      'Имя: ' + lastCalcData.name + '\n' +
      'Телефон: ' + lastCalcData.phone + '\n' +
      'Марка: ' + lastCalcData.brand + '\n' +
      'Модель: ' + lastCalcData.model + '\n' +
      'Услуга: ' + lastCalcData.service + '\n' +
      'Срочность: ' + lastCalcData.urgency + '\n' +
      'Комментарий: ' + lastCalcData.comment + '\n' +
      'Предварительная стоимость: ' + lastCalcData.price
    );

    showMessage(calcMessage, 'success', 'Сейчас откроется почтовое приложение для отправки расчета.');
    setTimeout(() => {
      window.location.href = 'mailto:info@example.com?subject=' + subject + '&body=' + body;
    }, 400);
  });
}

document.querySelectorAll('.lead-form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();

    const messageBox = form.querySelector('.form-message');
    const name = (form.querySelector('[name="name"]')?.value || '').trim();
    const phone = (form.querySelector('[name="phone"]')?.value || '').trim();
    const formType = form.dataset.formType || 'Заявка';

    if (!name || !phone) {
      showMessage(messageBox, 'error', 'Пожалуйста, заполните имя и телефон.');
      return;
    }

    const formData = new FormData(form);
    let bodyText = 'Тип заявки: ' + formType + '\n';

    for (const [key, value] of formData.entries()) {
      bodyText += key + ': ' + value + '\n';
    }

    const subject = encodeURIComponent('Заявка с сайта: ' + formType);
    const body = encodeURIComponent(bodyText);

    showMessage(messageBox, 'success', 'Спасибо! Сейчас откроется почтовое приложение для отправки заявки.');

    setTimeout(() => {
      window.location.href = 'mailto:info@example.com?subject=' + subject + '&body=' + body;
    }, 400);
  });
});