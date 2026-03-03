document.addEventListener('DOMContentLoaded', () => {
    const investInput = document.getElementById('investInput');
    const calcBtn = document.getElementById('calcBtn');
    const investResult = document.getElementById('investResult');
    const totalIncome = document.getElementById('totalIncome');
    const profitValue = document.getElementById('profitValue');
    const multiplier = 2.0695;

    function calculate() {
        const amount = parseFloat(investInput.value);
        if (isNaN(amount) || amount < 0) {
            alert("Пожалуйста, введите корректную сумму");
            return;
        }
        const total = Math.floor(amount * multiplier);
        const profit = total - amount;

        investResult.textContent = `${amount.toLocaleString()} $`;
        totalIncome.textContent = `${total.toLocaleString()} $`;
        profitValue.textContent = `+${profit.toLocaleString()} $`;
    }

    calcBtn.addEventListener('click', calculate);
    investInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') calculate();
    });
});



let labelBlue = document.querySelector('.label.blue');
let labelGrin = document.querySelector('.label.green');
const mediaQuery = window.matchMedia('(min-width: 900px)');

function handleTabletChange(e) {
  if (e.matches && labelBlue && labelGrin) {
    // Получаем актуальную ширину в момент срабатывания условия
    let width = labelBlue.offsetWidth; 
    labelGrin.style.width = (width * 2) + 'px';
    
    console.log('Ширина установлена:', width * 2);
  } else if (labelGrin) {
    // Опционально: сбрасываем ширину, если экран стал меньше 900px
    labelGrin.style.width = ''; 
  }
}

mediaQuery.addEventListener('change', handleTabletChange);
handleTabletChange(mediaQuery);


const modalForm = document.getElementById('modal-form');
const phoneInputCalc = document.getElementById('modal-phone');
const nameInputCalc = modalForm.querySelector('input[name="name"]');
const phoneErrorCalc = modalForm.querySelector('.modal__phone-error');

// 1. Запрет ввода букв и символов в телефон (кроме цифр и +)
phoneInputCalc.addEventListener('input', (e) => {
    // Удаляем всё, что не цифра и не знак +
    e.target.value = e.target.value.replace(/[^\d+]/g, '');
});

// 2. Обработка отправки формы
modalForm.addEventListener('submit', (e) => {
    let isValid = true;

    // Сбрасываем ошибки
    phoneErrorCalc.hidden = true;
    phoneInputCalc.style.borderColor = '';
    nameInputCalc.style.borderColor = '';

    // Проверка имени (на заполненость)
    if (nameInputCalc.value.trim() === '') {
        nameInputCalc.style.borderColor = 'red';
        isValid = false;
    }

    // Проверка телефона (на заполненость и формат)
    // Простейшая проверка: наличие только цифр и + (минимум 7 символов)
    const phoneRegex = /^\+?[\d]{7,15}$/;
    if (!phoneRegex.test(phoneInputCalc.value)) {
        phoneInputCalc.style.borderColor = 'red';
        phoneErrorCalc.hidden = false;
        isValid = false;
    }

    // Если валидация не прошла — отменяем отправку
    if (!isValid) {
        e.preventDefault();
        return;
    }

    // Если всё ок, форма отправится дальше
    console.log('Форма готова к отправке');
});