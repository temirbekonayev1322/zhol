// Данные о местах. Чтобы изменить тексты сайта, правь этот список.
// season: 2 = лучшее время, 1 = можно, 0 = лучше выбрать другой месяц (с января по декабрь)
const PLACES = [
  {
    id: 'charyn',
    photo: {
      src: 'img/charyn.jpg',
      alt: 'Красные скалы Чарынского каньона и тропа на его дне',
      author: 'Bgag',
      license: 'CC0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Charyn_Canyon,_Kazakhstan_04.jpg',
    },
    name: 'Чарынский каньон',
    short: 'Чарын',
    lead: 'Красные башни Долины замков, между которыми можно пройти пешком до самой реки.',
    text: 'Река и ветер вырезали в осадочных породах каньон длиной 154 км. Самая известная его часть, Долина замков, тянется примерно на 2 км: скалы здесь похожи на крепостные стены.',
    facts: [['Как далеко', '195 км от Алматы'], ['В дороге', '3–3,5 часа на машине'], ['Высота скал', '150–300 м']],
    tip: 'Возьми воду, головной убор и крем от солнца: тени в каньоне мало.',
    season: [1, 1, 1, 2, 2, 1, 0, 0, 2, 2, 1, 1],
  },
  {
    id: 'kolsai',
    photo: {
      src: 'img/kolsai.jpg',
      alt: 'Озеро Каинды: стволы затопленных елей в бирюзовой воде',
      author: 'Anna Powaska',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Lake_Kaindy,_Kazakhstan.jpg',
    },
    name: 'Озёра Кольсай и Каинды',
    short: 'Кольсай',
    lead: 'Горные озёра среди елей и затопленный лес, стволы которого торчат прямо из воды.',
    text: 'Три озера Кольсай лежат в одном ущелье, одно выше другого: на 1818, 2252 и 2850 м. Рядом находится Каинды: оно появилось после землетрясения, и стволы затопленных елей до сих пор стоят в воде.',
    facts: [['Как далеко', 'около 300 км от Алматы'], ['Нижнее озеро', '1818 м над уровнем моря'], ['Глубина', 'до 80 м']],
    tip: 'Даже летом бери тёплую куртку: вечером в горах холодно.',
    season: [0, 0, 0, 0, 1, 2, 2, 2, 2, 1, 0, 0],
  },
  {
    id: 'bozzhyra',
    photo: {
      src: 'img/bozzhyra.jpg',
      alt: 'Белые скалы урочища Бозжыра посреди пустыни',
      author: 'Sergio Agostinelli',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Bozzhyra_Valley_in_Karakiya,_Mangystau,_Kazakhstan_(May_2024).jpg',
    },
    name: 'Урочище Бозжыра',
    short: 'Бозжыра',
    lead: 'Белые каменные клыки посреди пустыни, на месте древнего моря.',
    text: 'Бозжыра находится в Мангистау. Когда-то здесь было морское дно, а потом ветер и дожди выточили из мягкой породы острые белые пики. Смотреть на них лучше на рассвете и закате.',
    facts: [['Как далеко', '270 км от Актау'], ['Транспорт', 'нужен внедорожник'], ['Сколько дней', '3–5 на весь Мангистау']],
    tip: 'Поезжай с местным водителем и заранее узнай про разрешение на въезд.',
    season: [0, 0, 1, 2, 2, 0, 0, 0, 2, 2, 1, 0],
  },
  {
    id: 'turkestan',
    photo: {
      src: 'img/turkestan.jpg',
      alt: 'Мавзолей Ходжи Ахмеда Ясави с бирюзовым куполом',
      author: 'Petar Milošević',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:Mausoleum_of_Khoja_Ahmed_Yasawi_in_Hazrat-e_Turkestan,_Kazakhstan.jpg',
    },
    name: 'Туркестан',
    short: 'Туркестан',
    lead: 'Бирюзовый купол мавзолея Ходжи Ахмеда Ясави и шесть веков истории.',
    text: 'Мавзолей строили при Тамерлане, с 1389 по 1405 год, и так и не закончили. Это одна из крупнейших и лучше всего сохранившихся построек той эпохи, она входит в список Всемирного наследия ЮНЕСКО.',
    facts: [['Построен', '1389–1405'], ['Размер', '46,5 × 65,5 м'], ['Статус', 'наследие ЮНЕСКО']],
    tip: 'Это святое место: выбирай закрытую одежду и говори внутри тише.',
    season: [0, 0, 1, 2, 2, 0, 0, 0, 2, 2, 1, 0],
  },
];

const MONTHS = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
const SEASON_TEXT = ['лучше выбрать другой месяц', 'можно ехать', 'лучшее время'];
const $ = (id) => document.getElementById(id);

// Склонение: 1 день, 2 дня, 5 дней
function daysWord(n) {
  if (n % 10 === 1 && n % 100 !== 11) return 'день';
  if ([2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)) return 'дня';
  return 'дней';
}

/* ---------- Главный экран ---------- */
let current = PLACES[0];

