import { useEffect, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";

type IconName =
  | "home"
  | "message"
  | "calendar"
  | "gallery"
  | "document"
  | "bell"
  | "chevron"
  | "sun"
  | "moon"
  | "food"
  | "book"
  | "walk"
  | "heart"
  | "plus"
  | "send"
  | "close"
  | "shop"
  | "map"
  | "clock"
  | "pulse"
  | "phone"
  | "camera"
  | "check"
  | "clipboard";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/></>,
    message: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/><path d="M8 9h8M8 13h5"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></>,
    gallery: <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></>,
    document: <><path d="M6 3h9l3 3v15H6Z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
    moon: <path d="M20 15.3A9 9 0 1 1 8.7 4a7 7 0 0 0 11.3 11.3Z"/>,
    food: <><path d="M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M16 3v18M16 3c4 2 4 7 0 9"/></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5Z"/><path d="M4 6.5v13"/></>,
    walk: <><circle cx="13" cy="4" r="2"/><path d="m10 22 2-7-3-3 2-5 4 3 4 1M12 15l4 7M9 12l-4 4"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    send: <><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>,
    close: <path d="m18 6-12 12M6 6l12 12"/>,
    shop: <><path d="M3 8h18l-1-4H4Z"/><path d="M5 8v13h14V8M9 21v-6h6v6"/><path d="M3 8a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/></>,
    map: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    pulse: <><path d="M3 12h4l2-7 4 14 2-7h6"/><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l7.8-7.5a5.5 5.5 0 0 0 1-8.9Z"/></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>,
    camera: <><path d="M14.5 4 16 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-3Z"/><circle cx="12" cy="13" r="3.5"/></>,
    check: <path d="m20 6-11 11-5-5"/>,
    clipboard: <><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/></>,
  };

  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const navItems: { label: string; icon: IconName }[] = [
  { label: "Главная", icon: "home" },
  { label: "Сообщения", icon: "message" },
  { label: "Оповещения", icon: "bell" },
  { label: "Календарь", icon: "calendar" },
  { label: "Альбомы", icon: "gallery" },
  { label: "Отчёты", icon: "document" },
  { label: "Просьбы", icon: "clipboard" },
];

type ParentRequestItem = {
  id: number;
  category: "Лекарства" | "Прогулка" | "Питание" | "Кто заберёт" | "Другое";
  when: string;
  text: string;
  status: "Ожидает" | "Принято" | "Выполнено";
  staffNote?: string;
};

const initialParentRequests: ParentRequestItem[] = [
  {
    id: 1,
    category: "Лекарства",
    when: "Сегодня, после обеда",
    text: "Положили сироп от кашля в верхний карман рюкзака, пожалуйста, не забудьте дать 1 мерную ложку после обеда.",
    status: "Принято",
    staffNote: "Мария Сергеевна: записала в журнал, обязательно дам в 13:00.",
  },
  {
    id: 2,
    category: "Прогулка",
    when: "Сегодня, 10:30",
    text: "На прогулку, пожалуйста, наденьте Соне шапку и шарфик — сегодня прохладный ветер.",
    status: "Выполнено",
    staffNote: "Ольга Андреевна: шапку и шарф надели, всё в порядке.",
  },
  {
    id: 3,
    category: "Кто заберёт",
    when: "Завтра, 17:15",
    text: "Завтра Соню заберёт бабушка (Елена Петровна), предупредим на проходной.",
    status: "Ожидает",
  },
];

function requestCountLabel(count: number) {
  const tail = count % 100;
  if (tail >= 11 && tail <= 14) return "записей";
  const last = count % 10;
  if (last === 1) return "запись";
  if (last >= 2 && last <= 4) return "записи";
  return "записей";
}

const requestTemplates = [
  { label: "💊 Лекарства", category: "Лекарства" as const, when: "Сегодня, после обеда", text: "Положили лекарство в рюкзак, пожалуйста, не забудьте дать ребёнку." },
  { label: "🧣 Прогулка", category: "Прогулка" as const, when: "Сегодня, на прогулку", text: "На прогулку, пожалуйста, наденьте ребёнку шапку и шарфик." },
  { label: "🍽️ Питание", category: "Питание" as const, when: "Сегодня, обед", text: "Пожалуйста, сегодня не давайте сладкое и цитрусовые." },
  { label: "👋 Кто заберёт", category: "Кто заберёт" as const, when: "Сегодня, 17:30", text: "Сегодня ребёнка заберёт бабушка, паспорт с собой." },
];

const weekMenu = [
  { day: "Пн", date: "14", meals: ["Каша овсяная с ягодами", "Суп куриный с лапшой", "Творожная запеканка"] },
  { day: "Вт", date: "15", meals: ["Омлет с зеленью", "Борщ со сметаной", "Йогурт и банан"] },
  { day: "Ср", date: "16", meals: ["Каша рисовая с яблоком", "Рыбные котлеты с пюре", "Сырники"] },
  { day: "Чт", date: "17", meals: ["Гречневая каша", "Суп-пюре из овощей", "Булочка и компот"] },
  { day: "Пт", date: "18", meals: ["Пшённая каша", "Тефтели с макаронами", "Фруктовый салат"] },
];

type CalendarEventItem = {
  isoDate: string;
  date: string;
  month: string;
  title: string;
  time: string;
  note: string;
  color: "green" | "lilac" | "coral";
  categoryLabel: string;
  icon: IconName;
};

const calendarMonths = [
  { year: 2025, month: 1, label: "Февраль 2025", genitive: "февраля" },
  { year: 2025, month: 2, label: "Март 2025", genitive: "марта" },
  { year: 2025, month: 3, label: "Апрель 2025", genitive: "апреля" },
  { year: 2025, month: 4, label: "Май 2025", genitive: "мая" },
];

const calendarEvents: CalendarEventItem[] = [
  { isoDate: "2025-02-14", date: "14", month: "фев", title: "День дружбы и открыток", time: "10:00–11:30", note: "Делали бумажные сердечки для родителей", color: "lilac", categoryLabel: "Культура", icon: "heart" },
  { isoDate: "2025-02-26", date: "26", month: "фев", title: "Зимняя прогулка и кормушки", time: "10:30–12:00", note: "Развешивали кормушки для птиц в парке", color: "green", categoryLabel: "Выезды", icon: "walk" },
  { isoDate: "2025-03-07", date: "07", month: "мар", title: "Весенний утренник", time: "10:00–11:30", note: "Праздничный концерт для мам и бабушек", color: "lilac", categoryLabel: "Культура", icon: "book" },
  { isoDate: "2025-03-20", date: "20", month: "мар", title: "Планетарий «Звёзды»", time: "10:15–12:30", note: "Выездная экскурсия в малый зал", color: "coral", categoryLabel: "Экскурсии", icon: "map" },
  { isoDate: "2025-04-16", date: "16", month: "апр", title: "Поход в весенний парк", time: "10:30–12:00", note: "Нужны удобная обувь и панама", color: "green", categoryLabel: "Выезды", icon: "walk" },
  { isoDate: "2025-04-22", date: "22", month: "апр", title: "Кукольный театр", time: "11:00–12:30", note: "Спектакль «Маленький принц»", color: "lilac", categoryLabel: "Культура", icon: "book" },
  { isoDate: "2025-04-29", date: "29", month: "апр", title: "Музей природы", time: "10:00–13:00", note: "Выезд на автобусе от детского сада", color: "coral", categoryLabel: "Экскурсии", icon: "map" },
  { isoDate: "2025-05-07", date: "07", month: "мая", title: "Экскурсия в зоопарк", time: "09:30–13:30", note: "Пожалуйста, подтвердите участие", color: "coral", categoryLabel: "Экскурсии", icon: "heart" },
];

const pluralEvents = (count: number) => {
  const last = count % 10;
  const lastTwo = count % 100;
  if (last === 1 && lastTwo !== 11) return "событие";
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return "события";
  return "событий";
};

const buildMonthCells = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1);
  const offset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const cells: { day: number; isoDate: string; outside: boolean }[] = [];
  const pad = (n: number) => String(n).padStart(2, "0");

  for (let i = offset - 1; i >= 0; i--) {
    const d = prevMonthDays - i;
    const prevDate = new Date(year, month - 1, d);
    cells.push({
      day: d,
      isoDate: `${prevDate.getFullYear()}-${pad(prevDate.getMonth() + 1)}-${pad(d)}`,
      outside: true,
    });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      isoDate: `${year}-${pad(month + 1)}-${pad(d)}`,
      outside: false,
    });
  }
  let nextDay = 1;
  while (cells.length % 7 !== 0) {
    const nextDate = new Date(year, month + 1, nextDay);
    cells.push({
      day: nextDay,
      isoDate: `${nextDate.getFullYear()}-${pad(nextDate.getMonth() + 1)}-${pad(nextDay)}`,
      outside: true,
    });
    nextDay++;
  }
  return cells;
};

