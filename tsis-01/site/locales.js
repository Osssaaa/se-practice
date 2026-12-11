'use strict';
const locales = {
  en: {
    skip:'Skip to content', brand:'Field Notes', nav:'Sections', language:'Language', work:'Work', lab:'Score Lab',
    heading:'Software in practice.', intro:'A personal notebook of small software exercises. Explore two projects and try a sample calculation in your browser.',
    explore:'Explore the work ↓', workTitle:'Workshop index', grade:'Grade summary', gradeDescription:'A Python exercise in parsing values and summarising sample scores.',
    booking:'Room booking', bookingDescription:'A TypeScript exercise in time boundaries and regression testing.',
    labIntro:'Try an average with sample scores only. Values stay in this tab.', scores:'Sample scores (0–100)', hint:'Separate values with commas. Use a dot for decimals.',
    calculate:'Calculate mean', repo:'Source repository ↗', title:'Field Notes · Osssaaa', description:'Osssaaa’s personal notebook of software exercises.',
    invalid:'Enter comma-separated numbers between 0 and 100.', summary:(count, mean) => 'Values: ' + count + ' · Mean: ' + mean
  },
  ru: {
    skip:'Перейти к содержанию', brand:'Рабочие заметки', nav:'Разделы', language:'Язык', work:'Проекты', lab:'Лаборатория баллов',
    heading:'Программирование на практике.', intro:'Личный блокнот с небольшими упражнениями по программированию. Посмотрите два проекта и попробуйте пример расчёта в браузере.',
    explore:'Посмотреть проекты ↓', workTitle:'Из мастерской', grade:'Сводка баллов', gradeDescription:'Упражнение на Python по разбору чисел и подсчёту итогов для примера.',
    booking:'Бронирование аудиторий', bookingDescription:'Упражнение на TypeScript по работе с границами времени и регрессионными тестами.',
    labIntro:'Рассчитайте среднее для вымышленных баллов. Значения остаются в этой вкладке.', scores:'Пример баллов (0–100)', hint:'Разделите числа запятыми. Дробную часть отделяйте точкой.',
    calculate:'Рассчитать среднее', repo:'Репозиторий ↗', title:'Рабочие заметки · Osssaaa', description:'Личный блокнот Osssaaa с упражнениями по программированию.',
    invalid:'Введите числа от 0 до 100 через запятую.', summary:(count, mean) => 'Значений: ' + count + ' · Среднее: ' + mean
  },
  kk: {
    skip:'Мазмұнға өту', brand:'Жұмыс дәптері', nav:'Бөлімдер', language:'Тіл', work:'Жобалар', lab:'Ұпай зертханасы',
    heading:'Бағдарламалау тәжірибесі.', intro:'Шағын бағдарламалау жаттығуларына арналған жеке дәптер. Екі жобаны қарап, браузерде есептеу үлгісін қолданып көріңіз.',
    explore:'Жобаларды көру ↓', workTitle:'Шеберхана жұмыстары', grade:'Ұпайлар қорытындысы', gradeDescription:'Python тілінде сандарды оқып, үлгі ұпайлардың қорытындысын шығару жаттығуы.',
    booking:'Бөлме брондау', bookingDescription:'TypeScript тілінде уақыт аралығының шекаралары мен регрессиялық тесттерге арналған жаттығу.',
    labIntro:'Үлгі ұпайлардың орташа мәнін есептеңіз. Мәндер осы қойындыда қалады.', scores:'Үлгі ұпайлар (0–100)', hint:'Сандарды үтірмен бөліңіз. Бөлшек бөлік үшін нүкте қойыңыз.',
    calculate:'Орташа мәнді есептеу', repo:'Код репозиторийі ↗', title:'Жұмыс дәптері · Osssaaa', description:'Osssaaa-ның бағдарламалау жаттығуларына арналған жеке дәптері.',
    invalid:'0 мен 100 арасындағы сандарды үтірмен бөліп енгізіңіз.', summary:(count, mean) => 'Мәндер саны: ' + count + ' · Орташа мән: ' + mean
  }
};
