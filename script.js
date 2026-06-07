const RSVP_ENDPOINT = "";

const translations = {
  kk: {
    photo: "Фото",
    greeting:
      "Жақын жандар,<br>ата-анамыз, туыстарымыз,<br>достарымыз және әріптестеріміз!<br>Осы қуанышты күнді<br>сіздермен бірге өткізгіміз келеді.",
    invitation:
      '<span class="lead">Біз үшін</span><br><span class="script-name">Мади</span><br>мен<br><span class="script-name">Ризаельдің</span><br><br>жаңа өмірге қадам басатын<br>ерекше сәтіне куә болыңыз!',
    hosts: "<span>Қуаныш иелері</span><br>Мади - Ризаель",
    dateLabel: "күн мен уақыт",
    weekday: "дүйсенбі",
    month: "тамыз",
    venueLabel: "кездесу орны",
    venueTitle: "Ресторан нақтылануда",
    venueText: "Астана қ., орны кейін хабарланады",
    mapLater: "Карта кейін",
    programLabel: "кеш жоспары",
    programWelcome: "Қонақтарды қарсы алу",
    programWelcomeText: "Жылы кездесу, естелік суреттер",
    programCeremony: "Салтанатты бөлім",
    programParty: "Мерекелік кеш",
    noticeLabel: "өтініш",
    noticeText: "Кештің әр сәтін бірге бастау үшін уақытында келулеріңізді өтінеміз",
    dressLabel: "дресс-код",
    dressText: "Кештің нәзік атмосферасын қолдау үшін ашық, табиғи реңктерді таңдасаңыз қуаныштымыз",
    dressMen: "ақ жейде",
    dressWomen: "бір түсті көйлек",
    rsvpLabel: "жауабыңыз",
    rsvpTitle: "Келетініңізді<br>алдын ала<br>білдіріңіз",
    nameLabel: "Аты-жөніңіз",
    nameHint: "Жұбыңызбен келсеңіз, екі есімді бірге көрсетіңіз",
    attendanceLegend: "Қатысу",
    yesOption: "Қуана келемін",
    noOption: "Бұл жолы келе алмаймын",
    submitButton: "Жіберу",
    sendingButton: "Жіберілуде...",
    sentButton: "Жіберілді",
    retryButton: "Қайталап жіберу",
    successText: "Рахмет! Жауабыңыз сақталды",
    title: "Мади & Ризаель - Үйлену той",
    description: "Мади мен Ризаельдің үйлену тойына шақыру - 10.08.2026",
  },
  ru: {
    photo: "Фото",
    greeting:
      "Дорогие родные,<br>близкие друзья<br>и любимые коллеги!<br>Мы будем счастливы разделить<br>этот день вместе с вами.",
    invitation:
      '<span class="lead">Приглашаем вас</span><br>на тёплый вечер<br>в честь свадьбы<br><span class="script-name">Мади</span><br>и<br><span class="script-name">Ризаель</span>',
    hosts: "<span>Виновники торжества</span><br>Мади - Ризаель",
    dateLabel: "дата и время",
    weekday: "понедельник",
    month: "август",
    venueLabel: "место встречи",
    venueTitle: "Ресторан уточняется",
    venueText: "г. Астана, адрес сообщим позже",
    mapLater: "Карта позже",
    programLabel: "план вечера",
    programWelcome: "Встреча гостей",
    programWelcomeText: "Тёплая встреча и памятные фото",
    programCeremony: "Торжественная часть",
    programParty: "Праздничный вечер",
    noticeLabel: "просьба",
    noticeText: "Пожалуйста, приходите вовремя, чтобы мы начали вечер вместе",
    dressLabel: "дресс-код",
    dressText: "Будем рады, если вы поддержите нежную атмосферу вечера светлыми натуральными оттенками",
    dressMen: "светлая рубашка",
    dressWomen: "однотонное платье",
    rsvpLabel: "ваш ответ",
    rsvpTitle: "Подтвердите<br>своё присутствие<br>заранее",
    nameLabel: "Ваше имя",
    nameHint: "Если будете с парой, укажите оба имени",
    attendanceLegend: "Участие",
    yesOption: "С радостью приду",
    noOption: "В этот раз не смогу",
    submitButton: "Отправить",
    sendingButton: "Отправляем...",
    sentButton: "Отправлено",
    retryButton: "Отправить ещё раз",
    successText: "Спасибо! Ваш ответ сохранён",
    title: "Мади & Ризаель - Свадьба",
    description: "Приглашение на свадьбу Мади и Ризаель - 10.08.2026",
  },
};

let currentLang = localStorage.getItem("wedding-language") || "kk";

function setLanguage(lang) {
  currentLang = translations[lang] ? lang : "kk";
  const copy = translations[currentLang];

  document.documentElement.lang = currentLang;
  document.title = copy.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", copy.description);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = copy[key] || "";
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;
    element.innerHTML = copy[key] || "";
  });

  document.querySelectorAll("[data-lang-switch]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.langSwitch === currentLang);
  });

  localStorage.setItem("wedding-language", currentLang);
}

document.querySelectorAll("[data-lang-switch]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.langSwitch));
});

setLanguage(currentLang);

const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    rootMargin: "0px 0px -12% 0px",
    threshold: 0.12,
  },
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 70, 420)}ms`;
  observer.observe(item);
});

const form = document.getElementById("rsvpForm");
const successMessage = document.getElementById("successMessage");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const copy = translations[currentLang];
    const button = form.querySelector("button");
    const formData = new FormData(form);
    const answer = {
      name: formData.get("name"),
      attendance: formData.get("attendance"),
      language: currentLang,
      submittedAt: new Date().toISOString(),
      page: window.location.href,
      userAgent: navigator.userAgent,
    };

    if (button) {
      button.disabled = true;
      button.textContent = copy.sendingButton;
    }

    try {
      if (RSVP_ENDPOINT) {
        await fetch(RSVP_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify(answer),
        });
      } else {
        localStorage.setItem("wedding-rsvp", JSON.stringify(answer));
      }

      form.querySelectorAll("input").forEach((control) => {
        control.disabled = true;
      });

      if (button) {
        button.textContent = copy.sentButton;
      }

      successMessage.hidden = false;
      successMessage.classList.add("is-visible");
    } catch (error) {
      if (button) {
        button.disabled = false;
        button.textContent = copy.retryButton;
      }
      console.error("RSVP submit failed", error);
    }
  });
}