const initialConversations = [
  {
    name: "Мария Сергеевна",
    role: "Ответственный воспитатель",
    initials: "МС",
    tone: "blue",
    status: "Сейчас в группе",
    hours: "Пн–Пт, 08:00–18:00",
    replyHint: "Обычно отвечает в течение 15 минут",
    preview: "Соня отлично пообедала и готовится ко сну.",
    time: "12:18",
    unread: 2,
    messages: [
      { id: 1, day: "Четверг, 10 апреля", sender: "teacher" as const, time: "16:40", text: "Анна, добрый день! Сегодня на прогулке Соня с ребятами искала первые весенние росточки, была очень увлечена." },
      { id: 2, day: "Четверг, 10 апреля", sender: "parent" as const, time: "17:05", text: "Спасибо большое, Мария Сергеевна! Она дома тоже весь вечер рассказывала про весенний сад 😊" },
      { id: 3, day: "Пятница, 11 апреля", sender: "teacher" as const, time: "13:15", text: "Сегодня рисовали губкой — Соня сама смешала жёлтый и синий, очень обрадовалась, когда получился зелёный. Фотографии уже в альбоме!" },
      { id: 4, day: "Пятница, 11 апреля", sender: "parent" as const, time: "13:42", text: "Посмотрела альбом, чудесные кадры! Подскажите, на понедельник нужны резиновые сапоги?" },
      { id: 5, day: "Сегодня, 14 апреля", sender: "teacher" as const, time: "09:10", text: "Доброе утро! Да, на завтра обещают дождик, лучше принести сапожки и запасные варежки." },
      { id: 6, day: "Сегодня, 14 апреля", sender: "teacher" as const, time: "12:18", text: "Соня отлично пообедала и готовится ко сну." },
    ],
  },
  {
    name: "Ольга Андреевна",
    role: "Помощник воспитателя",
    initials: "ОА",
    tone: "peach",
    status: "В сети",
    hours: "Пн–Пт, 08:00–17:30",
    replyHint: "Отвечает в течение 20 минут",
    preview: "Доброе утро! Запасная одежда уже в шкафчике.",
    time: "09:06",
    unread: 0,
    messages: [
      { id: 1, day: "Пятница, 11 апреля", sender: "parent" as const, time: "08:30", text: "Ольга Андреевна, здравствуйте! Я положила запасные колготки в верхний отдел шкафчика." },
      { id: 2, day: "Пятница, 11 апреля", sender: "teacher" as const, time: "08:45", text: "Здравствуйте, Анна! Всё увидела и аккуратно сложила. Хорошего вам дня!" },
      { id: 3, day: "Сегодня, 14 апреля", sender: "teacher" as const, time: "09:06", text: "Доброе утро! Запасная одежда уже в шкафчике, проверила — всё на месте." },
    ],
  },
  {
    name: "Елена Викторовна",
    role: "Директор детского сада",
    initials: "ЕВ",
    tone: "sage",
    status: "Приём: пн–чт, 15:00–18:00",
    hours: "Пн–Чт, 09:00–18:00",
    replyHint: "По организационным вопросам",
    preview: "Напоминаем о родительском собрании в четверг.",
    time: "Вчера",
    unread: 0,
    messages: [
      { id: 1, day: "Среда, 9 апреля", sender: "teacher" as const, time: "11:20", text: "Уважаемая Анна! В следующий вторник в саду пройдёт плановый медицинский осмотр детей, дополнительная подготовка не требуется." },
      { id: 2, day: "Среда, 9 апреля", sender: "parent" as const, time: "12:00", text: "Благодарю за предупреждение, Елена Викторовна!" },
      { id: 3, day: "Вчера, 13 апреля", sender: "teacher" as const, time: "14:15", text: "Напоминаем о родительском собрании в четверг, 17 апреля, в 18:30 в музыкальном зале. Будем рады видеть вас!" },
    ],
  },
];

const dayAlbums = [
  {
    date: "14 апреля",
    weekday: "Понедельник",
    title: "Весенний сад",
    photos: 12,
    tone: "garden",
    cover: "./photo-walk.webp",
    gallery: ["./photo-walk.webp", "./photo-storytime.webp", "./photo-painting.webp"],
    summary: "Соня была в отличном настроении, много общалась с друзьями и с интересом участвовала в занятиях.",
    food: "Овсяная каша, куриный суп, овощное пюре",
    behavior: "Активная, внимательная, помогала другим",
    learned: "Узнала, как из семечка появляется растение",
  },
  {
    date: "11 апреля",
    weekday: "Пятница",
    title: "Маленькие художники",
    photos: 8,
    tone: "art",
    cover: "./photo-painting.webp",
    gallery: ["./photo-painting.webp", "./photo-blocks.webp", "./photo-walk.webp"],
    summary: "День прошёл спокойно и творчески. Соня впервые попробовала рисовать губкой и смешивала новые цвета.",
    food: "Омлет, борщ со сметаной, творожная запеканка",
    behavior: "Спокойная, увлечённая, аккуратная",
    learned: "Научилась получать зелёный цвет из синего и жёлтого",
  },
  {
    date: "10 апреля",
    weekday: "Четверг",
    title: "Прогулка после дождя",
    photos: 15,
    tone: "rain",
    cover: "./photo-blocks.webp",
    gallery: ["./photo-blocks.webp", "./photo-walk.webp", "./photo-storytime.webp"],
    summary: "На прогулке Соня исследовала лужи, собирала веточки для поделок и играла в командные игры.",
    food: "Рисовая каша, рыбные котлеты с пюре, йогурт",
    behavior: "Любознательная, весёлая, очень подвижная",
    learned: "Узнала, почему после дождя появляются лужи",
  },
  {
    date: "9 апреля",
    weekday: "Среда",
    title: "Музыка и движение",
    photos: 10,
    tone: "music",
    cover: "./photo-storytime.webp",
    gallery: ["./photo-storytime.webp", "./photo-painting.webp", "./photo-blocks.webp"],
    summary: "Соня с удовольствием разучивала новый танец и уверенно повторяла движения за педагогом.",
    food: "Гречневая каша, овощной суп, фруктовый салат",
    behavior: "Общительная, уверенная, поддерживала друзей",
    learned: "Запомнила движения нового весеннего танца",
  },
];

const initialReports = [
  {
    date: "14 апреля",
    weekday: "Понедельник",
    title: "Весенний сад",
    tone: "garden",
    photos: 12,
    gallery: ["./photo-walk.webp", "./photo-storytime.webp", "./photo-painting.webp"],
    appetite: "Хороший",
    sleep: "Хороший",
    moodLevel: "Отличное",
    temperature: "36,5 °C",
    daySummary: "Сегодня Соня активно участвовала во всех занятиях, с удовольствием рисовала весенний сад и отлично отдохнула во время дневного сна.",
    learned: "Изучали, как из семечка появляется растение, и повторяли названия частей цветка.",
    progress: "Соня уверенно пересказала последовательность роста растения и сама выполнила аппликацию.",
    mood: "Отличное — была активной, много общалась и с удовольствием участвовала в занятиях.",
    difficulties: "Потребовалась небольшая помощь, чтобы аккуратно вырезать мелкие детали.",
    recommendation: "Дома можно вместе посадить семечко и отмечать изменения в небольшом календаре.",
  },
  {
    date: "11 апреля",
    weekday: "Пятница",
    title: "Маленькие художники",
    tone: "art",
    photos: 8,
    gallery: ["./photo-painting.webp", "./photo-blocks.webp", "./photo-walk.webp"],
    appetite: "Нормальный",
    sleep: "Хороший",
    moodLevel: "Нормальное",
    temperature: "36,6 °C",
    daySummary: "День прошёл спокойно и творчески: Соня увлечённо смешивала краски, рисовала губкой и была очень внимательной.",
    learned: "Смешивали основные цвета и пробовали рисовать губкой, кистью и ладошками.",
    progress: "Соня самостоятельно получила зелёный и оранжевый цвета, стала увереннее объяснять свой замысел.",
    mood: "Спокойное и увлечённое — долго сохраняла внимание и бережно работала с материалами.",
    difficulties: "Сначала расстраивалась, когда краски смешались не так, как ожидала, но быстро попробовала снова.",
    recommendation: "Поддерживать свободное рисование и просить Соню рассказывать историю своей картинки.",
  },
  {
    date: "10 апреля",
    weekday: "Четверг",
    title: "Исследуем природу",
    tone: "rain",
    photos: 15,
    gallery: ["./photo-blocks.webp", "./photo-walk.webp", "./photo-storytime.webp"],
    appetite: "Хороший",
    sleep: "Нормальный",
    moodLevel: "Отличное",
    temperature: "36,4 °C",
    daySummary: "На прогулке много двигалась, исследовала природу после дождя и дружно играла с ребятами в командные игры.",
    learned: "Наблюдали за погодой после дождя и обсуждали, откуда появляются лужи.",
    progress: "Соня задавала много уточняющих вопросов и смогла сделать простой вывод по наблюдениям.",
    mood: "Весёлое — была очень подвижной, охотно включалась в командные игры.",
    difficulties: "Было непросто дождаться своей очереди во время общего эксперимента.",
    recommendation: "Потренировать игры с очередностью и вместе понаблюдать за облаками.",
  },
];

