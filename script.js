const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (burgerBtn && mobileMenu) {
  burgerBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('is-open');
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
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

const serviceNames = {
  to: 'Плановое ТО',
  diagnostic: 'Диагностика',
  suspension: 'Подвеска',
  brakes: 'Тормозная система',
  engine: 'Двигатель',
  ac: 'Кондиционер'
};

const GOOGLE_FORM_CONFIG = {
  action: 'https://docs.google.com/forms/u/0/d/e/1FAIpQLSdysW8LY8LZY-Zq0x2axVE316V9sHlkS9p68i6AI0OJSUz4pA/formResponse',
  fields: {
    formType: 'entry.140569095',
    name: 'entry.1599864624',
    phone: 'entry.593362620',
    brand: 'entry.1486301937',
    model: 'entry.1300158176',
    service: 'entry.935372917',
    urgency: 'entry.319093083',
    date: 'entry.1023302291',
    time: 'entry.1318563735',
    message: 'entry.763964621',
    price: 'entry.1745804357'
  }
};

function showMessage(element, type, text) {
  if (!element) return;
  element.className = 'form-message';
  element.classList.add(type === 'success' ? 'is-success' : 'is-error');
  element.textContent = text;
}

function appendField(formData, entryName, value) {
  if (!entryName) return;
  formData.append(entryName, value || '');
}

function buildGoogleFormData(formType, data) {
  const formData = new FormData();

  appendField(formData, GOOGLE_FORM_CONFIG.fields.formType, formType);
  appendField(formData, GOOGLE_FORM_CONFIG.fields.name, data.name);
  appendField(formData, GOOGLE_FORM_CONFIG.fields.phone, data.phone);
  appendField(formData, GOOGLE_FORM_CONFIG.fields.brand, data.brand);
  appendField(formData, GOOGLE_FORM_CONFIG.fields.model, data.model);
  appendField(formData, GOOGLE_FORM_CONFIG.fields.service, data.service);
  appendField(formData, GOOGLE_FORM_CONFIG.fields.urgency, data.urgency);
  appendField(formData, GOOGLE_FORM_CONFIG.fields.date, data.date);
  appendField(formData, GOOGLE_FORM_CONFIG.fields.time, data.time);
  appendField(formData, GOOGLE_FORM_CONFIG.fields.message, data.message);
  appendField(formData, GOOGLE_FORM_CONFIG.fields.price, data.price);

  return formData;
}

async function sendToGoogleForm(formType, data, messageBox, formElement) {
  try {
    const formData = buildGoogleFormData(formType, data);

    await fetch(GOOGLE_FORM_CONFIG.action, {
      method: 'POST',
      mode: 'no-cors',
      body: formData
    });

    if (formElement) {
      formElement.reset();
    }

    showMessage(messageBox, 'success', 'Спасибо! Заявка отправлена. Мы свяжемся с вами.');
    return true;
  } catch (error) {
    showMessage(messageBox, 'error', 'Не удалось отправить форму. Попробуйте позже.');
    return false;
  }
}

const calcBtn = document.getElementById('calcBtn');
const sendCalcBtn = document.getElementById('sendCalcBtn');
const calcPrice = document.getElementById('calcPrice');
const calcMessage = document.getElementById('calcMessage');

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

    document.getElementById('hiddenCalcName').value = name;
    document.getElementById('hiddenCalcPhone').value = phone;
    document.getElementById('hiddenCalcBrand').value = brand;
    document.getElementById('hiddenCalcModel').value = model;
    document.getElementById('hiddenCalcService').value = serviceNames[service] || service;
    document.getElementById('hiddenCalcUrgency').value = urgency === 'urgent' ? 'Срочно' : 'Стандартно';
    document.getElementById('hiddenCalcComment').value = comment;
    document.getElementById('hiddenCalcPrice').value = price.toLocaleString('ru-RU') + ' ₽';

    if (sendCalcBtn) {
      sendCalcBtn.disabled = false;
    }

    showMessage(calcMessage, 'success', 'Стоимость рассчитана. Теперь можно отправить расчет.');
  });
}

document.querySelectorAll('.site-form').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const messageBox = form.querySelector('.form-message');
    const formType = form.dataset.formType || 'Заявка';

    if (form.classList.contains('calc-send-form')) {
      const data = {
        name: document.getElementById('hiddenCalcName').value.trim(),
        phone: document.getElementById('hiddenCalcPhone').value.trim(),
        brand: document.getElementById('hiddenCalcBrand').value.trim(),
        model: document.getElementById('hiddenCalcModel').value.trim(),
        service: document.getElementById('hiddenCalcService').value.trim(),
        urgency: document.getElementById('hiddenCalcUrgency').value.trim(),
        message: document.getElementById('hiddenCalcComment').value.trim(),
        price: document.getElementById('hiddenCalcPrice').value.trim()
      };

      if (!data.name || !data.phone || !data.brand || !data.model || !data.service) {
        showMessage(messageBox, 'error', 'Сначала выполните расчет.');
        return;
      }

      const sent = await sendToGoogleForm(formType, data, messageBox, form);

      if (sent) {
        if (sendCalcBtn) {
          sendCalcBtn.disabled = true;
        }

        if (calcPrice) {
          calcPrice.textContent = '—';
        }
      }

      return;
    }

    const formData = new FormData(form);
    const data = {};

    formData.forEach((value, key) => {
      data[key] = value.toString().trim();
    });

    if (!data.name || !data.phone) {
      showMessage(messageBox, 'error', 'Пожалуйста, заполните имя и телефон.');
      return;
    }

    if (!data.service && formType === 'Заявка с первого экрана') {
      data.service = 'Консультация / заявка';
    }

    if (!data.service && formType === 'Онлайн-запись') {
      data.service = 'Онлайн-запись';
    }

    if (!data.service && formType === 'Контактная форма') {
      data.service = 'Контактная форма';
    }

    await sendToGoogleForm(formType, data, messageBox, form);
  });
});
