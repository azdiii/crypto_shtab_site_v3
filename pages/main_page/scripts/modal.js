import { API_SERVER } from './config.js';

const countryData = {
  355: { name: "Albania", iso: "al", min: 12, max: 12 },
  376: { name: "Andorra", iso: "ad", min: 9, max: 9 },
  43: { name: "Austria", iso: "at", min: 11, max: 13 },
  994: { name: "Azerbaijan", iso: "az", min: 12, max: 12 },
  374: { name: "Armenia", iso: "am", min: 11, max: 11 },
  375: { name: "Belarus", iso: "by", min: 12, max: 12 },
  32: { name: "Belgium", iso: "be", min: 10, max: 11 },
  387: { name: "Bosnia and Herzegovina", iso: "ba", min: 11, max: 11 },
  359: { name: "Bulgaria", iso: "bg", min: 11, max: 12 },
  385: { name: "Croatia", iso: "hr", min: 11, max: 12 },
  357: { name: "Cyprus", iso: "cy", min: 11, max: 11 },
  420: { name: "Czech Republic", iso: "cz", min: 12, max: 12 },
  45: { name: "Denmark", iso: "dk", min: 10, max: 10 },
  372: { name: "Estonia", iso: "ee", min: 11, max: 11 },
  358: { name: "Finland", iso: "fi", min: 10, max: 12 },
  33: { name: "France", iso: "fr", min: 11, max: 11 },
  995: { name: "Georgia", iso: "ge", min: 12, max: 12 },
  49: { name: "Germany", iso: "de", min: 10, max: 13 },
  30: { name: "Greece", iso: "gr", min: 12, max: 12 },
  36: { name: "Hungary", iso: "hu", min: 11, max: 11 },
  354: { name: "Iceland", iso: "is", min: 10, max: 10 },
  353: { name: "Ireland", iso: "ie", min: 10, max: 12 },
  39: { name: "Italy", iso: "it", min: 11, max: 13 },

  7: { name: "Russia/Kazakhstan", iso: "ru", min: 11, max: 11 },

  996: { name: "Kyrgyzstan", iso: "kg", min: 12, max: 12 },
  371: { name: "Latvia", iso: "lv", min: 11, max: 11 },
  423: { name: "Liechtenstein", iso: "li", min: 11, max: 11 },
  370: { name: "Lithuania", iso: "lt", min: 11, max: 11 },
  352: { name: "Luxembourg", iso: "lu", min: 11, max: 12 },
  356: { name: "Malta", iso: "mt", min: 11, max: 11 },
  373: { name: "Moldova", iso: "md", min: 11, max: 11 },
  377: { name: "Monaco", iso: "mc", min: 11, max: 12 },
  382: { name: "Montenegro", iso: "me", min: 11, max: 11 },
  31: { name: "Netherlands", iso: "nl", min: 11, max: 11 },
  389: { name: "North Macedonia", iso: "mk", min: 11, max: 11 },
  47: { name: "Norway", iso: "no", min: 10, max: 10 },
  48: { name: "Poland", iso: "pl", min: 11, max: 11 },
  351: { name: "Portugal", iso: "pt", min: 12, max: 12 },
  40: { name: "Romania", iso: "ro", min: 11, max: 11 },
  378: { name: "San Marino", iso: "sm", min: 11, max: 12 },
  381: { name: "Serbia", iso: "rs", min: 11, max: 12 },
  421: { name: "Slovakia", iso: "sk", min: 12, max: 12 },
  386: { name: "Slovenia", iso: "si", min: 11, max: 11 },
  34: { name: "Spain", iso: "es", min: 11, max: 11 },
  46: { name: "Sweden", iso: "se", min: 11, max: 12 },
  41: { name: "Switzerland", iso: "ch", min: 11, max: 11 },
  992: { name: "Tajikistan", iso: "tj", min: 12, max: 12 },
  993: { name: "Turkmenistan", iso: "tm", min: 11, max: 11 },
  380: { name: "Ukraine", iso: "ua", min: 12, max: 12 },
  44: { name: "United Kingdom", iso: "gb", min: 12, max: 13 },
  998: { name: "Uzbekistan", iso: "uz", min: 12, max: 12 },
  379: { name: "Vatican", iso: "va", min: 11, max: 12 },
};