const notifications = [
  { id: 1, day: "Сегодня, 14 апреля", time: "14:20", category: "Подготовка", title: "Одежда для завтрашней прогулки", text: "Положите в шкафчик резиновые сапоги и запасные варежки. После дождя группа пойдёт исследовать весенние лужи.", tone: "yellow", icon: "walk" as IconName },
  { id: 2, day: "Сегодня, 14 апреля", time: "10:15", category: "Встреча", title: "Родительское собрание", text: "В четверг, 17 апреля, в 18:30 состоится встреча в музыкальном зале. Обсудим майские мероприятия.", tone: "coral", icon: "calendar" as IconName },
  { id: 3, day: "Пятница, 11 апреля", time: "16:40", category: "Мероприятие", title: "Весенний праздник", text: "Праздник группы пройдёт 18 апреля в 16:00. Для выступления понадобится светлая футболка.", tone: "lilac", icon: "sun" as IconName },
  { id: 4, day: "Пятница, 11 апреля", time: "12:05", category: "Новый отчёт", title: "Отчёт за пятницу готов", text: "Мария Сергеевна добавила наблюдения о занятии по рисованию и 8 новых фотографий.", tone: "mint", icon: "document" as IconName },
  { id: 5, day: "Четверг, 10 апреля", time: "17:25", category: "Фотографии", title: "Добавлены фотографии с прогулки", text: "В альбоме «Прогулка после дождя» доступно 15 новых фотографий.", tone: "blue", icon: "gallery" as IconName },
  { id: 6, day: "Среда, 9 апреля", time: "09:10", category: "Здоровье", title: "Плановый осмотр", text: "Во вторник детей осмотрит медицинский работник. Дополнительная подготовка не требуется.", tone: "coral", icon: "pulse" as IconName },
];

const STORAGE_KEY = "kidora_registration_v1";

type AuthStage = "register" | "pending" | "rejected" | "app";

interface RegistrationProfile {
  parentName: string;
  relation: string;
  phone: string;
  phoneVerified: boolean;
  childName: string;
  childAge: string;
  kindergarten: string;
  groupName: string;
  note: string;
}

const defaultDemoProfile: RegistrationProfile = {
  parentName: "Анна Ковалева",
  relation: "Мама",
  phone: "+7 999 123-45-67",
  phoneVerified: true,
  childName: "Соня Ковалева",
  childAge: "4 года",
  kindergarten: "Детский сад №12 «Радуга»",
  groupName: "Группа «Солнышко»",
  note: "",
};

const emptyProfile: RegistrationProfile = {
  parentName: "",
  relation: "Мама",
  phone: "",
  phoneVerified: false,
  childName: "",
  childAge: "4 года",
  kindergarten: "Детский сад №12 «Радуга»",
  groupName: "Группа «Солнышко»",
  note: "",
};