function showPlace(place) {
  current = place;
  document.body.dataset.place = place.id; // от этого атрибута зависят все цвета в style.css
  showPhoto(place);
  $('hero-name').textContent = place.name;
  $('hero-lead').textContent = place.lead;
  document.querySelectorAll('#switcher button').forEach((button) => {
    button.setAttribute('aria-pressed', button.dataset.id === place.id);
  });
  updateHeroButton();
}

// Новое фото поднимается снизу поверх старого, потом старое удаляется
function showPhoto(place) {
  const scene = $('scene');
  const image = new Image();
  image.src = place.photo.src;
  image.alt = '';
  image.addEventListener('animationend', () => {
    while (scene.firstElementChild !== image) scene.firstElementChild.remove();
  });
  scene.append(image);
}

function updateHeroButton() {
  $('hero-add').textContent = plan[current.id] ? 'Уже в поездке, открыть план' : 'Добавить в поездку';
}

PLACES.forEach((place) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.id = place.id;
  button.textContent = place.short;
  button.addEventListener('click', () => showPlace(place));
  $('switcher').append(button);
});

$('hero-add').addEventListener('click', () => {
  if (plan[current.id]) {
    $('plan').scrollIntoView();
  } else {
    setDays(current.id, 1);
  }
});

// Фото слегка сдвигается за курсором
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelector('.hero').addEventListener('pointermove', (event) => {
  if (calm.matches || event.pointerType !== 'mouse') return;
  $('scene').style.setProperty('--shift', (event.clientX / window.innerWidth - 0.5).toFixed(3));
});

/* ---------- Места ---------- */
$('place-list').innerHTML = PLACES.map((place) => `
  <article class="place" data-place="${place.id}">
    <img class="place-picture" src="${place.photo.src}" alt="${place.photo.alt}" loading="lazy">
    <div>
      <h3>${place.name}</h3>
      <p>${place.text}</p>
      <dl>${place.facts.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>
      <details><summary>Что взять и учесть</summary><p>${place.tip}</p></details>
    </div>
  </article>`).join('');

/* ---------- Когда ехать ---------- */
function showMonth() {
  const month = Number($('month').value);
  $('month-name').textContent = MONTHS[month];
  $('month').setAttribute('aria-valuetext', MONTHS[month]);
  $('season-list').innerHTML = PLACES.map((place) => {
    const level = place.season[month];
    return `<li data-level="${level}"><span>${place.short}</span><span>${SEASON_TEXT[level]}</span></li>`;
  }).join('');
}
$('month').value = new Date().getMonth();
$('month').addEventListener('input', showMonth);

/* ---------- Собрать поездку ---------- */
// План хранится в браузере и не пропадает после перезагрузки страницы
let plan = {};
try {
  plan = JSON.parse(localStorage.getItem('zhol-plan')) || {};
} catch (error) {
  plan = {};
}

function setDays(id, days) {
  plan[id] = Math.min(10, Math.max(0, days));
  try {
    localStorage.setItem('zhol-plan', JSON.stringify(plan));
  } catch (error) { /* хранилище недоступно, план живёт до закрытия вкладки */ }
  showPlan();
}

PLACES.forEach((place) => {
  const row = document.createElement('div');
  row.className = 'plan-row';
  row.innerHTML = `
    <span>${place.name}</span>
    <div class="stepper">
      <button type="button" aria-label="Убрать день: ${place.name}">−</button>
      <output id="days-${place.id}"></output>
      <button type="button" aria-label="Добавить день: ${place.name}">+</button>
    </div>`;
  const [minus, plus] = row.querySelectorAll('button');
  minus.addEventListener('click', () => setDays(place.id, (plan[place.id] || 0) - 1));
  plus.addEventListener('click', () => setDays(place.id, (plan[place.id] || 0) + 1));
  $('plan-rows').append(row);
});

function planText() {
  return PLACES.filter((place) => plan[place.id])
    .map((place) => `${place.name}: ${plan[place.id]} ${daysWord(plan[place.id])}`)
    .join('\n');
}

function showPlan() {
  let total = 0;
  PLACES.forEach((place) => {
    const days = plan[place.id] || 0;
    total += days;
    $(`days-${place.id}`).textContent = days;
  });
  $('plan-total').textContent = `${total} ${daysWord(total)}`;
  $('plan-text').textContent = planText() || 'Нажми «+» рядом с местом, и оно появится в плане.';
  $('plan-copy').disabled = total === 0;
  updateHeroButton();
}

$('plan-copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(`Поездка по Казахстану\n${planText()}`);
    $('plan-copy').textContent = 'План скопирован';
  } catch (error) {
    $('plan-copy').textContent = 'Не вышло, выдели текст вручную';
  }
  setTimeout(() => { $('plan-copy').textContent = 'Скопировать план'; }, 2000);
});

/* ---------- Авторы фото ---------- */
$('credits').innerHTML = 'Фото, кадрированы: ' + PLACES.map(({ short, photo }) =>
  `${short}: <a href="${photo.source}">${photo.author}</a>, <a href="${photo.licenseUrl}">${photo.license}</a>`).join('; ') + '.';

/* ---------- Запуск ---------- */
// Загружаем все фото заранее, чтобы они переключались без задержки
PLACES.forEach((place) => { new Image().src = place.photo.src; });
showPlace(PLACES[0]);
showMonth();
showPlan();