function detectCountry(digits) {
  if (digits.startsWith("7")) {
    const second = digits[1];
    if (["0", "4", "5", "6", "7"].includes(second)) {
      return { name: "Kazakhstan", iso: "kz", max: 11 };
    }
    return { name: "Russia", iso: "ru", max: 11 };
  }
  const sorted = Object.keys(countryData).sort((a, b) => b.length - a.length);
  for (let code of sorted) {
    if (digits.startsWith(code)) {
      return countryData[code];
    }
  }
  return null;
}

// ==================== MODAL LOGIC ====================

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modal");
  const openButtons = document.querySelectorAll(".button-request");
  const closeButton = document.querySelector(".close-btn");

  const openModal = (e) => {
    e.preventDefault();
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.style.display = "none";
    document.body.style.overflow = "";
  };
  openButtons.forEach((btn) => btn.addEventListener("click", openModal));
  closeButton.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.style.display === "flex") {
      closeModal();
    }
  });
});

// ==================== DOM ELEMENTS ====================

const form = document.getElementById("modal-form");
const modalInput = document.getElementById("modal-phone");
const flag = document.getElementById("phone-flag");
const error_modal = document.querySelector(".modal__phone-error");

const modalFormBlock = document.querySelector(".modal-form");
const modalResultBlock = document.querySelector(".modal-result");
const nameInput = document.getElementById("name");
const telegramInput = document.getElementById("telegram");

// ==================== PHONE INPUT LOGIC (Только форматирование) ====================
modalInput.addEventListener("input", function () {
    let digits = this.value.replace(/\D/g, "");
    if (digits.length > 0) {
        this.value = "+" + digits;
    }
    const country = detectCountry(digits);
    if (country) {
        flag.className = `fi fi-${country.iso} phone-flag`;
        flag.style.display = "inline-block";
        error_modal.hidden = true; 
        if (digits.length > country.max) {
            this.value = "+" + digits.slice(0, country.max);
        }
    } else {
        flag.style.display = "none";
        if (digits.length >= 5) {
            this.value = "+" + digits.slice(0, 5);
            error_modal.textContent = "Введите корректный код страны";
            error_modal.hidden = false;
            return;
        } else {
            error_modal.hidden = true;
        }
    }
    nameInput.style.borderColor = "";
});
// ==================== SUBMIT LOGIC (Вся валидация здесь) ====================
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const nameValue = nameInput.value.trim();
  const digits = modalInput.value.replace(/\D/g, "");
  const country = detectCountry(digits);

  if (!nameValue) {
    nameInput.focus();
    nameInput.style.borderColor = "red";
    return;
  }

  if (!country) {
    error_modal.textContent = "Введите корректный код страны";
    error_modal.hidden = false;
    return;
  }

  if (digits.length < country.min || digits.length > country.max) {
    error_modal.textContent = "Введите корректный номер телефона";
    error_modal.hidden = false;
    return;
  }

  error_modal.hidden = true;

  const formData = new FormData();
  formData.append("phone", modalInput.value);
  formData.append("name", nameValue);

  if (telegramInput?.value.trim()) {
    formData.append("telegram", telegramInput.value.trim());
  }

  if (typeof data !== "undefined") {
    formData.append("clientData", JSON.stringify(data));
  }

  try {
    console.log('123')
    const response = await fetch(`${API_SERVER}/bot/send`, {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      modalFormBlock.style.display = "none";
      modalResultBlock.style.display = "flex";
    } else {
      alert("Ошибка сервера. Попробуйте позже.");
    }
  } catch (err) {
    console.error("Сетевая ошибка:", err);
    alert("Проверьте соединение с интернетом.");
  }
});