const getInitials = (fullName: string, fallback: string) => {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return fallback;
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

export default function App() {
  const [authStage, setAuthStage] = useState<AuthStage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { stage?: AuthStage };
        if (parsed.stage) return parsed.stage;
      }
    } catch {
      // ignore storage errors
    }
    return "register";
  });
  const [profile, setProfile] = useState<RegistrationProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { profile?: RegistrationProfile };
        if (parsed.profile) return parsed.profile;
      }
    } catch {
      // ignore storage errors
    }
    return emptyProfile;
  });
  const [regStep, setRegStep] = useState<1 | 2>(1);
  const [sentCode, setSentCode] = useState<string | null>(null);
  const [codeInput, setCodeInput] = useState("");
  const [codeTimer, setCodeTimer] = useState(0);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ stage: authStage, profile }));
    } catch {
      // ignore storage errors
    }
  }, [authStage, profile]);

  useEffect(() => {
    if (codeTimer <= 0) return;
    const id = window.setTimeout(() => setCodeTimer((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [codeTimer]);

  const [active, setActive] = useState("Главная");
  const [messageOpen, setMessageOpen] = useState(false);
  const [readNotifications, setReadNotifications] = useState<number[]>([3, 4, 5, 6]);
  const [notificationFilter, setNotificationFilter] = useState<"Все" | "Непрочитанные">("Все");
  const [menuDay, setMenuDay] = useState(0);
  const [messageRecipient, setMessageRecipient] = useState("Марии Сергеевне");
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedContact, setSelectedContact] = useState<number | null>(null);
  const [chatDraft, setChatDraft] = useState("");
  const [modalDraft, setModalDraft] = useState("");
  const [albumDay, setAlbumDay] = useState(0);
  const [childPhoto, setChildPhoto] = useState<string | null>(null);
  const [reports, setReports] = useState(initialReports);
  const [reportDay, setReportDay] = useState(0);
  const [reportEditing, setReportEditing] = useState(false);
  const [editAppetite, setEditAppetite] = useState("Хороший");
  const [editSleep, setEditSleep] = useState("Хороший");
  const [editMoodLevel, setEditMoodLevel] = useState("Отличное");
  const [editTemperature, setEditTemperature] = useState("36,5 °C");
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [emojiCategory, setEmojiCategory] = useState(0);
  const [parentRequests, setParentRequests] = useState<ParentRequestItem[]>(initialParentRequests);
  const [reqCategory, setReqCategory] = useState<ParentRequestItem["category"]>("Лекарства");
  const [reqWhen, setReqWhen] = useState("Сегодня, после обеда");
  const [reqText, setReqText] = useState("");
  const [calendarMonthIdx, setCalendarMonthIdx] = useState(2);
  const [selectedCalDate, setSelectedCalDate] = useState("2025-04-16");
  const emojiCategories = [
    {
      label: "Эмоции",
      icon: "😊",
      items: [
        "😀", "😃", "😄", "😁", "😆", "🥹", "😅", "😂",
        "🤣", "😊", "😇", "🙂", "🙃", "😉", "😌", "😍",
        "🥰", "😘", "😗", "😙", "😚", "😋", "😛", "😜",
        "🤪", "🤗", "🤭", "🤫", "🤔", "🫡", "😐", "😴",
        "🥳", "🤩", "😎", "🥺", "😢", "😭", "😮", "🙏",
      ],
    },
    {
      label: "Жесты",
      icon: "👋",
      items: [
        "👋", "🤚", "🖐️", "✋", "👌", "🤌", "🤏", "✌️",
        "🤞", "🤟", "🤘", "🤙", "👈", "👉", "👆", "👇",
        "👍", "👎", "✊", "👊", "👏", "🙌", "🫶", "🤝",
      ],
    },
    {
      label: "Сердечки",
      icon: "❤️",
      items: [
        "❤️", "🧡", "💛", "💚", "🩵", "💙", "💜", "🩷",
        "🤍", "💕", "💞", "💓", "💗", "💖", "💘", "💝",
        "✨", "⭐", "🌟", "💫", "🎉", "🎊", "🎈", "🏆",
      ],
    },
    {
      label: "Садик",
      icon: "🧸",
      items: [
        "🧸", "🎨", "🖍️", "✏️", "📚", "📖", "🧩", "🪁",
        "⚽", "🏀", "🎵", "🎶", "🪇", "🥁", "🏰", "🛝",
        "🎒", "👟", "🧥", "🧤", "🧣", "👒", "📷", "🩺",
      ],
    },
    {
      label: "Природа",
      icon: "🌸",
      items: [
        "🌸", "🌷", "🌼", "🌻", "🌺", "🌹", "🌱", "🌿",
        "🍀", "🌳", "☀️", "🌤️", "⛅", "🌈", "☔", "❄️",
        "🦋", "🐝", "🐞", "🐣", "🐰", "🦊", "🐻", "🐶",
      ],
    },
    {
      label: "Еда",
      icon: "🍎",
      items: [
        "🍎", "🍐", "🍊", "🍌", "🍓", "🫐", "🍒", "🍑",
        "🥕", "🥦", "🥣", "🍲", "🥗", "🥪", "🧀", "🥛",
        "🧃", "🍵", "🥐", "🥞", "🍪", "🧁", "🍰", "🍦",
      ],
    },
  ];
  const unreadCount = notifications.filter((item) => !readNotifications.includes(item.id)).length;
  const unreadMessagesCount = conversations.reduce((sum, item) => sum + item.unread, 0);
  const activeConversation = selectedContact !== null ? conversations[selectedContact] : null;
  const activeChatDays = activeConversation ? [...new Set(activeConversation.messages.map((item) => item.day))] : [];

  const switchSection = (label: string) => {
    setActive(label);
    if (label === "Сообщения") {
      setSelectedContact(null);
      setEmojiOpen(false);
    }
  };

  const openConversation = (index: number) => {
    setSelectedContact(index);
    setConversations((current) => current.map((item, i) => i === index ? { ...item, unread: 0 } : item));
  };

  const sendMessageToConversation = (index: number, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setConversations((current) => current.map((item, i) => i === index ? {
      ...item,
      unread: 0,
      preview: trimmed,
      time: "Сейчас",
      messages: [
        ...item.messages,
        { id: Date.now(), day: "Сегодня, 14 апреля", sender: "parent" as const, time: "Сейчас", text: trimmed },
      ],
    } : item));
  };
  const remindersRead = [1, 2].every((id) => readNotifications.includes(id));
  const visibleNotifications = notifications.filter((item) => notificationFilter === "Все" || !readNotifications.includes(item.id));
  const notificationDays = [...new Set(visibleNotifications.map((item) => item.day))];

  const handleChildPhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setChildPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const startEditReport = () => {
    const current = reports[reportDay];
    setEditAppetite(current.appetite);
    setEditSleep(current.sleep);
    setEditMoodLevel(current.moodLevel);
    setEditTemperature(current.temperature);
    setReportEditing(true);
  };

  const saveReport = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setReports((current) => current.map((report, index) => index === reportDay ? {
      ...report,
      appetite: editAppetite,
      sleep: editSleep,
      moodLevel: editMoodLevel,
      temperature: editTemperature,
      daySummary: String(form.get("daySummary")),
    } : report));
    setReportEditing(false);
  };

  const activeFirstName = profile.parentName.trim().split(/\s+/)[0] || "Анна";
  const parentInitials = getInitials(profile.parentName, "АК");
  const childInitial = (profile.childName.trim()[0] || "С").toUpperCase();
  const displayChildName = profile.childName.trim() || "Соня Ковалева";
  const displayChildAge = profile.childAge.trim() || "4 года";
  const displayGroup = profile.groupName.trim() || "Группа «Солнышко»";
  const displayParentName = profile.parentName.trim() || "Анна Ковалева";

  const sendVerificationCode = () => {
    setAuthError("");
    if (profile.parentName.trim().length < 2) {
      setAuthError("Укажите, пожалуйста, ваше имя и фамилию.");
      return;
    }
    const digits = profile.phone.replace(/\D/g, "");
    if (digits.length < 8) {
      setAuthError("Введите корректный номер телефона для получения кода.");
      return;
    }
    const generated = String(Math.floor(1000 + Math.random() * 9000));
    setSentCode(generated);
    setCodeInput("");
    setCodeTimer(60);
  };

  const verifyPhoneCode = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError("");
    if (!sentCode) {
      setAuthError("Сначала запросите идентификационный код на ваш номер.");
      return;
    }
    if (codeInput.trim() !== sentCode) {
      setAuthError("Неверный код. Проверьте цифры из SMS и попробуйте снова.");
      return;
    }
    setProfile((current) => ({ ...current, phoneVerified: true }));
    setRegStep(2);
  };

  const submitRegistration = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError("");
    if (profile.childName.trim().length < 2) {
      setAuthError("Укажите имя и фамилию ребёнка.");
      return;
    }
    if (!profile.kindergarten.trim() || !profile.groupName.trim()) {
      setAuthError("Укажите детский сад и группу.");
      return;
    }
    setAuthStage("pending");
  };

  const enterDemoAccount = () => {
    setProfile(defaultDemoProfile);
    setAuthError("");
    setAuthStage("app");
  };

  const startNewRegistration = () => {
    setProfile(emptyProfile);
    setSentCode(null);
    setCodeInput("");
    setCodeTimer(0);
    setRegStep(1);
    setAuthError("");
    setAuthStage("register");
  };

  if (authStage !== "app") {
    return (
      <div className="auth-shell">
        <div className="auth-card">
          <div className="auth-brand-row">
            <div className="brand">
              <div className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 100 100" fill="none">
                  <rect x="4" y="4" width="92" height="92" rx="28" fill="#FAD05A"/>
                  <ellipse cx="32" cy="24" rx="6.5" ry="15" transform="rotate(-10 32 24)" fill="#FFFFFF"/>
                  <ellipse cx="46" cy="24" rx="6.5" ry="15" transform="rotate(10 46 24)" fill="#FFFFFF"/>
                  <ellipse cx="32.5" cy="24.5" rx="3" ry="8.5" transform="rotate(-10 32.5 24.5)" fill="#F9C5B4"/>
                  <ellipse cx="45.5" cy="24.5" rx="3" ry="8.5" transform="rotate(10 45.5 24.5)" fill="#F9C5B4"/>
                  <path d="M39 39V76" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round"/>
                  <path d="M62 41L41 58L63 75" stroke="#FFFFFF" strokeWidth="12.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span>Kidora</span>
            </div>
            <button type="button" className="demo-enter-link" onClick={enterDemoAccount}>
              Демо-вход (Анна Ковалева) →
            </button>
          </div>

          {authStage === "register" && (
            <>
              <div className="auth-steps" role="tablist" aria-label="Шаги регистрации">
                <button
                  type="button"
                  className={`auth-step-pill ${regStep === 1 ? "active" : ""} ${profile.phoneVerified ? "done" : ""}`}
                  onClick={() => setRegStep(1)}
                >
                  <b>1</b> Личность и телефон {profile.phoneVerified && "✓"}
                </button>
                <button
                  type="button"
                  className={`auth-step-pill ${regStep === 2 ? "active" : ""}`}
                  disabled={!profile.phoneVerified}
                  onClick={() => profile.phoneVerified && setRegStep(2)}
                >
                  <b>2</b> Данные о ребёнке
                </button>
                <span className="auth-step-pill">
                  <b>3</b> Проверка садика
                </span>
              </div>

              {regStep === 1 ? (
                <form className="auth-form" onSubmit={verifyPhoneCode}>
                  <h1>Регистрация родителя</h1>
                  <p className="auth-subtitle">Подтвердите личность по идентификационному коду на ваш номер телефона — доступ к дневнику и фото открывается только после проверки.</p>

                  <div className="auth-fields-grid">
                    <label className="auth-field">
                      <span>Имя и фамилия родителя</span>
                      <input
                        type="text"
                        placeholder="Например, Анна Ковалева"
                        value={profile.parentName}
                        onChange={(e) => setProfile({ ...profile, parentName: e.target.value })}
                      />
                    </label>
                    <label className="auth-field">
                      <span>Кем приходитесь ребёнку</span>
                      <select
                        value={profile.relation}
                        onChange={(e) => setProfile({ ...profile, relation: e.target.value })}
                      >
                        <option value="Мама">Мама</option>
                        <option value="Папа">Папа</option>
                        <option value="Опекун">Опекун</option>
                      </select>
                    </label>
                  </div>

                  <div className="auth-phone-row">
                    <label className="auth-field">
                      <span>Номер телефона</span>
                      <input
                        type="tel"
                        placeholder="+7 999 123-45-67"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value, phoneVerified: false })}
                      />
                    </label>
                    <button
                      type="button"
                      className="auth-secondary-btn"
                      onClick={sendVerificationCode}
                      disabled={codeTimer > 0}
                    >
                      {codeTimer > 0 ? `Повторить (${codeTimer} с)` : sentCode ? "Отправить снова" : "Получить код"}
                    </button>
                  </div>

                  {sentCode && (
                    <div className="sms-preview-box" role="status">
                      <Icon name="message" size={16} />
                      <div>
                        <strong>SMS от Kidora (демо-имитация)</strong>
                        <span>Ваш идентификационный код для подтверждения личности: <b>{sentCode}</b></span>
                      </div>
                    </div>
                  )}

                  {sentCode && (
                    <label className="auth-field">
                      <span>Идентификационный код из SMS (4 цифры)</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        className="code-input"
                        placeholder="• • • •"
                        value={codeInput}
                        onChange={(e) => setCodeInput(e.target.value.replace(/\D/g, ""))}
                      />
                    </label>
                  )}

                  {authError && <p className="auth-error">{authError}</p>}

                  <div className="auth-actions">
                    <button type="submit" className="auth-primary-btn" disabled={!sentCode}>
                      Подтвердить номер и перейти к анкете ребёнка
                    </button>
                  </div>
                </form>
              ) : (
                <form className="auth-form" onSubmit={submitRegistration}>
                  <div className="verified-phone-banner">
                    <Icon name="check" size={15} />
                    <span>Телефон <strong>{profile.phone}</strong> подтверждён</span>
                  </div>
                  <h1>Информация о ребёнке</h1>
                  <p className="auth-subtitle">Администрация детского сада сверит эти данные со списком воспитанников и откроет доступ к группе.</p>

                  <div className="auth-fields-grid">
                    <label className="auth-field">
                      <span>Имя и фамилия ребёнка</span>
                      <input
                        type="text"
                        placeholder="Например, Соня Ковалева"
                        value={profile.childName}
                        onChange={(e) => setProfile({ ...profile, childName: e.target.value })}
                      />
                    </label>
                    <label className="auth-field">
                      <span>Возраст ребёнка</span>
                      <input
                        type="text"
                        placeholder="Например, 4 года"
                        value={profile.childAge}
                        onChange={(e) => setProfile({ ...profile, childAge: e.target.value })}
                      />
                    </label>
                    <label className="auth-field">
                      <span>Детский сад</span>
                      <input
                        type="text"
                        placeholder="Детский сад №12 «Радуга»"
                        value={profile.kindergarten}
                        onChange={(e) => setProfile({ ...profile, kindergarten: e.target.value })}
                      />
                    </label>
                    <label className="auth-field">
                      <span>Группа</span>
                      <select
                        value={profile.groupName}
                        onChange={(e) => setProfile({ ...profile, groupName: e.target.value })}
                      >
                        <option value="Группа «Солнышко»">Группа «Солнышко»</option>
                        <option value="Группа «Звёздочка»">Группа «Звёздочка»</option>
                        <option value="Группа «Ромашка»">Группа «Ромашка»</option>
                        <option value="Ясельная группа «Капелька»">Ясельная группа «Капелька»</option>
                      </select>
                    </label>
                  </div>

                  <label className="auth-field">
                    <span>Комментарий для администрации (необязательно)</span>
                    <input
                      type="text"
                      placeholder="Например: посещаем группу с сентября, аллергия на цитрусовые"
                      value={profile.note}
                      onChange={(e) => setProfile({ ...profile, note: e.target.value })}
                    />
                  </label>

                  {authError && <p className="auth-error">{authError}</p>}

                  <div className="auth-actions split">
                    <button type="button" className="auth-secondary-btn" onClick={() => setRegStep(1)}>
                      ← Назад
                    </button>
                    <button type="submit" className="auth-primary-btn">
                      Отправить заявку в детский сад
                    </button>
                  </div>
                </form>
              )}
            </>
          )}

          {authStage === "pending" && (
            <div className="auth-status-view">
              <span className="pending-badge">На проверке у садика</span>
              <h1>Заявка отправлена</h1>
              <p className="auth-subtitle">Мы передали данные в <strong>{profile.kindergarten}</strong>. Как только администрация подтвердит, что <strong>{displayChildName}</strong> действительно числится в группе, личный кабинет откроется.</p>

              <div className="auth-summary-card">
                <div><span>Родитель</span><strong>{displayParentName} ({profile.relation})</strong></div>
                <div><span>Телефон</span><strong>{profile.phone} · подтверждён ✓</strong></div>
                <div><span>Ребёнок</span><strong>{displayChildName}, {displayChildAge}</strong></div>
                <div><span>Садик и группа</span><strong>{profile.kindergarten} · {displayGroup}</strong></div>
              </div>

              <div className="kindergarten-demo-panel">
                <p className="overline">Демо-панель детского сада (для проверки)</p>
                <p>В прототипе без сервера вы можете прямо сейчас проверить оба решения со стороны администрации садика:</p>
                <div className="demo-decision-buttons">
                  <button type="button" className="approve-btn" onClick={() => setAuthStage("app")}>
                    ✓ Подтвердить: ребёнок в группе
                  </button>
                  <button type="button" className="reject-btn" onClick={() => setAuthStage("rejected")}>
                    ✕ Отклонить: не найден в списке
                  </button>
                </div>
              </div>
            </div>
          )}

          {authStage === "rejected" && (
            <div className="auth-status-view">
              <span className="rejected-badge">Заявка отклонена садиком</span>
              <h1>Ребёнок не найден в списке группы</h1>
              <p className="auth-subtitle">Администрация <strong>{profile.kindergarten}</strong> не нашла воспитанника <strong>{displayChildName}</strong> в группе <strong>{displayGroup}</strong>. Проверьте написание имени или выбранную группу и отправьте заявку повторно.</p>
              <div className="auth-actions">
                <button
                  type="button"
                  className="auth-primary-btn"
                  onClick={() => {
                    setRegStep(2);
                    setAuthStage("register");
                  }}
                >
                  Исправить данные о ребёнке
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 100 100" fill="none">
              <rect x="4" y="4" width="92" height="92" rx="28" fill="#FAD05A"/>
              <ellipse cx="32" cy="24" rx="6.5" ry="15" transform="rotate(-10 32 24)" fill="#FFFFFF"/>
              <ellipse cx="46" cy="24" rx="6.5" ry="15" transform="rotate(10 46 24)" fill="#FFFFFF"/>
              <ellipse cx="32.5" cy="24.5" rx="3" ry="8.5" transform="rotate(-10 32.5 24.5)" fill="#F9C5B4"/>
              <ellipse cx="45.5" cy="24.5" rx="3" ry="8.5" transform="rotate(10 45.5 24.5)" fill="#F9C5B4"/>
              <path d="M39 39V76" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round"/>
              <path d="M62 41L41 58L63 75" stroke="#FFFFFF" strokeWidth="12.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span>Kidora</span>
        </div>

        <nav className="main-nav" aria-label="Основная навигация">
          <p className="nav-caption">Меню</p>
          {navItems.map((item) => (
            <button
              className={`nav-item ${active === item.label ? "active" : ""}`}
              key={item.label}
              onClick={() => switchSection(item.label)}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {item.label === "Сообщения" && unreadMessagesCount > 0 && <b className="nav-badge">{unreadMessagesCount}</b>}
              {item.label === "Оповещения" && unreadCount > 0 && <b className="nav-badge">{unreadCount}</b>}
            </button>
          ))}
        </nav>

        <div className="sidebar-help">
          <div className="help-art help-art-img">
            <img src="./help-bubbles.webp" alt="Центр помощи Kidora" />
          </div>
          <strong>Есть вопросы?</strong>
          <p>Мы всегда рядом и готовы помочь</p>
          <button>Центр помощи</button>
        </div>

        <div className="user-mini">
          <div className="avatar avatar-parent">{parentInitials}</div>
          <div><strong>{displayParentName}</strong><span>{profile.relation}</span></div>
          <button onClick={startNewRegistration} title="Выйти / новая регистрация" aria-label="Выйти и перейти к регистрации"><Icon name="chevron" size={17} /></button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="mobile-brand">
            <div className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 100 100" fill="none">
                <rect x="4" y="4" width="92" height="92" rx="28" fill="#FAD05A"/>
                <ellipse cx="32" cy="24" rx="6.5" ry="15" transform="rotate(-10 32 24)" fill="#FFFFFF"/>
                <ellipse cx="46" cy="24" rx="6.5" ry="15" transform="rotate(10 46 24)" fill="#FFFFFF"/>
                <ellipse cx="32.5" cy="24.5" rx="3" ry="8.5" transform="rotate(-10 32.5 24.5)" fill="#F9C5B4"/>
                <ellipse cx="45.5" cy="24.5" rx="3" ry="8.5" transform="rotate(10 45.5 24.5)" fill="#F9C5B4"/>
                <path d="M39 39V76" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round"/>
                <path d="M62 41L41 58L63 75" stroke="#FFFFFF" strokeWidth="12.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span>Kidora</span>
          </div>
          <div className="child-switcher">
            <label className="child-photo-upload" title="Добавить фото ребёнка">
              <input type="file" accept="image/*" onChange={handleChildPhoto} aria-label="Добавить фото ребёнка" />
              <span className="avatar avatar-child">
                {childPhoto ? <img src={childPhoto} alt={displayChildName} /> : childInitial}
                <i className="photo-edit"><Icon name="camera" size={11} /></i>
              </span>
            </label>
            <div className="child-profile-copy">
              <span className="child-label">Мой ребёнок</span>
              <strong>{displayChildName}</strong>
              <small>{displayChildAge} <i /> {displayGroup}</small>
            </div>
            <button aria-label="Выбрать ребёнка"><Icon name="chevron" size={16} /></button>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Оповещения" onClick={() => setActive("Оповещения")}><Icon name="bell" />{unreadCount > 0 && <span />}</button>
            <button className="write-button" onClick={() => { setMessageRecipient("Марии Сергеевне"); setMessageOpen(true); }}><Icon name="plus" size={18} />Написать воспитателю</button>
          </div>
        </header>

        {!["Календарь", "Сообщения", "Альбомы", "Отчёты", "Оповещения", "Просьбы"].includes(active) && <div className="content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">Понедельник, 14 апреля</p>
              <h1>Доброе утро, {activeFirstName}!</h1>
              <p>У Сони всё хорошо — вот как проходит её день.</p>
            </div>
            <div className="weather"><Icon name="sun" size={28} /><div><strong>+14°</strong><span>Ясно</span></div></div>
          </section>

          <section className="summary-grid">
            <article className="hero-card">
              <div className="hero-copy">
                <span className="status-pill"><i /> {profile.kindergarten || "Детский сад №12 «Радуга»"}</span>
                <h2>Счастливый ребёнок — спокойные родители</h2>
                <p>Бережная забота, яркие открытия и счастливое детство каждый день.</p>
              </div>
              <div className="hero-illustration hero-house-art" aria-hidden="true">
                <picture>
                  <source srcSet="./hero-house.webp" type="image/webp" />
                  <img src="./hero-house.png" alt="Пастельный домик Kidora" />
                </picture>
              </div>
            </article>

            <article className="notice-card reminders-card">
              <div className="notice-top">
                <span className="card-icon coral"><Icon name="bell" /></span>
                <span className="new-label">{remindersRead ? "Просмотрено" : "2 важных"}</span>
              </div>
              <p className="overline">Не забудьте</p>
              <h3>Важные напоминания</h3>
              <div className="reminder-list">
                <div><time>Завтра</time><p><strong>Подготовить для прогулки</strong><span>Резиновые сапоги и запасные варежки</span></p></div>
                <div><time>17 апр</time><p><strong>Родительское собрание</strong><span>Начало в 18:30, музыкальный зал</span></p></div>
              </div>
              <button onClick={() => remindersRead ? setActive("Оповещения") : setReadNotifications((current) => [...new Set([...current, 1, 2])])}>{remindersRead ? "Все оповещения" : "Отметить прочитанным"}<Icon name="chevron" size={15} /></button>
            </article>
          </section>

          <section className="dashboard-grid home-cards-grid">
            <article className="panel quick-panel">
              <div className="panel-heading"><div><p className="overline">Показатели · по окончании дня</p><h2>Итоги дня</h2></div><span className="updated">заполнено в 17:30</span></div>
              <div className="metrics metrics-four">
                <div><span className="metric-icon mint"><Icon name="food" /></span><p>Аппетит</p><strong>Хороший</strong><i><b style={{ width: "82%" }} /></i></div>
                <div><span className="metric-icon lilac"><Icon name="moon" /></span><p>Дневной сон</p><strong>Хороший</strong><i><b style={{ width: "90%" }} /></i></div>
                <div><span className="metric-icon yellow"><Icon name="heart" /></span><p>Настроение</p><strong>Отличное</strong><i><b style={{ width: "94%" }} /></i></div>
                <div><span className="metric-icon coral"><Icon name="pulse" /></span><p>Температура</p><strong>36,5 °C</strong><i><b style={{ width: "88%" }} /></i></div>
              </div>
            </article>

            <article className="panel menu-panel">
              <div className="panel-heading">
                <div><p className="overline">Питание</p><h2>Меню на неделю</h2></div>
                <span className="menu-week">14–18 апреля</span>
              </div>
              <div className="menu-days">
                {weekMenu.map((item, index) => (
                  <button key={item.day} className={menuDay === index ? "selected" : ""} onClick={() => setMenuDay(index)}>
                    <span>{item.day}</span><strong>{item.date}</strong>
                  </button>
                ))}
              </div>
              <div className="meal-list">
                {["Завтрак", "Обед", "Полдник"].map((meal, index) => (
                  <div key={meal}><span>{meal}</span><strong>{weekMenu[menuDay].meals[index]}</strong></div>
                ))}
              </div>
            </article>

            <article className="panel home-book-card" onClick={() => setActive("Отчёты")}>
              <div className="home-book-art">
                <picture>
                  <source srcSet="./hero-play.webp" type="image/webp" />
                  <img src="./hero-play.png" alt="Книги и развивающие занятия в группе" />
                </picture>
              </div>
            </article>

            <article className="panel album-panel">
              <div className="album-copy">
                <div><p className="overline">Новый альбом</p><h2>Весенние прогулки</h2><span>8 новых фотографий</span></div>
                <button aria-label="Открыть альбом" onClick={() => setActive("Альбомы")}><Icon name="chevron" size={18} /></button>
              </div>
              <div className="photo-strip" aria-label="Предпросмотр фотографий">
                <div className="photo photo-1 real-photo" onClick={() => setActive("Альбомы")}><img src="./photo-walk.webp" alt="Весенняя прогулка" /><span>8</span></div>
                <div className="photo photo-2 real-photo" onClick={() => setActive("Альбомы")}><img src="./photo-painting.webp" alt="Рисование в группе" /></div>
                <div className="photo photo-3 real-photo" onClick={() => setActive("Альбомы")}><img src="./photo-storytime.webp" alt="Чтение сказок" /></div>
              </div>
            </article>
          </section>
        </div>}

        {active === "Оповещения" && (
          <div className="content section-view">
            <section className="section-header notifications-header">
              <div><p className="eyebrow">История публикаций</p><h1>Оповещения</h1><p>Все сообщения детского сада, напоминания и важные события по дням.</p></div>
              {unreadCount > 0 && <button className="mark-all-button" onClick={() => setReadNotifications(notifications.map((item) => item.id))}>Отметить всё прочитанным</button>}
            </section>

            <div className="notifications-toolbar">
              <div className="segmented">
                {(["Все", "Непрочитанные"] as const).map((filter) => (
                  <button key={filter} className={notificationFilter === filter ? "selected" : ""} onClick={() => setNotificationFilter(filter)}>
                    {filter}{filter === "Непрочитанные" && unreadCount > 0 ? ` · ${unreadCount}` : ""}
                  </button>
                ))}
              </div>
              <span>{notifications.length} публикаций за апрель</span>
            </div>

            <section className="notification-history">
              {notificationDays.map((day) => (
                <div className="notification-day" key={day}>
                  <div className="notification-day-label"><span>{day}</span><i /></div>
                  <div className="notification-day-list">
                    {visibleNotifications.filter((item) => item.day === day).map((item) => {
                      const isRead = readNotifications.includes(item.id);
                      return (
                        <article className={`notification-card ${isRead ? "read" : "unread"}`} key={item.id}>
                          <span className={`notification-icon ${item.tone}`}><Icon name={item.icon} /></span>
                          <div className="notification-copy">
                            <div><span>{item.category}</span><time>{item.time}</time></div>
                            <h2>{item.title}</h2>
                            <p>{item.text}</p>
                          </div>
                          <button
                            className="notification-state"
                            onClick={() => setReadNotifications((current) => isRead ? current.filter((id) => id !== item.id) : [...current, item.id])}
                            aria-label={isRead ? `Отметить «${item.title}» непрочитанным` : `Отметить «${item.title}» прочитанным`}
                          >
                            <i />{isRead ? "Прочитано" : "Прочитать"}
                          </button>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
              {visibleNotifications.length === 0 && (
                <div className="notifications-empty">
                  <span className="card-icon mint"><Icon name="bell" /></span>
                  <h2>Новых оповещений нет</h2>
                  <p>Все публикации уже прочитаны. Их можно посмотреть во вкладке «Все».</p>
                  <button onClick={() => setNotificationFilter("Все")}>Показать историю</button>
                </div>
              )}
            </section>
          </div>
        )}

        {active === "Календарь" && (() => {
          const currentMonthObj = calendarMonths[calendarMonthIdx];
          const monthCells = buildMonthCells(currentMonthObj.year, currentMonthObj.month);
          const pad2 = (n: number) => String(n).padStart(2, "0");
          const monthPrefix = `${currentMonthObj.year}-${pad2(currentMonthObj.month + 1)}-`;
          const monthEvents = calendarEvents.filter((ev) => ev.isoDate.startsWith(monthPrefix));
          const selectedDayEvents = calendarEvents.filter((ev) => ev.isoDate === selectedCalDate);
          const [, selM, selD] = selectedCalDate.split("-");
          const selMonthGen = ["января", "февраля", "марта", "апреля", "мая", "июня"][Number(selM) - 1] || "";

          return (
            <div className="content section-view">
              <section className="section-header">
                <div>
                  <p className="eyebrow">Группа «Солнышко»</p>
                  <h1>Календарь активностей</h1>
                  <p>Выберите дату в календаре или переключите месяц, чтобы посмотреть прошлые и будущие события.</p>
                </div>
              </section>
              <div className="calendar-layout">
                <article className="panel calendar-card">
                  <div className="calendar-card-header">
                    <div className="calendar-month-title">
                      <p className="overline">Месяц и год</p>
                      <h2>{currentMonthObj.label}</h2>
                    </div>
                    <div className="calendar-month-nav" role="group" aria-label="Переключение месяцев">
                      <button
                        type="button"
                        className="month-nav-btn"
                        disabled={calendarMonthIdx === 0}
                        onClick={() => {
                          const nextIdx = Math.max(0, calendarMonthIdx - 1);
                          setCalendarMonthIdx(nextIdx);
                          const m = calendarMonths[nextIdx];
                          setSelectedCalDate(`${m.year}-${pad2(m.month + 1)}-01`);
                        }}
                        aria-label="Предыдущий месяц"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        className="month-nav-btn"
                        disabled={calendarMonthIdx === calendarMonths.length - 1}
                        onClick={() => {
                          const nextIdx = Math.min(calendarMonths.length - 1, calendarMonthIdx + 1);
                          setCalendarMonthIdx(nextIdx);
                          const m = calendarMonths[nextIdx];
                          setSelectedCalDate(`${m.year}-${pad2(m.month + 1)}-01`);
                        }}
                        aria-label="Следующий месяц"
                      >
                        →
                      </button>
                    </div>
                  </div>
                  <div className="calendar-weekdays">{["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => <span key={day}>{day}</span>)}</div>
                  <div className="calendar-grid">
                    {monthCells.map((cell) => {
                      const dayEvent = calendarEvents.find((ev) => ev.isoDate === cell.isoDate);
                      const isToday = cell.isoDate === "2025-04-14";
                      const isSelected = cell.isoDate === selectedCalDate;
                      return (
                        <button
                          type="button"
                          key={cell.isoDate}
                          onClick={() => {
                            setSelectedCalDate(cell.isoDate);
                            const [y, m] = cell.isoDate.split("-").map(Number);
                            const foundIdx = calendarMonths.findIndex((cm) => cm.year === y && cm.month === m - 1);
                            if (foundIdx !== -1) setCalendarMonthIdx(foundIdx);
                          }}
                          className={`${cell.outside ? "outside" : ""} ${isToday ? "today" : ""} ${isSelected ? "selected" : ""} ${dayEvent ? `has-event event-${dayEvent.color}` : ""}`}
                        >
                          <span>{cell.day}</span>
                          {dayEvent && <i />}
                        </button>
                      );
                    })}
                  </div>
                  <div className="calendar-legend"><span><i className="green" />Выезды</span><span><i className="lilac" />Культура</span><span><i className="coral" />Экскурсии</span></div>
                </article>
                <div className="activity-list">
                  <div className="panel selected-day-box">
                    <div className="activity-heading">
                      <div>
                        <p className="overline">Выбранная дата</p>
                        <h2>{Number(selD)} {selMonthGen}</h2>
                      </div>
                      <span>{selectedDayEvents.length > 0 ? `${selectedDayEvents.length} ${pluralEvents(selectedDayEvents.length)}` : "Свободный день"}</span>
                    </div>
                    {selectedDayEvents.length > 0 ? (
                      selectedDayEvents.map((item) => (
                        <article className="activity-card selected-day-event" key={item.title}>
                          <span className={`activity-icon ${item.color}`}><Icon name={item.icon} /></span>
                          <div className="activity-copy">
                            <h3>{item.title}</h3>
                            <p><Icon name="clock" size={14} />{item.time} · {item.categoryLabel}</p>
                            <span>{item.note}</span>
                          </div>
                        </article>
                      ))
                    ) : (
                      <p className="selected-day-empty">На {Number(selD)} {selMonthGen} особых мероприятий нет — обычный день по расписанию группы.</p>
                    )}
                  </div>

                  <div className="activity-heading"><div><p className="overline">{currentMonthObj.label}</p><h2>События месяца</h2></div><span>{monthEvents.length} {pluralEvents(monthEvents.length)}</span></div>
                  {monthEvents.map((item) => (
                    <article
                      className={`activity-card clickable ${selectedCalDate === item.isoDate ? "active-event" : ""}`}
                      key={item.title}
                      onClick={() => setSelectedCalDate(item.isoDate)}
                    >
                      <div className="activity-date"><strong>{item.date}</strong><span>{item.month}</span></div>
                      <span className={`activity-icon ${item.color}`}><Icon name={item.icon} /></span>
                      <div className="activity-copy"><h3>{item.title}</h3><p><Icon name="clock" size={14} />{item.time}</p><span>{item.note}</span></div>
                      <button type="button" aria-label={`Открыть ${item.title}`}><Icon name="chevron" size={17} /></button>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {active === "Сообщения" && (
          <div className="content section-view">
            <section className="section-header">
              <div><p className="eyebrow">Группа «Солнышко»</p><h1>Сообщения</h1><p>Переписка с воспитателями и сотрудниками детского сада.</p></div>
              <button className="month-button" onClick={() => { setMessageRecipient(activeConversation?.name ?? conversations[0].name); setMessageOpen(true); }}><Icon name="plus" size={16} /> Новое сообщение</button>
            </section>
            <div className="messages-layout">
              <section className="contacts-panel">
                <div className="contacts-title"><p className="overline">Официальные контакты</p><h2>Команда группы</h2><span>{conversations.length} диалога</span></div>
                {conversations.map((contact, index) => (
                  <button className={`contact-card ${selectedContact === index ? "selected" : ""}`} key={contact.name} onClick={() => openConversation(index)}>
                    <div className={`contact-avatar ${contact.tone}`}>{contact.initials}<i /></div>
                    <div className="contact-main"><div><strong>{contact.name}</strong><span>{contact.time}</span></div><p>{contact.role}</p><small>{contact.preview}</small></div>
                    {contact.unread > 0 && <b>{contact.unread}</b>}
                  </button>
                ))}
              </section>
              {activeConversation ? (
              <section className="chat-panel panel" aria-label={`Переписка: ${activeConversation.name}`}>
                <header className="chat-header">
                  <div className="chat-header-person">
                    <div className={`contact-avatar ${activeConversation.tone}`}>{activeConversation.initials}<i /></div>
                    <div>
                      <h2>{activeConversation.name}</h2>
                      <p>{activeConversation.role} · <span>{activeConversation.status}</span></p>
                    </div>
                  </div>
                  <div className="chat-header-actions">
                    <button className="chat-call-button" title="Звонки проходят через Kidora. Личный номер сотрудника скрыт."><Icon name="phone" size={15} />Позвонить</button>
                  </div>
                </header>

                <div className="chat-history">
                  {activeChatDays.map((day) => (
                    <div className="chat-day-group" key={day}>
                      <div className="chat-date-divider"><span>{day}</span></div>
                      {activeConversation.messages.filter((msg) => msg.day === day).map((msg) => (
                        <div className={`chat-row ${msg.sender === "parent" ? "outgoing" : "incoming"}`} key={msg.id}>
                          {msg.sender === "teacher" && (
                            <div className={`chat-mini-avatar ${activeConversation.tone}`}>{activeConversation.initials}</div>
                          )}
                          <div className="chat-bubble">
                            <p>{msg.text}</p>
                            <span>{msg.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                <form
                  className="chat-composer"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (selectedContact === null) return;
                    sendMessageToConversation(selectedContact, chatDraft);
                    setChatDraft("");
                    setEmojiOpen(false);
                  }}
                >
                  {emojiOpen && (
                    <div className="emoji-popover phone-emoji-picker" role="dialog" aria-label="Клавиатура смайликов">
                      <div className="emoji-tabs" role="tablist" aria-label="Категории смайликов">
                        {emojiCategories.map((cat, idx) => (
                          <button
                            key={cat.label}
                            type="button"
                            role="tab"
                            aria-selected={emojiCategory === idx}
                            title={cat.label}
                            className={emojiCategory === idx ? "active" : ""}
                            onClick={() => setEmojiCategory(idx)}
                          >
                            {cat.icon}
                          </button>
                        ))}
                      </div>
                      <p className="emoji-cat-title">{emojiCategories[emojiCategory].label}</p>
                      <div className="emoji-grid">
                        {emojiCategories[emojiCategory].items.map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => setChatDraft((prev) => prev + emoji)}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <button
                    type="button"
                    className={`emoji-toggle-btn ${emojiOpen ? "active" : ""}`}
                    onClick={() => setEmojiOpen((open) => !open)}
                    aria-label="Добавить смайлик"
                    title="Добавить смайлик"
                  >
                    😊
                  </button>
                  <input
                    type="text"
                    value={chatDraft}
                    onChange={(event) => setChatDraft(event.target.value)}
                    placeholder={`Написать ${activeConversation.name}...`}
                    aria-label="Текст сообщения"
                  />
                  <button type="submit" disabled={!chatDraft.trim()}>
                    Отправить <Icon name="send" size={15} />
                  </button>
                </form>
                <div className="chat-privacy-bar"><Icon name="heart" size={14} /><span>{activeConversation.hours} · {activeConversation.replyHint}. Личные номера скрыты.</span></div>
              </section>
              ) : (
              <section className="chat-panel panel chat-empty-panel" aria-label="Выберите диалог">
                <div className="chat-empty-state">
                  <span className="chat-empty-icon"><Icon name="message" size={26} /></span>
                  <h2>Выберите диалог</h2>
                  <p>Нажмите на воспитателя или сотрудника слева, чтобы открыть переписку и историю сообщений.</p>
                </div>
              </section>
              )}
            </div>
          </div>
        )}

        {active === "Отчёты" && (
          <div className="content section-view">
            <section className="section-header reports-header">
              <div><p className="eyebrow">Группа «Солнышко»</p><h1>Отчёты о днях Сони</h1><p>Наблюдения воспитателя, прогресс и фотографии за каждый день.</p></div>
              <span className="report-complete"><i /> Все отчёты заполнены</span>
            </section>
            <div className="reports-layout">
              <aside className="report-dates">
                <div className="report-dates-heading"><p className="overline">Апрель 2025</p><h2>Дни посещения</h2></div>
                {reports.map((report, index) => (
                  <button
                    className={`report-date-card ${reportDay === index ? "selected" : ""}`}
                    key={report.date}
                    onClick={() => { setReportDay(index); setReportEditing(false); }}
                  >
                    <span className={`report-date-art ${report.tone}`}><span className="mini-person" /></span>
                    <span className="report-date-copy"><small>{report.weekday}</small><strong>{report.date}</strong><em>{report.title}</em></span>
                    <span className="report-photo-count"><Icon name="gallery" size={13} />{report.photos}</span>
                  </button>
                ))}
                <div className="teacher-access-note">
                  <span className="card-icon mint"><Icon name="document" /></span>
                  <p><strong>Заполняет воспитатель</strong><span>Отчёт можно дополнить и отредактировать после завершения дня.</span></p>
                </div>
              </aside>

              <section className="panel report-detail">
                <div className="report-detail-top">
                  <div><p className="overline">{reports[reportDay].weekday}</p><h2>{reports[reportDay].date}</h2><span>{reports[reportDay].title}</span></div>
                  {!reportEditing && <button className="edit-report-button" onClick={startEditReport}><Icon name="document" size={16} />Редактировать отчёт</button>}
                </div>

                <div className="report-main-photo real-photo" onClick={() => setLightboxPhoto(reports[reportDay].gallery[0])}>
                  <img src={reports[reportDay].gallery[0]} alt={`${reports[reportDay].title} — главная фотография дня`} />
                  <span className="report-photo-badge">Главный кадр дня</span>
                  <button type="button" onClick={(e) => { e.stopPropagation(); setLightboxPhoto(reports[reportDay].gallery[0]); }}>
                    <Icon name="gallery" size={15} />Открыть крупно
                  </button>
                </div>

                {reportEditing ? (
                  <form className="report-form" onSubmit={saveReport}>
                    <div className="report-form-heading"><div className="avatar avatar-teacher">М</div><p><strong>Заполнение отчёта</strong><span>Мария Сергеевна · воспитатель</span></p></div>

                    <div className="report-degree-grid">
                      <div className="degree-group">
                        <span>Аппетит</span>
                        <div className="degree-pills">
                          {["Плохой", "Нормальный", "Хороший"].map((opt) => (
                            <button type="button" key={opt} className={editAppetite === opt ? "active" : ""} onClick={() => setEditAppetite(opt)}>{opt}</button>
                          ))}
                        </div>
                      </div>
                      <div className="degree-group">
                        <span>Дневной сон</span>
                        <div className="degree-pills">
                          {["Плохой", "Нормальный", "Хороший"].map((opt) => (
                            <button type="button" key={opt} className={editSleep === opt ? "active" : ""} onClick={() => setEditSleep(opt)}>{opt}</button>
                          ))}
                        </div>
                      </div>
                      <div className="degree-group">
                        <span>Настроение</span>
                        <div className="degree-pills">
                          {["Плохое", "Нормальное", "Отличное"].map((opt) => (
                            <button type="button" key={opt} className={editMoodLevel === opt ? "active" : ""} onClick={() => setEditMoodLevel(opt)}>{opt}</button>
                          ))}
                        </div>
                      </div>
                      <div className="degree-group">
                        <span>Температура</span>
                        <div className="degree-pills">
                          {["36,4 °C", "36,5 °C", "36,6 °C", "36,7 °C", "36,8 °C", "37,0+ °C"].map((opt) => (
                            <button type="button" key={opt} className={editTemperature === opt ? "active" : ""} onClick={() => setEditTemperature(opt)}>{opt}</button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <label><span>Итоги дня (единый текст отчёта)</span><textarea name="daySummary" className="report-single-textarea" defaultValue={reports[reportDay].daySummary} placeholder="Напишите единый текст отчёта о том, как прошёл день ребёнка..." required /></label>
                    <div className="report-form-actions">
                      <button type="button" onClick={() => setReportEditing(false)}>Отменить</button>
                      <button type="submit">Сохранить отчёт</button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="report-vitals-grid">
                      <div><span className="metric-icon mint"><Icon name="food" /></span><small>Аппетит</small><strong>{reports[reportDay].appetite}</strong></div>
                      <div><span className="metric-icon lilac"><Icon name="moon" /></span><small>Дневной сон</small><strong>{reports[reportDay].sleep}</strong></div>
                      <div><span className="metric-icon yellow"><Icon name="heart" /></span><small>Настроение</small><strong>{reports[reportDay].moodLevel}</strong></div>
                      <div><span className="metric-icon coral"><Icon name="pulse" /></span><small>Температура</small><strong>{reports[reportDay].temperature}</strong></div>
                    </div>

                    <div className="report-author"><div className="avatar avatar-teacher">М</div><p><strong>Мария Сергеевна</strong><span>Воспитатель · заполнено в 17:20</span></p></div>

                    <div className="report-day-summary single-report-box">
                      <p className="overline">Отчёт воспитателя за день</p>
                      <p>{reports[reportDay].daySummary}</p>
                    </div>
                  </>
                )}
              </section>
            </div>
          </div>
        )}

        {active === "Альбомы" && (
          <div className="content section-view">
            <section className="section-header albums-header">
              <div><p className="eyebrow">Группа «Солнышко»</p><h1>Дни Сони в фотографиях</h1><p>Папки с фотографиями, рассортированные по дням.</p></div>
              <span className="album-total"><Icon name="gallery" />45 фотографий в апреле</span>
            </section>
            <div className="albums-layout">
              <section className="album-folders">
                <div className="folders-heading"><div><p className="overline">Апрель 2025</p><h2>Папки по дням</h2></div><span>{dayAlbums.length} дня</span></div>
                <div className="folder-grid">
                  {dayAlbums.map((album, index) => (
                    <button className={`folder-card ${albumDay === index ? "selected" : ""}`} key={album.date} onClick={() => setAlbumDay(index)}>
                      <div className="folder-cover real-photo">
                        <img src={album.cover} alt={album.title} />
                        <span><Icon name="gallery" size={14} />{album.photos}</span>
                      </div>
                      <div className="folder-tab" />
                      <div className="folder-info">
                        <p>{album.weekday}, {album.date}</p>
                        <h3>{album.title}</h3>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              <aside className="day-story panel">
                <div className="story-top">
                  <div><p className="overline">{dayAlbums[albumDay].weekday}, {dayAlbums[albumDay].date}</p><h2>{dayAlbums[albumDay].title}</h2></div>
                  <span>{dayAlbums[albumDay].photos} фото</span>
                </div>
                <div className="story-photo real-photo" onClick={() => setLightboxPhoto(dayAlbums[albumDay].cover)}>
                  <img src={dayAlbums[albumDay].cover} alt={dayAlbums[albumDay].title} />
                  <button type="button" aria-label="Открыть фотографию"><Icon name="gallery" />Увеличить</button>
                </div>
                <div className="story-gallery-strip">
                  {dayAlbums[albumDay].gallery.map((imgSrc, i) => (
                    <button type="button" key={imgSrc} className="story-thumb" onClick={() => setLightboxPhoto(imgSrc)}>
                      <img src={imgSrc} alt={`${dayAlbums[albumDay].title} ${i + 1}`} />
                    </button>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        )}

        {active === "Просьбы" && (
          <div className="content section-view">
            <section className="section-header">
              <div>
                <p className="eyebrow">{displayGroup}</p>
                <h1>Просьбы воспитателю</h1>
                <p>Напишите важные напоминания на день: лекарства, одежду на прогулку, питание или кто заберёт ребёнка.</p>
              </div>
              <span className="report-complete">
                <i /> {parentRequests.filter((item) => item.status !== "Выполнено").length} активных
              </span>
            </section>

            <div className="requests-layout">
              <section className="panel request-form-panel">
                <div className="panel-heading">
                  <div>
                    <p className="overline">Быстрая отправка</p>
                    <h2>Новая просьба</h2>
                  </div>
                </div>

                <div className="request-templates" aria-label="Быстрые шаблоны">
                  {requestTemplates.map((tpl) => (
                    <button
                      type="button"
                      key={tpl.label}
                      className="request-template-chip"
                      onClick={() => {
                        setReqCategory(tpl.category);
                        setReqWhen(tpl.when);
                        setReqText(tpl.text);
                      }}
                    >
                      {tpl.label}
                    </button>
                  ))}
                </div>

                <form
                  className="request-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (!reqText.trim()) return;
                    setParentRequests((current) => [
                      {
                        id: Date.now(),
                        category: reqCategory,
                        when: reqWhen.trim() || "Сегодня",
                        text: reqText.trim(),
                        status: "Ожидает",
                      },
                      ...current,
                    ]);
                    setReqText("");
                  }}
                >
                  <label>
                    <span>Категория</span>
                    <div className="degree-pills">
                      {(["Лекарства", "Прогулка", "Питание", "Кто заберёт", "Другое"] as const).map((cat) => (
                        <button
                          type="button"
                          key={cat}
                          className={reqCategory === cat ? "selected" : ""}
                          onClick={() => setReqCategory(cat)}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </label>

                  <label>
                    <span>Когда это нужно</span>
                    <input
                      type="text"
                      value={reqWhen}
                      onChange={(event) => setReqWhen(event.target.value)}
                      placeholder="Например: Сегодня, после обеда"
                    />
                  </label>

                  <label>
                    <span>Текст просьбы</span>
                    <textarea
                      value={reqText}
                      onChange={(event) => setReqText(event.target.value)}
                      placeholder="Например: положили капли в рюкзак, дайте, пожалуйста, после обеда..."
                      required
                    />
                  </label>

                  <button type="submit" className="request-submit-btn" disabled={!reqText.trim()}>
                    <Icon name="send" size={15} /> Отправить просьбу
                  </button>
                </form>
              </section>

              <section className="request-list-panel">
                <div className="folders-heading">
                  <div>
                    <p className="overline">Журнал поручений</p>
                    <h2>Все просьбы</h2>
                  </div>
                  <span>{parentRequests.length} {requestCountLabel(parentRequests.length)}</span>
                </div>

                <div className="request-cards">
                  {parentRequests.map((item) => (
                    <article className="panel request-card" key={item.id}>
                      <div className="request-card-top">
                        <div className="request-card-meta">
                          <span className="request-cat-pill">{item.category}</span>
                          <small>{item.when}</small>
                        </div>
                        <span className={`request-status ${item.status === "Выполнено" ? "done" : item.status === "Принято" ? "accepted" : "pending"}`}>
                          {item.status}
                        </span>
                      </div>
                      <p className="request-card-text">{item.text}</p>
                      {item.staffNote && (
                        <p className="request-staff-note">{item.staffNote}</p>
                      )}
                      <div className="request-card-actions">
                        {item.status !== "Выполнено" && (
                          <button
                            type="button"
                            className="request-action-btn"
                            onClick={() => setParentRequests((current) => current.map((r) => r.id === item.id ? { ...r, status: "Выполнено" } : r))}
                          >
                            <Icon name="check" size={14} /> Отметить выполненным
                          </button>
                        )}
                        <button
                          type="button"
                          className="request-delete-btn"
                          onClick={() => setParentRequests((current) => current.filter((r) => r.id !== item.id))}
                        >
                          Удалить
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}
      </main>

      <nav className="mobile-nav">
        {[navItems[0], navItems[1], navItems[3], navItems[4], navItems[5], navItems[6]].map((item) => <button key={item.label} className={active === item.label ? "active" : ""} onClick={() => switchSection(item.label)}><Icon name={item.icon} /><span>{item.label}</span></button>)}
      </nav>

      {lightboxPhoto && (
        <div className="modal-backdrop" onMouseDown={() => setLightboxPhoto(null)}>
          <div className="lightbox-modal" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setLightboxPhoto(null)} aria-label="Закрыть"><Icon name="close" /></button>
            <img src={lightboxPhoto} alt="Фотография из детского сада" />
          </div>
        </div>
      )}

      {messageOpen && (
        <div className="modal-backdrop" onMouseDown={() => setMessageOpen(false)}>
          <div className="message-modal" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setMessageOpen(false)} aria-label="Закрыть"><Icon name="close" /></button>
            <span className="card-icon mint"><Icon name="message" /></span>
            <p className="overline">Новое сообщение</p>
            <h2>{messageRecipient}</h2>
            <p className="modal-hint">Официальный контакт детского сада</p>
            <textarea
              autoFocus
              value={modalDraft}
              onChange={(event) => setModalDraft(event.target.value)}
              placeholder="Напишите сообщение..."
            />
            <button
              className="send-button"
              onClick={() => {
                const targetIdx = conversations.findIndex((c) => messageRecipient.startsWith(c.name.split(" ")[0]));
                const idx = targetIdx >= 0 ? targetIdx : 0;
                sendMessageToConversation(idx, modalDraft);
                setModalDraft("");
                setMessageOpen(false);
                setActive("Сообщения");
                openConversation(idx);
              }}
            >Отправить <Icon name="send" size={18} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
