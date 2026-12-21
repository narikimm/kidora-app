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
  | "thermometer"
  | "phone"
  | "camera"
  | "check"
  | "clipboard"
  | "users"
  | "megaphone";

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
    thermometer: <><path d="M14 14.76V3.5a2 2 0 0 0-4 0v11.26a4.5 4.5 0 1 0 4 0Z"/><circle cx="12" cy="17" r="1.5"/></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>,
    camera: <><path d="M14.5 4 16 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-3Z"/><circle cx="12" cy="13" r="3.5"/></>,
    check: <path d="m20 6-11 11-5-5"/>,
    clipboard: <><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/></>,
    megaphone: <><path d="m3 11 18-5v12L3 14v-3Z"/><path d="M11.6 16.2a3 3 0 0 1-5.8-1.4"/></>,
  };

  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

type NavItem = { label: string; icon: IconName };

type RoleMode = "parent" | "teacher" | "director";

const roleMeta: { id: RoleMode; short: string; name: string; role: string; initials: string }[] = [
  { id: "parent", short: "Родитель", name: "Анна Ковалева", role: "Мама", initials: "АК" },
  { id: "teacher", short: "Воспитатель", name: "Мария Сергеевна", role: "Воспитатель · «Солнышко»", initials: "МС" },
  { id: "director", short: "Директор", name: "Елена Викторовна", role: "Директор · №12 «Радуга»", initials: "ЕВ" },
];

const parentNav: NavItem[] = [
  { label: "Главная", icon: "home" },
  { label: "Сообщения", icon: "message" },
  { label: "Оповещения", icon: "bell" },
  { label: "Календарь", icon: "calendar" },
  { label: "Меню", icon: "food" },
  { label: "Альбомы", icon: "gallery" },
  { label: "Отчёты", icon: "document" },
  { label: "Посещаемость", icon: "check" },
  { label: "Просьбы", icon: "clipboard" },
];

const teacherNav: NavItem[] = [
  { label: "Главная", icon: "home" },
  { label: "Просьбы", icon: "clipboard" },
  { label: "Отчёты", icon: "document" },
  { label: "Посещаемость", icon: "check" },
  { label: "Сообщения", icon: "message" },
  { label: "Альбомы", icon: "gallery" },
  { label: "Календарь", icon: "calendar" },
];

const directorNav: NavItem[] = [
  { label: "Главная", icon: "home" },
  { label: "Заявки", icon: "clipboard" },
  { label: "Группы и персонал", icon: "users" },
  { label: "Посещаемость", icon: "check" },
  { label: "Отчёты", icon: "document" },
  { label: "Просьбы", icon: "clipboard" },
  { label: "Объявления", icon: "megaphone" },
  { label: "Календарь", icon: "calendar" },
  { label: "Сообщения", icon: "message" },
  { label: "Меню", icon: "food" },
];

type ParentRequestItem = {
  id: number;
  category: string;
  when: string;
  text: string;
  status: "Ожидает" | "Принято" | "Выполнено";
  staffNote?: string;
  childName?: string;
  parentName?: string;
};

const initialParentRequests: ParentRequestItem[] = [
  {
    id: 1,
    category: "Лекарства",
    when: "Сегодня, после обеда",
    text: "Положили сироп от кашля в верхний карман рюкзака, пожалуйста, не забудьте дать 1 мерную ложку после обеда.",
    status: "Принято",
    staffNote: "Мария Сергеевна: записала в журнал, обязательно дам в 13:00.",
    childName: "Соня Ковалева",
    parentName: "Анна Ковалева",
  },
  {
    id: 2,
    category: "Прогулка",
    when: "Сегодня, 10:30",
    text: "На прогулку, пожалуйста, наденьте Соне шапку и шарфик — сегодня прохладный ветер.",
    status: "Выполнено",
    staffNote: "Ольга Андреевна: шапку и шарф надели, всё в порядке.",
    childName: "Соня Ковалева",
    parentName: "Анна Ковалева",
  },
  {
    id: 3,
    category: "Кто заберёт",
    when: "Завтра, 17:15",
    text: "Завтра Соню заберёт бабушка (Елена Петровна), предупредим на проходной.",
    status: "Ожидает",
    childName: "Соня Ковалева",
    parentName: "Анна Ковалева",
  },
  {
    id: 4,
    category: "Аллергия",
    when: "Сегодня, до полдника",
    text: "У Миши аллергия на орехи — проверьте, пожалуйста, полдник и предупредите кухню.",
    status: "Ожидает",
    childName: "Миша Орлов",
    parentName: "Дмитрий Орлов",
  },
  {
    id: 5,
    category: "Кто заберёт",
    when: "Сегодня, 17:30",
    text: "Алису сегодня заберёт дедушка, он будет с синей папкой на проходной.",
    status: "Принято",
    staffNote: "Мария Сергеевна: передала информацию на пост охраны.",
    childName: "Алиса Ли",
    parentName: "Светлана Ли",
  },
  {
    id: 6,
    category: "Одежда",
    when: "Завтра, к прогулке",
    text: "Даня сегодня без второй пары обуви — положили запасные кроссовки в нижний отсек шкафчика.",
    status: "Ожидает",
    childName: "Даня Волков",
    parentName: "Ирина Волкова",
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

function pluralRequests(count: number) {
  const tail = count % 100;
  if (tail >= 11 && tail <= 14) return "просьб";
  const last = count % 10;
  if (last === 1) return "просьба";
  if (last >= 2 && last <= 4) return "просьбы";
  return "просьб";
}

function pluralDays(count: number) {
  const tail = count % 100;
  if (tail >= 11 && tail <= 14) return "дней";
  const last = count % 10;
  if (last === 1) return "день";
  if (last >= 2 && last <= 4) return "дня";
  return "дней";
}

/* ── Живые даты прототипа ──────────────────────────────────────────────
   «Сегодня», неделя меню, месяцы посещаемости, даты отчётов, альбомов и чатов
   считаются от реальной даты открытия страницы (new Date()).
   Если страница открыта вне показанного периода (октябрь 2026 — февраль 2027),
   прототип остаётся на понедельнике 21 декабря 2026. */

const pad2 = (value: number) => String(value).padStart(2, "0");
const isoOfDate = (date: Date) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
const parseIsoDate = (iso: string) => new Date(`${iso}T00:00:00`);

const RU_WEEKDAYS = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
const RU_WEEKDAYS_SHORT = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];
const RU_MONTHS_GENITIVE = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const RU_MONTHS_NOMINATIVE = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
const RU_MONTHS_PREPOSITIONAL = ["январе", "феврале", "марте", "апреле", "мае", "июне", "июле", "августе", "сентябре", "октябре", "ноябре", "декабре"];
const RU_MONTHS_SHORT = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];

const DEMO_FALLBACK_ISO = "2026-12-21";
const DEMO_RANGE_START = "2026-10-01";
const DEMO_RANGE_END = "2027-02-28";
const LIVE_TODAY_ISO = isoOfDate(new Date());
/** Демо-«сегодня» кабинета: живая дата, а вне показанного периода — понедельник, 21 декабря 2026. */
const TODAY_ISO = LIVE_TODAY_ISO >= DEMO_RANGE_START && LIVE_TODAY_ISO <= DEMO_RANGE_END ? LIVE_TODAY_ISO : DEMO_FALLBACK_ISO;
const TODAY_DATE = parseIsoDate(TODAY_ISO);

const weekdayOfIso = (iso: string) => RU_WEEKDAYS[parseIsoDate(iso).getDay()];
const formatDayMonth = (iso: string) => {
  const date = parseIsoDate(iso);
  return `${date.getDate()} ${RU_MONTHS_GENITIVE[date.getMonth()]}`;
};
const formatWeekdayDay = (iso: string) => `${weekdayOfIso(iso)}, ${formatDayMonth(iso)}`;
const formatDayShortMonth = (iso: string) => {
  const date = parseIsoDate(iso);
  return `${date.getDate()} ${RU_MONTHS_SHORT[date.getMonth()]}`;
};
const formatMonthYear = (iso: string) => {
  const date = parseIsoDate(iso);
  return `${RU_MONTHS_NOMINATIVE[date.getMonth()]} ${date.getFullYear()}`;
};
const shiftIsoDate = (iso: string, days: number) => {
  const date = parseIsoDate(iso);
  date.setDate(date.getDate() + days);
  return isoOfDate(date);
};

/** Рабочие дни (пн–пт) до fromIso включительно, от самого fromIso в прошлое. */
const previousWorkingDays = (fromIso: string, count: number) => {
  const result: string[] = [];
  let cursor = fromIso;
  while (result.length < count) {
    const weekday = parseIsoDate(cursor).getDay();
    if (weekday !== 0 && weekday !== 6) result.push(cursor);
    cursor = shiftIsoDate(cursor, -1);
  }
  return result;
};

/** Ближайший день недели строго после сегодняшнего: 0 — вс, 2 — вт, 4 — чт, 6 — сб. */
const nextWeekdayIso = (weekday: number) => {
  let cursor = shiftIsoDate(TODAY_ISO, 1);
  while (parseIsoDate(cursor).getDay() !== weekday) cursor = shiftIsoDate(cursor, 1);
  return cursor;
};

const TODAY_LABEL = `Сегодня, ${formatDayMonth(TODAY_ISO)}`;
const TODAY_MONTH_LOCATIVE = RU_MONTHS_PREPOSITIONAL[TODAY_DATE.getMonth()];
const YESTERDAY_ISO = shiftIsoDate(TODAY_ISO, -1);
/** Три дня отчётов: сегодня и два предыдущих рабочих дня — «21 декабря», «18 декабря», «17 декабря». */
const REPORT_DAY_ISOS = previousWorkingDays(TODAY_ISO, 3);
/** Четыре дня альбомов: сегодня и три предыдущих рабочих дня. */
const ALBUM_DAY_ISOS = previousWorkingDays(TODAY_ISO, 4);

/** Неделя меню (пн–пт), в которую попадает сегодня. */
const MENU_WEEK_ISOS = (() => {
  const offset = (TODAY_DATE.getDay() + 6) % 7;
  const monday = shiftIsoDate(TODAY_ISO, -offset);
  return [0, 1, 2, 3, 4].map((index) => shiftIsoDate(monday, index));
})();
const MENU_TODAY_INDEX = MENU_WEEK_ISOS.indexOf(TODAY_ISO);
const INITIAL_MENU_DAY = MENU_TODAY_INDEX >= 0 ? MENU_TODAY_INDEX : 0;
const MENU_WEEKDAY_NAMES = ["Пн", "Вт", "Ср", "Чт", "Пт"];
const menuWeekLabel = (() => {
  const first = parseIsoDate(MENU_WEEK_ISOS[0]);
  const last = parseIsoDate(MENU_WEEK_ISOS[4]);
  if (first.getMonth() === last.getMonth()) return `${first.getDate()}–${last.getDate()} ${RU_MONTHS_GENITIVE[first.getMonth()]}`;
  const lastPart = `${last.getDate()} ${RU_MONTHS_GENITIVE[last.getMonth()]}`;
  if (first.getFullYear() === last.getFullYear()) return `${first.getDate()} ${RU_MONTHS_GENITIVE[first.getMonth()]} – ${lastPart}`;
  return `${first.getDate()} ${RU_MONTHS_GENITIVE[first.getMonth()]} ${first.getFullYear()} – ${lastPart} ${last.getFullYear()}`;
})();
const menuMonthLabel = (() => {
  const first = parseIsoDate(MENU_WEEK_ISOS[0]);
  const last = parseIsoDate(MENU_WEEK_ISOS[4]);
  const firstLabel = `${RU_MONTHS_NOMINATIVE[first.getMonth()]} ${first.getFullYear()}`;
  const lastLabel = `${RU_MONTHS_NOMINATIVE[last.getMonth()]} ${last.getFullYear()}`;
  return firstLabel === lastLabel ? firstLabel : `${firstLabel} – ${lastLabel}`;
})();

/** Подписи дней в переписках: сегодня, вчера и последние рабочие дни. */
const CHAT_DAY_TODAY = TODAY_LABEL;
const CHAT_DAY_YESTERDAY = `Вчера, ${formatDayMonth(YESTERDAY_ISO)}`;
const CHAT_DAY_FRI = formatWeekdayDay(REPORT_DAY_ISOS[1]);
const CHAT_DAY_THU = formatWeekdayDay(REPORT_DAY_ISOS[2]);
const CHAT_DAY_WED = formatWeekdayDay(ALBUM_DAY_ISOS[3]);

/** Ближайшие даты для текстов объявлений, чатов и напоминаний. */
const NEXT_TUESDAY_LABEL = formatDayMonth(nextWeekdayIso(2));
const NEXT_THURSDAY_LABEL = formatDayMonth(nextWeekdayIso(4));
const NEXT_SATURDAY_LABEL = formatDayMonth(nextWeekdayIso(6));
const NEXT_MEETING_ISO = nextWeekdayIso(4);

const weekMenu = [
  { meals: ["Каша овсяная с ягодами", "Суп куриный с лапшой", "Творожная запеканка"] },
  { meals: ["Омлет с зеленью", "Борщ со сметаной", "Йогурт и банан"] },
  { meals: ["Каша рисовая с яблоком", "Рыбные котлеты с пюре", "Сырники"] },
  { meals: ["Гречневая каша", "Суп-пюре из овощей", "Булочка и компот"] },
  { meals: ["Пшённая каша", "Тефтели с макаронами", "Фруктовый салат"] },
].map((item, index) => {
  const iso = MENU_WEEK_ISOS[index];
  const date = parseIsoDate(iso);
  return {
    day: MENU_WEEKDAY_NAMES[index],
    date: String(date.getDate()),
    monthGen: RU_MONTHS_GENITIVE[date.getMonth()],
    iso,
    meals: item.meals,
  };
});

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
  { year: 2026, month: 9, label: "Октябрь 2026", genitive: "октября" },
  { year: 2026, month: 10, label: "Ноябрь 2026", genitive: "ноября" },
  { year: 2026, month: 11, label: "Декабрь 2026", genitive: "декабря" },
  { year: 2027, month: 0, label: "Январь 2027", genitive: "января" },
  { year: 2027, month: 1, label: "Февраль 2027", genitive: "февраля" },
];

/** Демо-«сегодня» Календаря событий совпадает с общей живой датой TODAY_ISO. */
const EVENTS_DEFAULT_ISO = DEMO_FALLBACK_ISO;
const EVENTS_DEFAULT_MONTH_IDX = 2;
const EVENTS_TODAY_ISO = TODAY_ISO;

const calendarEvents: CalendarEventItem[] = [
  { isoDate: "2026-10-20", date: "20", month: "окт", title: "Осенний утренник", time: "10:00–11:30", note: "Праздник урожая с песнями и стихами", color: "lilac", categoryLabel: "Культура", icon: "book" },
  { isoDate: "2026-11-12", date: "12", month: "ноя", title: "Прогулка в осенний парк", time: "10:30–12:00", note: "Собирали гербарий и кормили белок", color: "green", categoryLabel: "Выезды", icon: "walk" },
  { isoDate: "2026-11-26", date: "26", month: "ноя", title: "Кукольный театр «Зимняя сказка»", time: "11:00–12:30", note: "Спектакль в музыкальном зале", color: "lilac", categoryLabel: "Культура", icon: "book" },
  { isoDate: "2026-12-04", date: "04", month: "дек", title: "Мастерская Деда Мороза", time: "10:00–11:30", note: "Готовим украшения для группы к Новому году", color: "lilac", categoryLabel: "Культура", icon: "heart" },
  { isoDate: "2026-12-09", date: "09", month: "дек", title: "Экскурсия в зимний планетарий", time: "10:15–12:30", note: "Выездная программа «Звёзды и снег»", color: "coral", categoryLabel: "Экскурсии", icon: "map" },
  { isoDate: "2026-12-15", date: "15", month: "дек", title: "Родительское собрание", time: "18:30–19:30", note: "Обсудим новогодние праздники и зимний режим работы", color: "lilac", categoryLabel: "Культура", icon: "book" },
  { isoDate: "2026-12-21", date: "21", month: "дек", title: "Мастер-класс «Новогодние открытки»", time: "10:00–11:30", note: "Делаем открытки для родных и украшаем группу", color: "lilac", categoryLabel: "Культура", icon: "heart" },
  { isoDate: "2026-12-24", date: "24", month: "дек", title: "Новогодний утренник", time: "10:00–11:30", note: "Праздничный концерт и хоровод у ёлки", color: "lilac", categoryLabel: "Культура", icon: "book" },
  { isoDate: "2026-12-28", date: "28", month: "дек", title: "Зимняя прогулка и кормушки", time: "10:30–12:00", note: "Развешиваем кормушки для птиц в зимнем парке", color: "green", categoryLabel: "Выезды", icon: "walk" },
  { isoDate: "2026-12-30", date: "30", month: "дек", title: "Экскурсия в музей природы", time: "10:00–13:00", note: "Выезд на автобусе от детского сада", color: "coral", categoryLabel: "Экскурсии", icon: "map" },
  { isoDate: "2027-01-11", date: "11", month: "янв", title: "Зимние забавы в парке", time: "10:30–12:00", note: "Катаемся с горки и играем в снежки", color: "green", categoryLabel: "Выезды", icon: "walk" },
  { isoDate: "2027-01-18", date: "18", month: "янв", title: "Кукольный театр «Рождественская сказка»", time: "11:00–12:30", note: "Спектакль в музыкальном зале", color: "lilac", categoryLabel: "Культура", icon: "book" },
  { isoDate: "2027-01-25", date: "25", month: "янв", title: "Планетарий «Звёзды»", time: "10:15–12:30", note: "Выездная экскурсия в малый зал", color: "coral", categoryLabel: "Экскурсии", icon: "map" },
  { isoDate: "2027-02-12", date: "12", month: "фев", title: "День дружбы и открыток", time: "10:00–11:30", note: "Делаем бумажные сердечки для родителей", color: "lilac", categoryLabel: "Культура", icon: "heart" },
  { isoDate: "2027-02-24", date: "24", month: "фев", title: "Экскурсия в зоопарк", time: "09:30–13:30", note: "Пожалуйста, подтвердите участие", color: "coral", categoryLabel: "Экскурсии", icon: "map" },
];

const pluralEvents = (count: number) => {
  const last = count % 10;
  const lastTwo = count % 100;
  if (last === 1 && lastTwo !== 11) return "событие";
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return "события";
  return "событий";
};

const activityBadge = (categoryLabel: string) => {
  if (categoryLabel === "Экскурсии") return "Экскурсия";
  if (categoryLabel === "Выезды") return "Выезд";
  return categoryLabel;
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

type TabArtName =
  | "messages"
  | "calendar"
  | "albums"
  | "reports"
  | "attendance"
  | "notifications"
  | "requests"
  | "menu"
  | "groups";

function TabArtHeader({
  art,
  overline,
  title,
  badge,
  tone = "lilac",
}: {
  art: TabArtName;
  overline: string;
  title: string;
  badge?: string;
  tone?: "lilac" | "mint" | "peach";
}) {
  return (
    <section className={`tab-art-banner tone-${tone}`} aria-label={title}>
      <div className="tab-art-copy">
        <p className="overline">{overline}</p>
        <h2>{title}</h2>
        {badge && <span className="tab-art-badge">{badge}</span>}
      </div>
      <div className="tab-art-figure" aria-hidden="true">
        <picture>
          <source srcSet={`./art-${art}.webp`} type="image/webp" />
          <img src={`./art-${art}.png`} alt="" loading="lazy" />
        </picture>
      </div>
    </section>
  );
}

function HomeEventsPanel({
  events,
  onOpenCalendar,
  onAddEvent,
  clickableCalendar = false,
  aside,
}: {
  events: CalendarEventItem[];
  onOpenCalendar: (isoDate: string, monthIdx: number) => void;
  onAddEvent?: (isoDate: string, monthIdx: number) => void;
  clickableCalendar?: boolean;
  aside: ReactNode;
}) {
  const todayMonthIdx = (() => {
    const found = calendarMonths.findIndex((month) =>
      EVENTS_TODAY_ISO.startsWith(`${month.year}-${String(month.month + 1).padStart(2, "0")}`)
    );
    return found === -1 ? EVENTS_DEFAULT_MONTH_IDX : found;
  })();
  const [monthIdx, setMonthIdx] = useState(todayMonthIdx);
  const [selectedDate, setSelectedDate] = useState(EVENTS_TODAY_ISO);
  const monthObj = calendarMonths[monthIdx];
  const cells = buildMonthCells(monthObj.year, monthObj.month);
  const selectedEvents = events.filter((item) => item.isoDate === selectedDate);
  const [, selM, selD] = selectedDate.split("-").map(Number);
  const selMonthGen = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"][selM - 1] || "";

  return (
    <section className="home-events-grid" aria-label="Календарь событий">
      <article
        className={`panel mini-cal-panel${clickableCalendar ? " clickable-card" : ""}`}
        {...(clickableCalendar ? {
          role: "button",
          tabIndex: 0,
          "aria-label": "Календарь событий — открыть вкладку Календарь",
          onClick: () => onOpenCalendar(selectedDate, monthIdx),
          onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onOpenCalendar(selectedDate, monthIdx); }
          },
        } : {})}
      >
        <div className="mini-cal-head">
          <div>
            <p className="overline">Календарь событий</p>
            <h2>{monthObj.label}</h2>
          </div>
          <div className="mini-cal-nav" role="group" aria-label="Переключение месяцев">
            <button
              type="button"
              disabled={monthIdx === 0}
              onClick={(event) => { event.stopPropagation(); setMonthIdx((current) => Math.max(0, current - 1)); }}
              aria-label="Предыдущий месяц"
            >
              ←
            </button>
            <button
              type="button"
              disabled={monthIdx === calendarMonths.length - 1}
              onClick={(event) => { event.stopPropagation(); setMonthIdx((current) => Math.min(calendarMonths.length - 1, current + 1)); }}
              aria-label="Следующий месяц"
            >
              →
            </button>
          </div>
        </div>
        <div className="mini-cal-weekdays">
          {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => <span key={day}>{day}</span>)}
        </div>
        <div className="mini-cal-grid">
          {cells.map((cell) => {
            const dayEvents = cell.outside ? [] : events.filter((item) => item.isoDate === cell.isoDate);
            return (
              <button
                type="button"
                key={cell.isoDate}
                disabled={cell.outside}
                onClick={(event) => { event.stopPropagation(); setSelectedDate(cell.isoDate); }}
                onDoubleClick={(event) => { event.stopPropagation(); onOpenCalendar(cell.isoDate, monthIdx); }}
                className={`mini-cal-day${cell.outside ? " outside" : ""}${cell.isoDate === EVENTS_TODAY_ISO ? " today" : ""}${cell.isoDate === selectedDate ? " selected" : ""}`}
                aria-label={cell.outside ? `${cell.day} — другой месяц` : `${cell.day} ${monthObj.genitive}${dayEvents.length > 0 ? `, ${dayEvents.length} ${pluralEvents(dayEvents.length)}` : ""}`}
                aria-pressed={cell.isoDate === selectedDate}
              >
                <span>{cell.day}</span>
                {dayEvents.length > 0 && (
                  <span className="mini-cal-dots">
                    {dayEvents.slice(0, 3).map((item, index) => <i key={`${item.title}-${index}`} className={item.color} />)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <div className="mini-cal-legend">
          <span><i className="green" />Выезды</span>
          <span><i className="lilac" />Культура</span>
          <span><i className="coral" />Экскурсии</span>
        </div>
        <div className="mini-cal-preview">
          <div className="mini-cal-preview-head">
            <h3>{selD} {selMonthGen}</h3>
            <span>{selectedEvents.length > 0 ? `${selectedEvents.length} ${pluralEvents(selectedEvents.length)}` : "Свободный день"}</span>
          </div>
          {selectedEvents.length > 0 ? selectedEvents.map((item) => (
            <div className="mini-cal-event" key={item.title}>
              <span className={`mini-cal-icon ${item.color}`}><Icon name={item.icon} size={15} /></span>
              <div>
                <strong>{item.title}</strong>
                <small><Icon name="clock" size={12} />{item.time} · {item.categoryLabel}</small>
              </div>
            </div>
          )) : (
            <p className="mini-cal-empty">Особых мероприятий нет — обычный день по расписанию группы.</p>
          )}
        </div>
        {onAddEvent ? (
          <div className="home-aside-foot">
            <button type="button" className="mini-cal-open home-aside-link" onClick={(event) => { event.stopPropagation(); onOpenCalendar(selectedDate, monthIdx); }}>
              Открыть календарь <Icon name="chevron" size={14} />
            </button>
            <button type="button" className="home-aside-add" onClick={(event) => { event.stopPropagation(); onAddEvent(selectedDate, monthIdx); }}>
              <Icon name="plus" size={13} /> Новое
            </button>
          </div>
        ) : (
          <button type="button" className="mini-cal-open" onClick={(event) => { event.stopPropagation(); onOpenCalendar(selectedDate, monthIdx); }}>
            Открыть календарь <Icon name="chevron" size={14} />
          </button>
        )}
      </article>

      {aside}
    </section>
  );
}

type ChatMessage = {
  id: number;
  day: string;
  sender: "teacher" | "parent" | "director";
  time: string;
  text: string;
};

type Conversation = {
  name: string;
  role: string;
  initials: string;
  tone: string;
  status: string;
  hours: string;
  replyHint: string;
  preview: string;
  time: string;
  unread: number;
  messages: ChatMessage[];
};

const initialConversations: Conversation[] = [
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
      { id: 1, day: CHAT_DAY_THU, sender: "teacher" as const, time: "16:40", text: "Анна, добрый день! Сегодня на прогулке Соня с ребятами искала первые весенние росточки, была очень увлечена." },
      { id: 2, day: CHAT_DAY_THU, sender: "parent" as const, time: "17:05", text: "Спасибо большое, Мария Сергеевна! Она дома тоже весь вечер рассказывала про весенний сад 😊" },
      { id: 3, day: CHAT_DAY_FRI, sender: "teacher" as const, time: "13:15", text: "Сегодня рисовали губкой — Соня сама смешала жёлтый и синий, очень обрадовалась, когда получился зелёный. Фотографии уже в альбоме!" },
      { id: 4, day: CHAT_DAY_FRI, sender: "parent" as const, time: "13:42", text: "Посмотрела альбом, чудесные кадры! Подскажите, на понедельник нужны резиновые сапоги?" },
      { id: 5, day: CHAT_DAY_TODAY, sender: "teacher" as const, time: "09:10", text: "Доброе утро! Да, на завтра обещают дождик, лучше принести сапожки и запасные варежки." },
      { id: 6, day: CHAT_DAY_TODAY, sender: "teacher" as const, time: "12:18", text: "Соня отлично пообедала и готовится ко сну." },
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
      { id: 1, day: CHAT_DAY_FRI, sender: "parent" as const, time: "08:30", text: "Ольга Андреевна, здравствуйте! Я положила запасные колготки в верхний отдел шкафчика." },
      { id: 2, day: CHAT_DAY_FRI, sender: "teacher" as const, time: "08:45", text: "Здравствуйте, Анна! Всё увидела и аккуратно сложила. Хорошего вам дня!" },
      { id: 3, day: CHAT_DAY_TODAY, sender: "teacher" as const, time: "09:06", text: "Доброе утро! Запасная одежда уже в шкафчике, проверила — всё на месте." },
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
      { id: 1, day: CHAT_DAY_WED, sender: "teacher" as const, time: "11:20", text: `Уважаемая Анна! Во вторник, ${NEXT_TUESDAY_LABEL}, в саду пройдёт плановый медицинский осмотр детей, дополнительная подготовка не требуется.` },
      { id: 2, day: CHAT_DAY_WED, sender: "parent" as const, time: "12:00", text: "Благодарю за предупреждение, Елена Викторовна!" },
      { id: 3, day: CHAT_DAY_YESTERDAY, sender: "teacher" as const, time: "14:15", text: `Напоминаем о родительском собрании в четверг, ${NEXT_THURSDAY_LABEL}, в 18:30 в музыкальном зале. Будем рады видеть вас!` },
    ],
  },
];

const initialTeacherConversations: Conversation[] = [
  {
    name: "Анна Ковалева",
    role: "Мама Сони · группа «Солнышко»",
    initials: "АК",
    tone: "peach",
    status: "В сети",
    hours: "Пн–Пт, 08:00–19:00",
    replyHint: "Обычно отвечает в течение 10 минут",
    preview: "Спасибо! Сапожки положили в шкафчик.",
    time: "12:40",
    unread: 1,
    messages: [
      { id: 1, day: CHAT_DAY_TODAY, sender: "parent" as const, time: "09:12", text: "Мария Сергеевна, добрый день! Соня сегодня будет после обеда, заберём в 15:30." },
      { id: 2, day: CHAT_DAY_TODAY, sender: "teacher" as const, time: "09:20", text: "Доброе утро, Анна! Хорошо, запишу. Соня уже играет с ребятами, чувствует себя отлично." },
      { id: 3, day: CHAT_DAY_TODAY, sender: "parent" as const, time: "12:40", text: "Спасибо! Сапожки положили в шкафчик." },
    ],
  },
  {
    name: "Дмитрий Орлов",
    role: "Папа Миши · группа «Солнышко»",
    initials: "ДО",
    tone: "blue",
    status: "Был(а) 15 минут назад",
    hours: "Пн–Пт, 08:00–19:00",
    replyHint: "Обычно отвечает в течение 20 минут",
    preview: "Мишу сегодня заберёт бабушка в 16:00.",
    time: "11:05",
    unread: 2,
    messages: [
      { id: 1, day: CHAT_DAY_TODAY, sender: "parent" as const, time: "08:45", text: "Здравствуйте! Миша утром немного кашлял, но температуры нет. Понаблюдайте, пожалуйста." },
      { id: 2, day: CHAT_DAY_TODAY, sender: "teacher" as const, time: "08:55", text: "Доброе утро! Хорошо, буду следить за самочувствием и напишу вам после прогулки." },
      { id: 3, day: CHAT_DAY_TODAY, sender: "parent" as const, time: "11:05", text: "Мишу сегодня заберёт бабушка в 16:00, перед ужином." },
    ],
  },
  {
    name: "Светлана Ли",
    role: "Мама Алисы · группа «Солнышко»",
    initials: "СЛ",
    tone: "sage",
    status: "В сети",
    hours: "Пн–Пт, 08:00–18:00",
    replyHint: "Обычно отвечает в течение 15 минут",
    preview: "Подскажите, во сколько завтра утренник?",
    time: "Вчера",
    unread: 0,
    messages: [
      { id: 1, day: CHAT_DAY_YESTERDAY, sender: "parent" as const, time: "16:20", text: "Мария Сергеевна, Алиса вчера была в восторге от рисования! Спасибо большое." },
      { id: 2, day: CHAT_DAY_YESTERDAY, sender: "teacher" as const, time: "16:35", text: "Очень рада! Алиса сама придумала сюжет и очень старалась. Фотографии уже в альбоме группы." },
    ],
  },
];

const initialDirectorConversations: Conversation[] = [
  {
    name: "Мария Сергеевна",
    role: "Воспитатель · группа «Солнышко»",
    initials: "МС",
    tone: "blue",
    status: "Сейчас в группе",
    hours: "Пн–Пт, 08:00–18:00",
    replyHint: "Отвечает в течение 15 минут",
    preview: "Подготовила список детей к медосмотру во вторник.",
    time: "12:34",
    unread: 1,
    messages: [
      { id: 1, day: CHAT_DAY_TODAY, sender: "director" as const, time: "09:05", text: "Мария Сергеевна, добрый день! Напомните, пожалуйста, сколько детей группы идут на медосмотр во вторник." },
      { id: 2, day: CHAT_DAY_TODAY, sender: "teacher" as const, time: "09:22", text: "Доброе утро, Елена Викторовна! Все 18 детей, родители предупреждены заранее." },
      { id: 3, day: CHAT_DAY_TODAY, sender: "director" as const, time: "09:30", text: "Спасибо. Передайте, пожалуйста, списки медсестре до среды." },
      { id: 4, day: CHAT_DAY_TODAY, sender: "teacher" as const, time: "12:34", text: "Подготовила список детей к медосмотру во вторник, занесу Светлане Юрьевне после обеда." },
    ],
  },
  {
    name: "Ольга Андреевна",
    role: "Помощник воспитателя · «Солнышко»",
    initials: "ОА",
    tone: "peach",
    status: "В сети",
    hours: "Пн–Пт, 08:00–17:30",
    replyHint: "Отвечает в течение 20 минут",
    preview: "Заказала салфетки и мыло на следующую неделю.",
    time: "11:12",
    unread: 0,
    messages: [
      { id: 1, day: CHAT_DAY_TODAY, sender: "director" as const, time: "10:40", text: "Ольга Андреевна, проверьте, пожалуйста, остатки хозяйственных товаров в группе на неделю." },
      { id: 2, day: CHAT_DAY_TODAY, sender: "teacher" as const, time: "11:12", text: "Проверила: салфетки и мыло заканчиваются. Заказала салфетки и мыло на следующую неделю у завхоза." },
    ],
  },
  {
    name: "Анна Ковалева",
    role: "Мама Сони · группа «Солнышко»",
    initials: "АК",
    tone: "sage",
    status: "В сети",
    hours: "Пн–Пт, 08:00–18:00",
    replyHint: "Обычно отвечает в течение 10 минут",
    preview: "Спасибо, будем в четверг в 18:30.",
    time: "Вчера",
    unread: 2,
    messages: [
      { id: 1, day: CHAT_DAY_YESTERDAY, sender: "director" as const, time: "14:20", text: `Анна, добрый день! В четверг, ${NEXT_THURSDAY_LABEL}, в 18:30 приглашаем вас на общее родительское собрание в музыкальный зал.` },
      { id: 2, day: CHAT_DAY_YESTERDAY, sender: "parent" as const, time: "15:02", text: "Спасибо, будем в четверг в 18:30. Подскажите, можно ли прийти с младшим ребёнком?" },
      { id: 3, day: CHAT_DAY_YESTERDAY, sender: "parent" as const, time: "15:04", text: "И ещё вопрос: собрание будет в музыкальном зале или в группе?" },
      { id: 4, day: CHAT_DAY_YESTERDAY, sender: "director" as const, time: "15:18", text: "Конечно, можно с младшим — поставим для вас дополнительное место. Собрание в музыкальном зале, вход со двора." },
    ],
  },
  {
    name: "Дмитрий Орлов",
    role: "Папа Миши · группа «Солнышко»",
    initials: "ДО",
    tone: "blue",
    status: "Был(а) 15 минут назад",
    hours: "Пн–Пт, 08:00–19:00",
    replyHint: "Обычно отвечает в течение 20 минут",
    preview: "Понял, принесём справку до пятницы.",
    time: "Вчера",
    unread: 0,
    messages: [
      { id: 1, day: CHAT_DAY_YESTERDAY, sender: "parent" as const, time: "17:10", text: "Елена Викторовна, здравствуйте! После болезни Мише нужна справка для допуска в группу?" },
      { id: 2, day: CHAT_DAY_YESTERDAY, sender: "director" as const, time: "17:26", text: "Добрый день! Да, справка от педиатра нужна. Принесите её, пожалуйста, нам на вахту до пятницы, и Миша сможет вернуться в группу." },
      { id: 3, day: CHAT_DAY_YESTERDAY, sender: "parent" as const, time: "17:40", text: "Понял, принесём справку до пятницы. Спасибо!" },
    ],
  },
];

const initialDayAlbums = [
  {
    date: formatDayMonth(ALBUM_DAY_ISOS[0]),
    weekday: weekdayOfIso(ALBUM_DAY_ISOS[0]),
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
    date: formatDayMonth(ALBUM_DAY_ISOS[1]),
    weekday: weekdayOfIso(ALBUM_DAY_ISOS[1]),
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
    date: formatDayMonth(ALBUM_DAY_ISOS[2]),
    weekday: weekdayOfIso(ALBUM_DAY_ISOS[2]),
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
    date: formatDayMonth(ALBUM_DAY_ISOS[3]),
    weekday: weekdayOfIso(ALBUM_DAY_ISOS[3]),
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
    date: formatDayMonth(REPORT_DAY_ISOS[0]),
    weekday: weekdayOfIso(REPORT_DAY_ISOS[0]),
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
    date: formatDayMonth(REPORT_DAY_ISOS[1]),
    weekday: weekdayOfIso(REPORT_DAY_ISOS[1]),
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
    date: formatDayMonth(REPORT_DAY_ISOS[2]),
    weekday: weekdayOfIso(REPORT_DAY_ISOS[2]),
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

type ChildTone = "yellow" | "blue" | "lilac" | "mint" | "coral";

type KindergartenChild = {
  id: string;
  name: string;
  age: string;
  parent: string;
  tone: ChildTone;
  groupId: string;
};

type GroupChild = KindergartenChild & { present: boolean };

const kindergartenChildren: KindergartenChild[] = [
  { id: "sun-sonya", name: "Соня Ковалева", age: "4 года", parent: "Анна Ковалева", tone: "yellow", groupId: "sun" },
  { id: "sun-misha", name: "Миша Орлов", age: "4 года", parent: "Дмитрий Орлов", tone: "blue", groupId: "sun" },
  { id: "sun-alisa", name: "Алиса Ли", age: "4 года", parent: "Светлана Ли", tone: "lilac", groupId: "sun" },
  { id: "sun-danya", name: "Даня Волков", age: "5 лет", parent: "Ирина Волкова", tone: "mint", groupId: "sun" },
  { id: "sun-eva", name: "Ева Ким", age: "4 года", parent: "Ольга Ким", tone: "coral", groupId: "sun" },
  { id: "rom-vera", name: "Вера Соколова", age: "4 года", parent: "Екатерина Соколова", tone: "mint", groupId: "romashka" },
  { id: "rom-kirill", name: "Кирилл Лебедев", age: "5 лет", parent: "Павел Лебедев", tone: "blue", groupId: "romashka" },
  { id: "rom-masha", name: "Маша Зайцева", age: "4 года", parent: "Юлия Зайцева", tone: "coral", groupId: "romashka" },
  { id: "rom-nikita", name: "Никита Павлов", age: "5 лет", parent: "Сергей Павлов", tone: "yellow", groupId: "romashka" },
  { id: "zve-artem", name: "Артём Кузнецов", age: "6 лет", parent: "Ольга Кузнецова", tone: "lilac", groupId: "zvezda" },
  { id: "zve-liza", name: "Лиза Новикова", age: "5 лет", parent: "Марина Новикова", tone: "coral", groupId: "zvezda" },
  { id: "zve-gleb", name: "Глеб Егоров", age: "6 лет", parent: "Андрей Егоров", tone: "blue", groupId: "zvezda" },
  { id: "zve-varya", name: "Варя Фёдорова", age: "5 лет", parent: "Наталья Фёдорова", tone: "yellow", groupId: "zvezda" },
  { id: "zve-sasha", name: "Саша Титов", age: "6 лет", parent: "Елена Титова", tone: "mint", groupId: "zvezda" },
  { id: "kap-maxim", name: "Максим Белов", age: "3 года", parent: "Анна Белова", tone: "blue", groupId: "kapelka" },
  { id: "kap-stesha", name: "Стеша Ильина", age: "3 года", parent: "Вера Ильина", tone: "coral", groupId: "kapelka" },
  { id: "kap-timur", name: "Тимур Хан", age: "2 года", parent: "Алина Хан", tone: "yellow", groupId: "kapelka" },
  { id: "kap-lyuba", name: "Люба Гусева", age: "3 года", parent: "Ирина Гусева", tone: "lilac", groupId: "kapelka" },
  { id: "rad-matvey", name: "Матвей Романов", age: "6 лет", parent: "Светлана Романова", tone: "mint", groupId: "raduga" },
  { id: "rad-nika", name: "Ника Соловьёва", age: "7 лет", parent: "Татьяна Соловьёва", tone: "lilac", groupId: "raduga" },
  { id: "rad-egor", name: "Егор Дроздов", age: "6 лет", parent: "Виктор Дроздов", tone: "blue", groupId: "raduga" },
  { id: "rad-anya", name: "Аня Кузьмина", age: "7 лет", parent: "Мария Кузьмина", tone: "coral", groupId: "raduga" },
  { id: "rad-lyova", name: "Лёва Богданов", age: "6 лет", parent: "Оксана Богданова", tone: "yellow", groupId: "raduga" },
];

type AttendanceMark = "present" | "absent";
type AttendanceMap = Record<string, Record<string, AttendanceMark>>;

/** Сегодняшняя реальная дата: «Понедельник, 21 декабря». */
const formatCurrentDateFull = (now: Date) =>
  `${RU_WEEKDAYS[now.getDay()]}, ${now.getDate()} ${RU_MONTHS_GENITIVE[now.getMonth()]}`;

/** Компактная сегодняшняя дата для плашки погоды: «21 декабря, пн». */
const formatCurrentDateShort = (now: Date) =>
  `${now.getDate()} ${RU_MONTHS_GENITIVE[now.getMonth()]}, ${RU_WEEKDAYS_SHORT[now.getDay()]}`;

/** Месяцы посещаемости вокруг сегодняшнего: два предыдущих, текущий (открывается по умолчанию) и следующий. */
const attendanceMonths = (() => {
  const list: { year: number; month: number; label: string; genitive: string; short: string }[] = [];
  for (let shift = -2; shift <= 1; shift++) {
    const date = new Date(TODAY_DATE.getFullYear(), TODAY_DATE.getMonth() + shift, 1);
    list.push({
      year: date.getFullYear(),
      month: date.getMonth(),
      label: `${RU_MONTHS_NOMINATIVE[date.getMonth()]} ${date.getFullYear()}`,
      genitive: RU_MONTHS_GENITIVE[date.getMonth()],
      short: RU_MONTHS_PREPOSITIONAL[date.getMonth()],
    });
  }
  return list;
})();
const DEFAULT_ATTENDANCE_MONTH_IDX = 2;

const weekDayLabels = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

const formatAttendanceDate = (iso: string) => {
  const [year, month, day] = iso.split("-").map(Number);
  const meta = attendanceMonths.find((item) => item.year === year && item.month === month - 1);
  return meta ? `${day} ${meta.genitive}` : `${day}.${String(month).padStart(2, "0")}`;
};

const isoWeekday = (iso: string) => new Date(`${iso}T00:00:00`).getDay();

const isWorkingIso = (iso: string) => {
  const weekday = isoWeekday(iso);
  return weekday !== 0 && weekday !== 6;
};

const workingDayDates = (year: number, month: number) => {
  const pad = (n: number) => String(n).padStart(2, "0");
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const dates: string[] = [];
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = `${year}-${pad(month + 1)}-${pad(day)}`;
    if (isWorkingIso(iso)) dates.push(iso);
  }
  return dates;
};

const monthDaysCount = (year: number, month: number) => new Date(year, month + 1, 0).getDate();

const hashValue = (value: string) => {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

/** Прошедшие рабочие дни месяца — по сегодняшний день включительно; после сегодняшнего — будущие дни без отметок. */
const elapsedWorkingDayDates = (year: number, month: number) => workingDayDates(year, month).filter((iso) => iso <= TODAY_ISO);

/** Правдоподобные отметки за прошедшие рабочие дни показанных месяцев (по сегодня включительно) для одного ребёнка. */
const buildChildAttendanceMarks = (childId: string, index: number): Record<string, AttendanceMark> => {
  const marks: Record<string, AttendanceMark> = {};
  attendanceMonths.forEach(({ year, month }) => {
    const days = elapsedWorkingDayDates(year, month);
    if (days.length === 0) return;
    const absentRate = 9 + (index % 5) * 3;
    let absentCount = 0;
    days.forEach((iso) => {
      const absent = hashValue(`${childId}:${iso}`) % 100 < absentRate;
      marks[iso] = absent ? "absent" : "present";
      if (absent) absentCount++;
    });
    // у каждого третьего ребёнка — короткий больничный в середине месяца
    if (index % 3 === 1) {
      const start = Math.max(0, Math.min(9, days.length - 3));
      for (let i = start; i < start + 3 && i < days.length; i++) {
        if (marks[days[i]] !== "absent") {
          marks[days[i]] = "absent";
          absentCount++;
        }
      }
    }
    // держим 1–5 пропусков в месяц: календарь остаётся правдоподобным
    if (absentCount > 5) {
      let extra = absentCount - 5;
      for (let i = days.length - 1; i >= 0 && extra > 0; i--) {
        if (marks[days[i]] === "absent") {
          marks[days[i]] = "present";
          extra--;
        }
      }
    } else if (absentCount < 2 && days.length >= 5) {
      for (let i = 0; i < days.length && absentCount < 2; i++) {
        if (marks[days[i]] !== "absent") {
          marks[days[i]] = "absent";
          absentCount++;
        }
      }
    }
  });
  return marks;
};

const buildInitialAttendance = (): AttendanceMap => {
  const map: AttendanceMap = {};
  kindergartenChildren.forEach((child, index) => {
    map[child.id] = buildChildAttendanceMarks(child.id, index);
  });
  return map;
};

const attendanceStats = (marks: Record<string, AttendanceMark> | undefined, year: number, month: number) => {
  const allDays = workingDayDates(year, month);
  const elapsedDays = allDays.filter((iso) => iso <= TODAY_ISO);
  // Прошедшие рабочие дни считаем в итог и процент; если месяц ещё впереди — показываем весь месяц без процента.
  const total = elapsedDays.length > 0 ? elapsedDays.length : allDays.length;
  const present = elapsedDays.filter((iso) => marks?.[iso] === "present").length;
  return {
    present,
    absent: Math.max(0, elapsedDays.length - present),
    total,
    percent: elapsedDays.length > 0 ? Math.round((present / elapsedDays.length) * 100) : 0,
  };
};

const monthStatsForGroup = (groupId: string, marks: AttendanceMap, year: number, month: number, list: KindergartenChild[] = kindergartenChildren) => {
  return list
    .filter((child) => child.groupId === groupId)
    .reduce((acc, child) => {
      const stats = attendanceStats(marks[child.id], year, month);
      return {
        present: acc.present + stats.present,
        total: acc.total + stats.total,
        children: acc.children + 1,
      };
    }, { present: 0, total: 0, children: 0 });
};

const childrenOfGroup = (groupId: string, list: KindergartenChild[] = kindergartenChildren) =>
  list.filter((child) => child.groupId === groupId);

const childrenCountLabel = (count: number) => {
  const tail = count % 100;
  if (tail >= 11 && tail <= 14) return "детей";
  const last = count % 10;
  if (last === 1) return "ребёнок";
  if (last >= 2 && last <= 4) return "ребёнка";
  return "детей";
};

const absentWord = (count: number) => (count === 1 ? "отсутствует" : "отсутствуют");

const groupTitle = (groupId: string) => `Группа «${initialKindergartenGroups.find((group) => group.id === groupId)?.name ?? "Солнышко"}»`;

const groupNameOf = (group: { name: string }) => `Группа «${group.name}»`;

/** «Кузнецова Наталья Игоревна» → «Наталья Игоревна» для карточек групп и шапки. */
const shortTeacherName = (fullName: string) => {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 3) return `${parts[1]} ${parts[2]}`;
  return parts.join(" ");
};

const groupsCountLabel = (count: number) => {
  const last = count % 100;
  const lastDigit = count % 10;
  if (last >= 11 && last <= 14) return "групп";
  if (lastDigit === 1) return "группа";
  if (lastDigit >= 2 && lastDigit <= 4) return "группы";
  return "групп";
};

const NEW_GROUP_CHILDREN: { name: string; age: string; parent: string }[] = [
  { name: "Тихон Мельников", age: "3 года", parent: "Марина Мельникова" },
  { name: "Ася Гринько", age: "4 года", parent: "Ольга Гринько" },
  { name: "Лев Шульц", age: "3 года", parent: "Ирина Шульц" },
];

type ChildReport = {
  appetite: string;
  sleep: string;
  moodLevel: string;
  temperature: string;
  daySummary: string;
  filled: boolean;
};

const initialChildReports: Record<string, ChildReport> = {
  "Соня Ковалева": {
    appetite: initialReports[0].appetite,
    sleep: initialReports[0].sleep,
    moodLevel: initialReports[0].moodLevel,
    temperature: initialReports[0].temperature,
    daySummary: initialReports[0].daySummary,
    filled: true,
  },
  "Миша Орлов": {
    appetite: "Хороший",
    sleep: "Нормальный",
    moodLevel: "Отличное",
    temperature: "36,6 °C",
    daySummary: "Миша сегодня был очень активным: на зарядке выполнял все упражнения, на прогулке играл в футбол с ребятами. Кашель за день не появился, чувствует себя хорошо.",
    filled: true,
  },
  "Алиса Ли": {
    appetite: "Хороший",
    sleep: "Хороший",
    moodLevel: "Отличное",
    temperature: "36,5 °C",
    daySummary: "Алиса помогала готовить материалы к занятию, уверенно отвечала на вопросы и нарисовала радугу для группы. День прошёл спокойно и творчески.",
    filled: true,
  },
  "Даня Волков": {
    appetite: "Нормальный",
    sleep: "Нормальный",
    moodLevel: "Нормальное",
    temperature: "36,7 °C",
    daySummary: "",
    filled: false,
  },
  "Ева Ким": {
    appetite: "Хороший",
    sleep: "Хороший",
    moodLevel: "Отличное",
    temperature: "36,4 °C",
    daySummary: "Ева выучила новую песенку и с удовольствием выступала перед группой. Аппетит хороший, на прогулке много двигалась.",
    filled: true,
  },
};

const directorReportDays = REPORT_DAY_ISOS.map((iso, index) => ({
  iso,
  date: formatDayMonth(iso),
  weekday: weekdayOfIso(iso),
  label: index === 0 ? "Сегодня" : "",
}));

type DirectorDayReport = ChildReport & { photo?: string };

const demoDirectorReportPhotos = ["./photo-walk.webp", "./photo-painting.webp", "./photo-storytime.webp", "./photo-blocks.webp"];

const demoDirectorReportSummaries = [
  (groupName: string) => `День в группе «${groupName}» прошёл спокойно и дружно: занятия, прогулка на свежем воздухе и игры с ребятами. Ребёнок чувствовал себя хорошо, настроение ровное.`,
  (groupName: string) => `Сегодня в группе «${groupName}» занимались творчеством и учились работать в команде. На прогулке наблюдали за весенними изменениями в природе. Настроение хорошее, аппетит в норме.`,
  (groupName: string) => `Утро в группе «${groupName}» началось с зарядки, затем были развивающие занятия и прогулка. После обеда ребята отдыхали, а вечером рисовали и играли. День прошёл спокойно.`,
];

/** Демо-отчёт ребёнка из группы, по которой нет ручного состояния: стабилен для пары «ребёнок + дата». */
const buildDemoDirectorReport = (child: KindergartenChild, group: KindergartenGroup, iso: string, filledOverride?: boolean): DirectorDayReport => {
  const seed = hashValue(`${child.id}:${iso}`);
  const threshold = Math.max(0, Math.min(100, group.reports));
  const filled = filledOverride ?? (seed % 100 < threshold);
  if (!filled) {
    return { appetite: "Нормальный", sleep: "Нормальный", moodLevel: "Нормальное", temperature: "36,6 °C", daySummary: "", filled: false };
  }
  const pick = (values: string[], shift: number) => values[(seed >>> shift) % values.length];
  const hasPhoto = (seed >>> 9) % 100 < 65;
  const summaryIndex = (seed >>> 5) % demoDirectorReportSummaries.length;
  return {
    appetite: pick(["Хороший", "Хороший", "Нормальный"], 3),
    sleep: pick(["Хороший", "Хороший", "Нормальный"], 7),
    moodLevel: pick(["Отличное", "Отличное", "Нормальное"], 11),
    temperature: pick(["36,4 °C", "36,5 °C", "36,6 °C", "36,7 °C"], 13),
    daySummary: demoDirectorReportSummaries[summaryIndex](group.name),
    filled: true,
    photo: hasPhoto ? demoDirectorReportPhotos[(seed >>> 17) % demoDirectorReportPhotos.length] : undefined,
  };
};

type RegistrationStatus = "На проверке" | "Подтверждено · Доступ открыт" | "Отклонено";

type PendingRegistration = {
  id: number;
  parentName: string;
  childName: string;
  childAge: string;
  group: string;
  phone: string;
  phoneVerified: boolean;
  received: string;
  note: string;
  status: RegistrationStatus;
};

const initialPendingRegistrations: PendingRegistration[] = [
  {
    id: 1,
    parentName: "Наталья Смирнова",
    childName: "Тимофей Смирнов",
    childAge: "3 года",
    group: "Группа «Ромашка»",
    phone: "+7 916 244-18-03",
    phoneVerified: true,
    received: "Сегодня, 08:42",
    note: "Мальчик впервые идёт в садик, просят мягкую адаптацию.",
    status: "На проверке",
  },
  {
    id: 2,
    parentName: "Алексей Морозов",
    childName: "Полина Морозова",
    childAge: "5 лет",
    group: "Группа «Звёздочки»",
    phone: "+7 925 701-56-90",
    phoneVerified: true,
    received: "Вчера, 19:10",
    note: "Переходят из другого садика, справка о здоровье приложена.",
    status: "На проверке",
  },
  {
    id: 3,
    parentName: "Ирина Волкова",
    childName: "Артём Волков",
    childAge: "4 года",
    group: "Группа «Капелька»",
    phone: "+7 903 880-14-27",
    phoneVerified: true,
    received: "Вчера, 16:35",
    note: "",
    status: "На проверке",
  },
  {
    id: 4,
    parentName: "Ольга Ким",
    childName: "Ева Ким",
    childAge: "4 года",
    group: "Группа «Солнышко»",
    phone: "+7 903 118-77-42",
    phoneVerified: false,
    received: "Сегодня, 12:05",
    note: "Код из SMS ещё не введён — телефон не подтверждён.",
    status: "На проверке",
  },
];

type TeacherPosition = "Воспитатель" | "Старший воспитатель" | "Младший воспитатель";

type TeacherAppointmentMode = "replace" | "expand";

type TeacherApplicationStatus = "На проверке" | "Одобрено · Доступ открыт" | "Отклонено";

type TeacherApplication = {
  id: number;
  teacherName: string;
  position: TeacherPosition;
  phone: string;
  phoneVerified: boolean;
  kindergarten: string;
  mode: TeacherAppointmentMode;
  groupId: string | null;
  replaceTeacher: string;
  newGroupName: string;
  note: string;
  received: string;
  status: TeacherApplicationStatus;
};

const initialTeacherApplications: TeacherApplication[] = [
  {
    id: 101,
    teacherName: "Кузнецова Наталья Игоревна",
    position: "Старший воспитатель",
    phone: "+7 916 340-55-12",
    phoneVerified: true,
    kindergarten: "Детский сад №12 «Радуга»",
    mode: "replace",
    groupId: "zvezda",
    replaceTeacher: "Ольга Смирнова",
    newGroupName: "",
    note: `Ольга Смирнова уволилась ${formatDayMonth(REPORT_DAY_ISOS[1])}, группу нужно принять с понедельника. Стаж 9 лет, вела подготовительную группу.`,
    received: "Сегодня, 07:55",
    status: "На проверке",
  },
  {
    id: 102,
    teacherName: "Ершова Дарья Павловна",
    position: "Воспитатель",
    phone: "+7 903 617-24-88",
    phoneVerified: true,
    kindergarten: "Детский сад №12 «Радуга»",
    mode: "expand",
    groupId: null,
    replaceTeacher: "",
    newGroupName: "Облачко",
    note: "Открываем группу для детей 3–4 лет при расширении садика, воспитатель нужен с первого дня.",
    received: "Вчера, 18:20",
    status: "На проверке",
  },
];

type RetiredTeacher = {
  id: number;
  name: string;
  group: string;
  since: string;
  reason: string;
};

const initialRetiredTeachers: RetiredTeacher[] = [
  { id: 1, name: "Тамара Ильинична Мороз", group: "Радуга", since: formatDayMonth(ALBUM_DAY_ISOS[3]), reason: "перевод в другой садик" },
];

type KindergartenGroup = {
  id: string;
  name: string;
  teacher: string;
  extraTeachers?: string[];
  assistant: string;
  age: string;
  children: number;
  present: number;
  reports: number;
  requests: number;
  tone: "yellow" | "blue" | "lilac" | "mint" | "coral";
};

const initialKindergartenGroups: KindergartenGroup[] = [
  { id: "sun", name: "Солнышко", teacher: "Мария Сергеевна", assistant: "Ольга Андреевна", age: "3–4 года", children: 18, present: 16, reports: 80, requests: 3, tone: "yellow" },
  { id: "romashka", name: "Ромашка", teacher: "Анна Викторовна", assistant: "Галина Петровна", age: "4–5 лет", children: 17, present: 16, reports: 94, requests: 2, tone: "lilac" },
  { id: "zvezda", name: "Звёздочки", teacher: "Ольга Смирнова", assistant: "Мария Алексеевна", age: "5–6 лет", children: 18, present: 17, reports: 89, requests: 1, tone: "blue" },
  { id: "kapelka", name: "Капелька", teacher: "Татьяна Петровна", assistant: "Оксана Юрьевна", age: "2–3 года", children: 14, present: 13, reports: 93, requests: 0, tone: "mint" },
  { id: "raduga", name: "Радуга", teacher: "Ирина Васильевна", assistant: "Светлана Николаевна", age: "6–7 лет", children: 17, present: 16, reports: 100, requests: 3, tone: "coral" },
];

type Announcement = {
  id: number;
  title: string;
  target: string;
  text: string;
  date: string;
  author: string;
};

const initialAnnouncements: Announcement[] = [
  {
    id: 1,
    title: "Родительское собрание",
    target: "Все группы",
    text: `В четверг, ${NEXT_THURSDAY_LABEL}, в 18:30 состоится общее родительское собрание в музыкальном зале. Обсудим новогодние праздники и зимний режим работы садика.`,
    date: "Сегодня, 09:15",
    author: "Елена Викторовна",
  },
  {
    id: 2,
    title: "Зимний субботник",
    target: "Группа «Солнышко»",
    text: `В субботу, ${NEXT_SATURDAY_LABEL}, приглашаем родителей помочь украсить группу и участок к Новому году. Начало в 10:00, перчатки и инвентарь выдадим на месте.`,
    date: "Вчера, 17:40",
    author: "Елена Викторовна",
  },
];

const notifications = [
  { id: 1, day: CHAT_DAY_TODAY, time: "14:20", category: "Подготовка", title: "Одежда для завтрашней прогулки", text: "Положите в шкафчик резиновые сапоги и запасные варежки. После дождя группа пойдёт исследовать весенние лужи.", tone: "yellow", icon: "walk" as IconName },
  { id: 2, day: CHAT_DAY_TODAY, time: "10:15", category: "Встреча", title: "Родительское собрание", text: `В четверг, ${NEXT_THURSDAY_LABEL}, в 18:30 состоится встреча в музыкальном зале. Обсудим новогодние праздники и зимний режим работы.`, tone: "coral", icon: "calendar" as IconName },
  { id: 3, day: CHAT_DAY_FRI, time: "16:40", category: "Мероприятие", title: "Новогодний праздник", text: `Праздник группы пройдёт ${NEXT_THURSDAY_LABEL} в 10:00. Для выступления понадобится светлая футболка.`, tone: "lilac", icon: "sun" as IconName },
  { id: 4, day: CHAT_DAY_FRI, time: "12:05", category: "Новый отчёт", title: "Отчёт за пятницу готов", text: "Мария Сергеевна добавила наблюдения о занятии по рисованию и 8 новых фотографий.", tone: "mint", icon: "document" as IconName },
  { id: 5, day: CHAT_DAY_THU, time: "17:25", category: "Фотографии", title: "Добавлены фотографии с прогулки", text: "В альбоме «Прогулка после дождя» доступно 15 новых фотографий.", tone: "blue", icon: "gallery" as IconName },
  { id: 6, day: CHAT_DAY_WED, time: "09:10", category: "Здоровье", title: "Плановый осмотр", text: "Во вторник детей осмотрит медицинский работник. Дополнительная подготовка не требуется.", tone: "coral", icon: "pulse" as IconName },
];

type ParentFeedKind = "event" | "announcement" | "notification";

type ParentFeedItem = {
  key: string;
  kind: ParentFeedKind;
  readable: boolean;
  title: string;
  label: string;
  time: string;
  text: string;
  tone: "yellow" | "coral" | "lilac" | "mint" | "blue";
  icon: IconName;
  isoDate?: string;
};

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

const readImageFiles = async (files: FileList | null) => {
  if (!files || files.length === 0) return [] as string[];
  const images = Array.from(files).filter((file) => file.type.startsWith("image/"));
  const urls = await Promise.all(images.map((file) => new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  })));
  return urls.filter(Boolean);
};

function TeacherRequestCard({ item, onStatus, onNote }: {
  item: ParentRequestItem;
  onStatus: (id: number, status: "Принято" | "Выполнено") => void;
  onNote: (id: number, note: string) => void;
}) {
  const [noteOpen, setNoteOpen] = useState(false);
  const [draft, setDraft] = useState("");

  const saveNote = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onNote(item.id, `Мария Сергеевна: ${trimmed}`);
    setDraft("");
    setNoteOpen(false);
  };

  return (
    <article className="panel request-card teacher-request-card">
      <div className="request-card-top">
        <div className="request-card-meta">
          <span className="request-cat-pill">{item.category}</span>
          <small>{item.when}</small>
        </div>
        <span className={`request-status ${item.status === "Выполнено" ? "done" : item.status === "Принято" ? "accepted" : "pending"}`}>
          {item.status}
        </span>
      </div>
      <div className="request-child-line">
        <i />
        <strong>{item.childName ?? "Соня Ковалева"}</strong>
        <span>· {item.parentName ?? "Анна Ковалева"}</span>
      </div>
      <p className="request-card-text">{item.text}</p>
      {item.staffNote && <p className="request-staff-note">{item.staffNote}</p>}
      {noteOpen && (
        <div className="request-comment-form">
          <input
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Например: дала сироп в 13:00, всё в порядке"
            autoFocus
          />
          <div>
            <button type="button" className="request-comment-save" onClick={saveNote} disabled={!draft.trim()}>Сохранить</button>
            <button type="button" className="request-comment-cancel" onClick={() => { setNoteOpen(false); setDraft(""); }}>Отмена</button>
          </div>
        </div>
      )}
      <div className="request-card-actions teacher-request-actions">
        {item.status === "Ожидает" && (
          <button type="button" className="request-action-btn accept" onClick={() => onStatus(item.id, "Принято")}>
            <Icon name="check" size={14} /> Принять в работу
          </button>
        )}
        {item.status !== "Выполнено" && (
          <button type="button" className="request-action-btn" onClick={() => onStatus(item.id, "Выполнено")}>
            <Icon name="check" size={14} /> Отметить выполненным
          </button>
        )}
        {item.status === "Выполнено" && <span className="request-done-label">Просьба выполнена</span>}
        <button type="button" className="request-note-btn" onClick={() => setNoteOpen((open) => !open)}>
          <Icon name="message" size={14} /> {item.staffNote ? "Изменить комментарий" : "Добавить комментарий воспитателя"}
        </button>
      </div>
    </article>
  );
}

function ChildReportEditor({ child, report, onSave, teacherName, teacherGroup }: {
  child: string;
  report: ChildReport;
  onSave: (report: ChildReport) => void;
  teacherName: string;
  teacherGroup: string;
}) {
  const [editing, setEditing] = useState(false);
  const [appetite, setAppetite] = useState(report.appetite);
  const [sleep, setSleep] = useState(report.sleep);
  const [moodLevel, setMoodLevel] = useState(report.moodLevel);
  const [temperature, setTemperature] = useState(report.temperature);
  const [summary, setSummary] = useState(report.daySummary);
  const canSave = summary.trim().length > 3;

  const startEditing = () => {
    setAppetite(report.appetite);
    setSleep(report.sleep);
    setMoodLevel(report.moodLevel);
    setTemperature(report.temperature);
    setSummary(report.daySummary);
    setEditing(true);
  };

  const cancelEditing = () => {
    setAppetite(report.appetite);
    setSleep(report.sleep);
    setMoodLevel(report.moodLevel);
    setTemperature(report.temperature);
    setSummary(report.daySummary);
    setEditing(false);
  };

  return (
    <form
      className="report-form child-report-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (!editing || !canSave) return;
        onSave({ appetite, sleep, moodLevel, temperature, daySummary: summary.trim(), filled: true });
        setEditing(false);
      }}
    >
      <div className="report-form-heading">
        <div className="avatar avatar-teacher">М</div>
        <p><strong>Отчёт о дне · {child}</strong><span>{teacherName} · воспитатель группы «{teacherGroup}»</span></p>
      </div>

      {!editing ? (
        <>
          <div className="report-day-summary single-report-box">
            <p className="overline">Итоги дня (единый текст отчёта)</p>
            <p>{report.daySummary?.trim() ? report.daySummary : "Отчёт ещё не заполнен. Нажмите «Редактировать отчёт», чтобы заполнить его для родителя."}</p>
          </div>
          <div className="report-form-actions">
            <button type="button" className="edit-report-button" onClick={startEditing}>
              <Icon name="document" size={16} />{report.filled ? "Редактировать отчёт" : "Заполнить отчёт"}
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="report-degree-grid">
            <div className="degree-group">
              <span>Аппетит</span>
              <div className="degree-pills">
                {["Плохой", "Нормальный", "Хороший"].map((opt) => (
                  <button type="button" key={opt} className={appetite === opt ? "active" : ""} onClick={() => setAppetite(opt)}>{opt}</button>
                ))}
              </div>
            </div>
            <div className="degree-group">
              <span>Дневной сон</span>
              <div className="degree-pills">
                {["Плохой", "Нормальный", "Хороший"].map((opt) => (
                  <button type="button" key={opt} className={sleep === opt ? "active" : ""} onClick={() => setSleep(opt)}>{opt}</button>
                ))}
              </div>
            </div>
            <div className="degree-group">
              <span>Настроение</span>
              <div className="degree-pills">
                {["Плохое", "Нормальное", "Отличное"].map((opt) => (
                  <button type="button" key={opt} className={moodLevel === opt ? "active" : ""} onClick={() => setMoodLevel(opt)}>{opt}</button>
                ))}
              </div>
            </div>
            <div className="degree-group">
              <span>Температура</span>
              <div className="degree-pills">
                {["36,4 °C", "36,5 °C", "36,6 °C", "36,7 °C", "36,8 °C", "37,0+ °C"].map((opt) => (
                  <button type="button" key={opt} className={temperature === opt ? "active" : ""} onClick={() => setTemperature(opt)}>{opt}</button>
                ))}
              </div>
            </div>
          </div>

          <label>
            <span>Итоги дня (единый текст отчёта)</span>
            <textarea
              key={`${child}-day-summary`}
              className="report-single-textarea"
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
              placeholder="Напишите, как прошёл день ребёнка: занятия, прогулка, аппетит, сон и настроение..."
              required
            />
          </label>
          <div className="report-form-actions">
            <button type="button" onClick={cancelEditing}>Отменить</button>
            <button type="submit" disabled={!canSave}>Сохранить отчёт</button>
          </div>
        </>
      )}
    </form>
  );
}

function AttendanceMonthSwitch({ monthIdx, onChange }: { monthIdx: number; onChange: (next: number) => void }) {
  return (
    <div className="att-month-switch">
      <button
        type="button"
        className="att-month-btn prev"
        onClick={() => onChange(Math.max(0, monthIdx - 1))}
        disabled={monthIdx === 0}
        aria-label="Предыдущий месяц"
      >
        <Icon name="chevron" size={16} />
      </button>
      <span>{attendanceMonths[monthIdx].label}</span>
      <button
        type="button"
        className="att-month-btn next"
        onClick={() => onChange(Math.min(attendanceMonths.length - 1, monthIdx + 1))}
        disabled={monthIdx === attendanceMonths.length - 1}
        aria-label="Следующий месяц"
      >
        <Icon name="chevron" size={16} />
      </button>
    </div>
  );
}

function AttendanceCalendar({
  monthIdx,
  marks,
  onSelect,
  selectedIso,
  caption,
}: {
  monthIdx: number;
  marks: Record<string, AttendanceMark> | undefined;
  onSelect?: (iso: string) => void;
  selectedIso?: string | null;
  caption?: string;
}) {
  const { year, month, genitive } = attendanceMonths[monthIdx];
  const cells = buildMonthCells(year, month);
  return (
    <div className="att-calendar">
      {caption && <p className="att-calendar-caption">{caption}</p>}
      <div className="att-weekdays">
        {weekDayLabels.map((day) => <span key={day}>{day}</span>)}
      </div>
      <div className={`att-grid${onSelect ? " editable" : ""}`}>
        {cells.map((cell) => {
          const today = cell.isoDate === TODAY_ISO;
          if (cell.outside) {
            return <span className="att-cell outside" key={cell.isoDate}>{cell.day}</span>;
          }
          if (!isWorkingIso(cell.isoDate)) {
            return <span className={`att-cell weekend${today ? " today" : ""}`} key={cell.isoDate}><b>{cell.day}</b></span>;
          }
          const mark = marks?.[cell.isoDate];
          const upcoming = cell.isoDate > TODAY_ISO;
          const state = mark === "present" ? "present" : mark === "absent" ? "absent" : upcoming ? "future" : "unmarked";
          const label = mark === "present" ? "Присутствовал" : mark === "absent" ? "Отсутствовал" : upcoming ? "Будущий день" : "Без отметки";
          const chosen = selectedIso === cell.isoDate;
          const content = (
            <>
              <b>{cell.day}</b>
              <i aria-hidden="true">{mark === "present" ? "✓" : mark === "absent" ? "✕" : "·"}</i>
            </>
          );
          if (!onSelect) {
            return (
              <span className={`att-cell ${state}${today ? " today" : ""}`} key={cell.isoDate} title={`${cell.day} ${genitive} — ${label}`}>
                {content}
              </span>
            );
          }
          return (
            <button
              type="button"
              className={`att-cell ${state}${today ? " today" : ""}${chosen ? " selected" : ""}`}
              key={cell.isoDate}
              onClick={() => onSelect(cell.isoDate)}
              aria-pressed={chosen}
              aria-label={`${cell.day} ${genitive}: ${label}. Нажмите, чтобы выбрать этот день`}
            >
              {content}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AttendanceLegend() {
  return (
    <div className="att-legend">
      <span><i className="att-dot present" /> Присутствовал</span>
      <span><i className="att-dot absent" /> Отсутствовал</span>
      <span><i className="att-dot weekend" /> Выходной</span>
      <span><i className="att-dot future" /> Будущий день</span>
    </div>
  );
}

function AttendanceSummary({
  title,
  present,
  total,
  year,
  month,
  female,
  note,
}: {
  title: string;
  present: number;
  total: number;
  year: number;
  month: number;
  female?: boolean;
  note?: string;
}) {
  const elapsed = elapsedWorkingDayDates(year, month).length;
  const percent = elapsed > 0 ? Math.round((present / elapsed) * 100) : 0;
  const absent = elapsed > 0 ? Math.max(0, elapsed - present) : 0;
  const weekends = Math.max(0, monthDaysCount(year, month) - workingDayDates(year, month).length);
  return (
    <article className="panel att-summary-panel">
      <p className="overline">{title}</p>
      <div className="att-summary-main">
        <strong>{present}/{total}</strong>
        <span>рабочих дней</span>
      </div>
      <div className="att-progress"><i style={{ width: `${percent}%` }} /></div>
      <div className="att-summary-percent"><strong>{percent}%</strong><span>посещаемость за месяц</span></div>
      <div className="att-summary-rows">
        <div><span className="att-dot present" /> {female ? "Присутствовала" : "Присутствовал"} <strong>{present}</strong></div>
        <div><span className="att-dot absent" /> {female ? "Отсутствовала" : "Отсутствовал"} <strong>{absent}</strong></div>
        <div><span className="att-dot weekend" /> Выходные дни <strong>{weekends}</strong></div>
      </div>
      {note && <p className="att-summary-note">{note}</p>}
    </article>
  );
}

type SavedAuth = {
  stage?: AuthStage;
  profile?: RegistrationProfile;
  regRole?: "parent" | "teacher";
  teacherDraft?: TeacherApplication | null;
};

const readSavedAuth = (): SavedAuth => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved) as SavedAuth;
  } catch {
    // ignore storage errors
  }
  return {};
};

const KINDERGARTEN_OPTIONS = ["Детский сад №12 «Радуга»"];

const TEACHER_POSITIONS: TeacherPosition[] = ["Воспитатель", "Старший воспитатель", "Младший воспитатель"];

const todayTimeLabel = () => {
  const now = new Date();
  const time = now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  return `Сегодня, ${time}`;
};

function TeacherRegistrationForm({
  groups,
  initial,
  initialStep,
  onSubmit,
}: {
  groups: KindergartenGroup[];
  initial: TeacherApplication | null;
  initialStep: 1 | 2;
  onSubmit: (draft: Omit<TeacherApplication, "id" | "received" | "status">) => void;
}) {
  const [step, setStep] = useState<1 | 2>(initialStep);
  const [name, setName] = useState(initial?.teacherName ?? "");
  const [position, setPosition] = useState<TeacherPosition>(initial?.position ?? "Воспитатель");
  const [phone, setPhone] = useState(initial?.phone ?? "");
  const [phoneVerified, setPhoneVerified] = useState(Boolean(initial?.phoneVerified));
  const [kindergarten, setKindergarten] = useState(initial?.kindergarten ?? KINDERGARTEN_OPTIONS[0]);
  const [groupId, setGroupId] = useState(initial?.groupId ?? groups[0]?.id ?? "");
  const [sentCode, setSentCode] = useState<string | null>(null);
  const [codeInput, setCodeInput] = useState("");
  const [codeTimer, setCodeTimer] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (codeTimer <= 0) return;
    const id = window.setTimeout(() => setCodeTimer((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [codeTimer]);

  const targetGroup = groups.find((group) => group.id === groupId) ?? groups[0];

  const sendVerificationCode = () => {
    setError("");
    if (name.trim().split(/\s+/).filter(Boolean).length < 2) {
      setError("Укажите, пожалуйста, ваши имя, отчество и фамилию.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 8) {
      setError("Введите корректный номер телефона для получения кода.");
      return;
    }
    setSentCode(String(Math.floor(1000 + Math.random() * 9000)));
    setCodeInput("");
    setCodeTimer(60);
  };

  const verifyPhone = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (name.trim().split(/\s+/).filter(Boolean).length < 2) {
      setError("Укажите ФИО воспитателя — так он попадёт в заявку директору.");
      return;
    }
    if (!sentCode) {
      setError("Сначала запросите идентификационный код на ваш номер.");
      return;
    }
    if (codeInput.trim() !== sentCode) {
      setError("Неверный код. Проверьте цифры из SMS и попробуйте снова.");
      return;
    }
    setPhoneVerified(true);
    setStep(2);
  };

  const submitApplication = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!targetGroup) {
      setError("Выберите группу детского сада.");
      return;
    }
    onSubmit({
      teacherName: name.trim(),
      position,
      phone,
      phoneVerified,
      kindergarten,
      mode: "replace",
      groupId: targetGroup.id,
      replaceTeacher: targetGroup.teacher ?? "",
      newGroupName: "",
      note: "",
    });
  };

  return (
    <>
      <div className="auth-steps" role="tablist" aria-label="Шаги регистрации воспитателя">
        <button
          type="button"
          className={`auth-step-pill ${step === 1 ? "active" : ""} ${phoneVerified ? "done" : ""}`}
          onClick={() => setStep(1)}
        >
          <b>1</b> Личность и телефон {phoneVerified && "✓"}
        </button>
        <button
          type="button"
          className={`auth-step-pill ${step === 2 ? "active" : ""}`}
          disabled={!phoneVerified}
          onClick={() => phoneVerified && setStep(2)}
        >
          <b>2</b> Садик и группа
        </button>
        <span className="auth-step-pill">
          <b>3</b> Проверка директора
        </span>
      </div>

      {step === 1 ? (
        <form className="auth-form" onSubmit={verifyPhone}>
          <h1>Регистрация воспитателя</h1>
          <p className="auth-subtitle">Подтвердите личность по коду из SMS — директор увидит заявку с проверенным номером телефона.</p>

          <label className="auth-field">
            <span>ФИО воспитателя</span>
            <input
              type="text"
              placeholder="Например, Иванова Мария Петровна"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>

          <label className="auth-field">
            <span>Должность</span>
            <select value={position} onChange={(event) => setPosition(event.target.value as TeacherPosition)}>
              {TEACHER_POSITIONS.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>

          <div className="auth-phone-row">
            <label className="auth-field">
              <span>Номер телефона</span>
              <input
                type="tel"
                placeholder="+7 999 123-45-67"
                value={phone}
                onChange={(event) => { setPhone(event.target.value); setPhoneVerified(false); }}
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
                onChange={(event) => setCodeInput(event.target.value.replace(/\D/g, ""))}
              />
            </label>
          )}

          {error && <p className="auth-error">{error}</p>}

          <div className="auth-actions">
            <button type="submit" className="auth-primary-btn" disabled={!sentCode}>
              Подтвердить номер и выбрать группу
            </button>
          </div>
        </form>
      ) : (
        <form className="auth-form" onSubmit={submitApplication}>
          <div className="verified-phone-banner">
            <Icon name="check" size={15} />
            <span>Телефон <strong>{phone}</strong> подтверждён</span>
          </div>
          <h1>Садик и группа</h1>
          <p className="auth-subtitle">Выберите детский сад и группу, в которой будете работать.</p>

          <label className="auth-field">
            <span>Детский сад</span>
            <select value={kindergarten} onChange={(event) => setKindergarten(event.target.value)}>
              {KINDERGARTEN_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>

          <label className="auth-field">
            <span>Группа</span>
            <select value={groupId} onChange={(event) => setGroupId(event.target.value)}>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name} · {group.age}
                </option>
              ))}
            </select>
          </label>

          {error && <p className="auth-error">{error}</p>}

          <div className="auth-actions split">
            <button type="button" className="auth-secondary-btn" onClick={() => setStep(1)}>
              ← Назад
            </button>
            <button type="submit" className="auth-primary-btn">
              Отправить заявку директору
            </button>
          </div>
        </form>
      )}
    </>
  );
}

export default function App() {
  const [authStage, setAuthStage] = useState<AuthStage>(() => readSavedAuth().stage ?? "register");
  const [profile, setProfile] = useState<RegistrationProfile>(() => readSavedAuth().profile ?? emptyProfile);
  const [regRole, setRegRole] = useState<"parent" | "teacher">(() => readSavedAuth().regRole ?? "parent");
  const [teacherDraft, setTeacherDraft] = useState<TeacherApplication | null>(() => readSavedAuth().teacherDraft ?? null);
  const [teacherApplications, setTeacherApplications] = useState<TeacherApplication[]>(() => {
    const draft = readSavedAuth().teacherDraft;
    if (draft && !initialTeacherApplications.some((item) => item.id === draft.id)) {
      return [draft, ...initialTeacherApplications];
    }
    return initialTeacherApplications;
  });
  const [groups, setGroups] = useState<KindergartenGroup[]>(initialKindergartenGroups);
  const [childrenList, setChildrenList] = useState<KindergartenChild[]>(kindergartenChildren);
  const [retiredTeachers, setRetiredTeachers] = useState<RetiredTeacher[]>(initialRetiredTeachers);
  const [teacherGroupId, setTeacherGroupId] = useState("sun");
  const [teacherIdentityName, setTeacherIdentityName] = useState("Мария Сергеевна");
  const [teacherIdentityPosition, setTeacherIdentityPosition] = useState("Воспитатель");
  const [staffFormOpen, setStaffFormOpen] = useState(false);
  const [staffMode, setStaffMode] = useState<TeacherAppointmentMode>("replace");
  const [staffName, setStaffName] = useState("");
  const [staffPosition, setStaffPosition] = useState<TeacherPosition>("Воспитатель");
  const [staffPhone, setStaffPhone] = useState("");
  const [staffGroupId, setStaffGroupId] = useState("sun");
  const [staffExpandTarget, setStaffExpandTarget] = useState<"existing" | "new">("existing");
  const [staffNewGroup, setStaffNewGroup] = useState("");
  const [staffNote, setStaffNote] = useState("");
  const [staffNotice, setStaffNotice] = useState("");
  const [regStep, setRegStep] = useState<1 | 2>(1);
  const [teacherStartStep, setTeacherStartStep] = useState<1 | 2>(1);
  const [sentCode, setSentCode] = useState<string | null>(null);
  const [codeInput, setCodeInput] = useState("");
  const [codeTimer, setCodeTimer] = useState(0);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ stage: authStage, profile, regRole, teacherDraft }));
    } catch {
      // ignore storage errors
    }
  }, [authStage, profile, regRole, teacherDraft]);

  useEffect(() => {
    if (codeTimer <= 0) return;
    const id = window.setTimeout(() => setCodeTimer((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [codeTimer]);

  const [active, setActive] = useState("Главная");
  const [roleMode, setRoleMode] = useState<RoleMode>("parent");
  const [today, setToday] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => {
      setToday((prev) => {
        const next = new Date();
        return prev.toDateString() === next.toDateString() ? prev : next;
      });
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);
  const [attendance, setAttendance] = useState<AttendanceMap>(() => buildInitialAttendance());
  const [attendanceMonthIdx, setAttendanceMonthIdx] = useState(DEFAULT_ATTENDANCE_MONTH_IDX);
  const [attendanceChild, setAttendanceChild] = useState<string | null>(null);
  const [attendanceDate, setAttendanceDate] = useState<string | null>(null);
  const [attendanceEditing, setAttendanceEditing] = useState(false);
  const [attendanceDraft, setAttendanceDraft] = useState<AttendanceMark | null>(null);
  const [attendanceNotice, setAttendanceNotice] = useState("");
  const [directorAttendanceGroup, setDirectorAttendanceGroup] = useState<string | null>(null);
  const [directorAttendanceChild, setDirectorAttendanceChild] = useState<string | null>(null);
  const [directorReportsGroup, setDirectorReportsGroup] = useState<string | null>(null);
  const [directorReportsChild, setDirectorReportsChild] = useState<string | null>(null);
  const [directorReportsDay, setDirectorReportsDay] = useState(0);
  const [directorRequestsFilter, setDirectorRequestsFilter] = useState<"Все" | "Ожидает" | "Принято" | "Выполнено">("Все");
  const [directorRosterGroup, setDirectorRosterGroup] = useState<string | null>(null);
  const [childReports, setChildReports] = useState(initialChildReports);
  const [selectedReportChild, setSelectedReportChild] = useState("Соня Ковалева");
  const [childReportNotice, setChildReportNotice] = useState("");
  const [pendingRegistrations, setPendingRegistrations] = useState(initialPendingRegistrations);
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [announcementTitle, setAnnouncementTitle] = useState("");
  const [announcementTarget, setAnnouncementTarget] = useState("Все группы");
  const [announcementText, setAnnouncementText] = useState("");
  const [announcementNotice, setAnnouncementNotice] = useState("");
  const [teacherConversations, setTeacherConversations] = useState(initialTeacherConversations);
  const [directorConversations, setDirectorConversations] = useState(initialDirectorConversations);
  const [menuItems, setMenuItems] = useState(weekMenu);
  const [directorMenuDay, setDirectorMenuDay] = useState(INITIAL_MENU_DAY);
  const [menuDraft, setMenuDraft] = useState<string[]>(weekMenu[INITIAL_MENU_DAY].meals);
  const [menuNotice, setMenuNotice] = useState("");
  const [events, setEvents] = useState<CalendarEventItem[]>(calendarEvents);
  const [eventDate, setEventDate] = useState(EVENTS_TODAY_ISO);
  const [eventTitle, setEventTitle] = useState("");
  const [eventTime, setEventTime] = useState("10:30–12:00");
  const [eventCategory, setEventCategory] = useState<"Выезды" | "Культура" | "Экскурсии">("Выезды");
  const [eventNote, setEventNote] = useState("");
  const [eventNotice, setEventNotice] = useState("");
  const [eventFormOpen, setEventFormOpen] = useState(false);
  const [dayAlbums, setDayAlbums] = useState(initialDayAlbums);
  const [messageOpen, setMessageOpen] = useState(false);
  const [readNotifications, setReadNotifications] = useState<string[]>(["notif-3", "notif-4", "notif-5", "notif-6"]);
  const [notificationFilter, setNotificationFilter] = useState<"Все" | "Непрочитанные">("Все");
  const [menuDay, setMenuDay] = useState(INITIAL_MENU_DAY);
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
  const [selectedReqChild, setSelectedReqChild] = useState<string | null>(null);
  const [albumFormOpen, setAlbumFormOpen] = useState(false);
  const [albumNewDate, setAlbumNewDate] = useState("");
  const [albumNewWeekday, setAlbumNewWeekday] = useState("");
  const [albumNewTitle, setAlbumNewTitle] = useState("");
  const [albumNewPhotos, setAlbumNewPhotos] = useState<string[]>([]);
  const [reqCategory, setReqCategory] = useState<"Лекарства" | "Прогулка" | "Кто заберёт" | "Другое">("Лекарства");
  const [reqCustomCategory, setReqCustomCategory] = useState("");
  const [reqWhen, setReqWhen] = useState("Сегодня, после обеда");
  const [reqText, setReqText] = useState("");
  const [calendarMonthIdx, setCalendarMonthIdx] = useState(EVENTS_DEFAULT_MONTH_IDX);
  const [selectedCalDate, setSelectedCalDate] = useState(EVENTS_TODAY_ISO);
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
  const teacherGroup = groups.find((group) => group.id === teacherGroupId) ?? groups[0];
  const teacherGroupName = teacherGroup?.name ?? "Солнышко";
  const teacherGroupLabel = `Группа «${teacherGroupName}»`;
  const currentRoleMeta = roleMeta.map((role) => role.id === "teacher"
    ? {
      ...role,
      name: shortTeacherName(teacherIdentityName),
      role: `${teacherIdentityPosition} · «${teacherGroupName}»`,
      initials: getInitials(shortTeacherName(teacherIdentityName), "ВС"),
    }
    : role);
  const roleProfile = currentRoleMeta.find((item) => item.id === roleMode) ?? currentRoleMeta[0];
  const currentDateFull = formatCurrentDateFull(today);
  const currentDateShort = formatCurrentDateShort(today);
  const navForRole = roleMode === "parent" ? parentNav : roleMode === "teacher" ? teacherNav : directorNav;
  const mobileNavItems = roleMode === "parent"
    ? parentNav.filter((item) => item.label !== "Оповещения")
    : roleMode === "director"
      ? directorNav.filter((item) => ["Главная", "Заявки", "Посещаемость", "Отчёты", "Календарь", "Сообщения", "Меню"].includes(item.label))
      : navForRole;
  const visibleConversations = roleMode === "teacher" ? teacherConversations : roleMode === "director" ? directorConversations : conversations;
  const unreadMessagesCount = visibleConversations.reduce((sum, item) => sum + item.unread, 0);
  const activeConversation = selectedContact !== null ? visibleConversations[selectedContact] ?? null : null;
  const activeChatDays = activeConversation ? [...new Set(activeConversation.messages.map((item) => item.day))] : [];
  const pendingRequestsCount = parentRequests.filter((item) => item.status === "Ожидает").length;
  const pendingRegistrationsCount = pendingRegistrations.filter((item) => item.status === "На проверке").length;
  const pendingTeacherApplications = teacherApplications.filter((item) => item.status === "На проверке");
  const pendingTeacherApplicationsCount = pendingTeacherApplications.length;
  const pendingApplicationsTotal = pendingRegistrationsCount + pendingTeacherApplicationsCount;
  const receivedOrder = (value: string) => {
    const match = value.match(/(\d{1,2}):(\d{2})/);
    const minutes = match ? Number(match[1]) * 60 + Number(match[2]) : 0;
    return (value.toLowerCase().startsWith("вчера") ? -1440 : 0) + minutes;
  };
  const pendingApplicationFeed = [
    ...pendingTeacherApplications.map((application) => {
      const target = application.groupId ? groups.find((group) => group.id === application.groupId) ?? null : null;
      const groupLine = target
        ? `${groupNameOf(target)} · ${application.mode === "replace" ? "замена" : "второй воспитатель"}`
        : `Новая группа «${application.newGroupName}»`;
      return {
        key: `teacher-${application.id}`,
        kind: "Воспитатель",
        name: application.teacherName,
        meta: `${application.position} · ${groupLine}`,
        text: application.note || `${application.received} · ${application.phone}`,
        received: application.received,
      };
    }),
    ...pendingRegistrations
      .filter((registration) => registration.status === "На проверке")
      .map((registration) => ({
        key: `family-${registration.id}`,
        kind: "Семья",
        name: registration.parentName,
        meta: `${registration.childName}, ${registration.childAge} · ${registration.group}`,
        text: registration.note || (registration.phoneVerified ? "Телефон подтверждён по SMS" : "Телефон не подтверждён"),
        received: registration.received,
      })),
  ]
    .sort((a, b) => receivedOrder(b.received) - receivedOrder(a.received))
    .slice(0, 3);
  const attendanceMonth = attendanceMonths[attendanceMonthIdx];
  const groupChildren: GroupChild[] = childrenOfGroup(teacherGroupId, childrenList).map((child) => ({
    ...child,
    present: attendance[child.id]?.[TODAY_ISO] === "present",
  }));
  const totalChildren = groups.reduce((sum, group) => sum + group.children, 0);
  const directorGroupSubtitle = `${groups.length} ${groupsCountLabel(groups.length)} · ${totalChildren} ${childrenCountLabel(totalChildren)}`;
  const filledReportsCount = groupChildren.filter((child) => childReports[child.name]?.filled).length;
  const presentChildrenCount = groupChildren.filter((child) => child.present).length;
  /** Отчёт ребёнка за день: у «Солнышка» — реальное состояние, у остальных групп — стабильные демо-данные. */
  const directorReportFor = (child: KindergartenChild, group: KindergartenGroup, dayIdx: number): DirectorDayReport => {
    const day = directorReportDays[dayIdx] ?? directorReportDays[0];
    if (child.groupId === "sun" && dayIdx === 0) {
      const real = childReports[child.name];
      const report: ChildReport = real ?? { appetite: "Нормальный", sleep: "Нормальный", moodLevel: "Нормальное", temperature: "36,6 °C", daySummary: "", filled: false };
      const sonyaPhoto = child.name === "Соня Ковалева" ? reports[0]?.gallery?.[0] : undefined;
      return { ...report, photo: sonyaPhoto };
    }
    if (child.groupId === "sun" && child.name === "Соня Ковалева") {
      const real = reports[dayIdx];
      if (real) {
        return {
          appetite: real.appetite,
          sleep: real.sleep,
          moodLevel: real.moodLevel,
          temperature: real.temperature,
          daySummary: real.daySummary,
          filled: true,
          photo: real.gallery[0],
        };
      }
    }
    const roster = childrenOfGroup(group.id, childrenList);
    const position = roster.findIndex((item) => item.id === child.id);
    const filledTodayGoal = Math.floor((roster.length * Math.max(0, Math.min(100, group.reports))) / 100);
    const filledToday = position >= 0 && position < filledTodayGoal;
    return buildDemoDirectorReport(child, group, day.iso, dayIdx === 0 ? filledToday : true);
  };
  const directorReportGroups = groups.map((group) => {
    const roster = childrenOfGroup(group.id, childrenList);
    const filled = roster.filter((child) => directorReportFor(child, group, 0).filled).length;
    return { group, roster, filled, percent: roster.length > 0 ? Math.round((filled / roster.length) * 100) : 0 };
  });
  const directorReportsRosterTotal = directorReportGroups.reduce((sum, item) => sum + item.roster.length, 0);
  const directorReportsFilledTotal = directorReportGroups.reduce((sum, item) => sum + item.filled, 0);
  const directorReportCompletion = directorReportsRosterTotal > 0 ? Math.round((directorReportsFilledTotal / directorReportsRosterTotal) * 100) : 0;
  const upcomingActivities = [...events]
    .filter((item) => item.isoDate >= EVENTS_TODAY_ISO)
    .sort((a, b) => a.isoDate.localeCompare(b.isoDate));
  const monthIdxOfEvent = (isoDate: string) => {
    const found = calendarMonths.findIndex((month) =>
      isoDate.startsWith(`${month.year}-${String(month.month + 1).padStart(2, "0")}`)
    );
    return found === -1 ? EVENTS_DEFAULT_MONTH_IDX : found;
  };
  const teacherAlertRequests = [...parentRequests]
    .filter((item) => item.status !== "Выполнено")
    .sort((a, b) => Number(b.status === "Ожидает") - Number(a.status === "Ожидает"))
    .slice(0, 3);
  const normalizeFeedTitle = (value: string) => value.trim().toLowerCase().replace(/ё/g, "е").replace(/\s+/g, " ");
  const parentFeedSeen = new Set<string>();
  const parentFeed: ParentFeedItem[] = [];
  announcements.forEach((item) => {
    const titleKey = normalizeFeedTitle(item.title);
    if (parentFeedSeen.has(titleKey)) return;
    parentFeedSeen.add(titleKey);
    parentFeed.push({
      key: `ann-${item.id}`,
      kind: "announcement",
      readable: true,
      title: item.title,
      label: `От директора · ${item.target}`,
      time: item.date,
      text: item.text,
      tone: "lilac",
      icon: "megaphone",
    });
  });
  upcomingActivities.forEach((item) => {
    const titleKey = normalizeFeedTitle(item.title);
    if (parentFeedSeen.has(titleKey)) return;
    parentFeedSeen.add(titleKey);
    parentFeed.push({
      key: `event-${item.isoDate}`,
      kind: "event",
      readable: false,
      title: item.title,
      label: `Событие · ${activityBadge(item.categoryLabel)}`,
      time: `${item.date} ${item.month} · ${item.time}`,
      text: item.note,
      tone: item.color === "green" ? "mint" : item.color,
      icon: item.icon,
      isoDate: item.isoDate,
    });
  });
  notifications.forEach((item) => {
    const titleKey = normalizeFeedTitle(item.title);
    if (parentFeedSeen.has(titleKey)) return;
    parentFeedSeen.add(titleKey);
    parentFeed.push({
      key: `notif-${item.id}`,
      kind: "notification",
      readable: true,
      title: item.title,
      label: item.category,
      time: `${item.day.split(",")[0]} · ${item.time}`,
      text: item.text,
      tone: item.tone as ParentFeedItem["tone"],
      icon: item.icon,
    });
  });
  const unreadCount = parentFeed.filter((item) => item.readable && !readNotifications.includes(item.key)).length;

  const switchSection = (label: string) => {
    if (!navForRole.some((item) => item.label === label)) return;
    setActive(label);
    if (label === "Просьбы" && roleMode === "teacher") {
      setSelectedReqChild(null);
    }
    if (label !== "Просьбы") {
      setDirectorRequestsFilter("Все");
    }
    if (label === "Сообщения") {
      setSelectedContact(null);
      setEmojiOpen(false);
    }
    if (label !== "Посещаемость") {
      setAttendanceChild(null);
      setDirectorAttendanceGroup(null);
      setDirectorAttendanceChild(null);
    } else {
      setAttendanceMonthIdx(DEFAULT_ATTENDANCE_MONTH_IDX);
    }
    if (label !== "Отчёты") {
      setDirectorReportsGroup(null);
      setDirectorReportsChild(null);
      setDirectorReportsDay(0);
    }
    if (label !== "Группы и персонал") {
      setDirectorRosterGroup(null);
    }
  };

  const safeCalendarMonthIdx = (monthIdx: number) => (monthIdx >= 0 && monthIdx < calendarMonths.length ? monthIdx : EVENTS_DEFAULT_MONTH_IDX);

  const openCalendarAt = (isoDate: string, monthIdx: number) => {
    setCalendarMonthIdx(safeCalendarMonthIdx(monthIdx));
    setSelectedCalDate(isoDate);
    setEventFormOpen(false);
    switchSection("Календарь");
  };

  const openAddEventAt = (isoDate: string, monthIdx: number) => {
    setCalendarMonthIdx(safeCalendarMonthIdx(monthIdx));
    setSelectedCalDate(isoDate);
    setEventDate(isoDate);
    setEventNotice("");
    setEventFormOpen(true);
    switchSection("Календарь");
  };

  const switchRole = (mode: RoleMode) => {
    if (mode === roleMode) return;
    setRoleMode(mode);
    const nextNav = mode === "parent" ? parentNav : mode === "teacher" ? teacherNav : directorNav;
    setActive(nextNav[0].label);
    setSelectedReqChild(null);
    setSelectedContact(null);
    setEmojiOpen(false);
    setMessageOpen(false);
    setLightboxPhoto(null);
    setAttendanceChild(null);
    setAttendanceMonthIdx(DEFAULT_ATTENDANCE_MONTH_IDX);
    setDirectorAttendanceGroup(null);
    setDirectorAttendanceChild(null);
    setDirectorReportsGroup(null);
    setDirectorReportsChild(null);
    setDirectorReportsDay(0);
    setDirectorRequestsFilter("Все");
    setDirectorRosterGroup(null);
  };

  const openConversation = (index: number) => {
    setSelectedContact(index);
    if (roleMode === "teacher") {
      setTeacherConversations((current) => current.map((item, i) => i === index ? { ...item, unread: 0 } : item));
    } else if (roleMode === "director") {
      setDirectorConversations((current) => current.map((item, i) => i === index ? { ...item, unread: 0 } : item));
    } else {
      setConversations((current) => current.map((item, i) => i === index ? { ...item, unread: 0 } : item));
    }
  };

  const sendMessageToConversation = (index: number, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    if (roleMode === "director") {
      setDirectorConversations((current) => current.map((item, i) => i === index ? {
        ...item,
        unread: 0,
        preview: trimmed,
        time: "Сейчас",
        messages: [
          ...item.messages,
          { id: Date.now(), day: CHAT_DAY_TODAY, sender: "director" as const, time: "Сейчас", text: trimmed },
        ],
      } : item));
      return;
    }
    if (roleMode === "teacher") {
      setTeacherConversations((current) => current.map((item, i) => i === index ? {
        ...item,
        unread: 0,
        preview: trimmed,
        time: "Сейчас",
        messages: [
          ...item.messages,
          { id: Date.now(), day: CHAT_DAY_TODAY, sender: "teacher" as const, time: "Сейчас", text: trimmed },
        ],
      } : item));
      return;
    }
    setConversations((current) => current.map((item, i) => i === index ? {
      ...item,
      unread: 0,
      preview: trimmed,
      time: "Сейчас",
      messages: [
        ...item.messages,
        { id: Date.now(), day: CHAT_DAY_TODAY, sender: "parent" as const, time: "Сейчас", text: trimmed },
      ],
    } : item));
  };

  const updateRequestStatus = (id: number, status: "Принято" | "Выполнено") => {
    setParentRequests((current) => current.map((item) => item.id === id ? { ...item, status } : item));
  };

  const updateRequestNote = (id: number, note: string) => {
    setParentRequests((current) => current.map((item) => item.id === id ? { ...item, staffNote: note } : item));
  };

  const saveAttendanceDay = (childId: string, iso: string, mark: AttendanceMark) => {
    setAttendance((current) => ({
      ...current,
      [childId]: { ...(current[childId] ?? {}), [iso]: mark },
    }));
  };

  const openAttendanceChild = (name: string) => {
    setAttendanceChild(name);
    setAttendanceDate(null);
    setAttendanceEditing(false);
    setAttendanceDraft(null);
    setAttendanceNotice("");
  };

  const pickAttendanceDate = (childId: string, iso: string) => {
    const currentMarks = attendance[childId] ?? {};
    setAttendanceDate(iso);
    setAttendanceEditing(false);
    setAttendanceDraft(currentMarks[iso] ?? null);
    setAttendanceNotice("");
  };

  const saveChildReport = (name: string, report: ChildReport) => {
    setChildReports((current) => ({ ...current, [name]: report }));
    setChildReportNotice(`Отчёт для ${name} сохранён — родитель увидит обновление.`);
    if (name === "Соня Ковалева") {
      setReports((current) => current.map((item, index) => index === 0 ? {
        ...item,
        appetite: report.appetite,
        sleep: report.sleep,
        moodLevel: report.moodLevel,
        temperature: report.temperature,
        daySummary: report.daySummary,
      } : item));
    }
  };

  const decideRegistration = (id: number, status: RegistrationStatus) => {
    setPendingRegistrations((current) => current.map((item) => item.id === id ? { ...item, status } : item));
  };

  const publishAnnouncement = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!announcementTitle.trim() || !announcementText.trim()) return;
    setAnnouncements((current) => [
      {
        id: Date.now(),
        title: announcementTitle.trim(),
        target: announcementTarget,
        text: announcementText.trim(),
        date: "Сегодня, сейчас",
        author: "Елена Викторовна",
      },
      ...current,
    ]);
    setAnnouncementNotice(`Объявление опубликовано: ${announcementTarget}.`);
    setAnnouncementTitle("");
    setAnnouncementText("");
  };

  const addCalendarEvent = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = eventTitle.trim();
    if (!title) return;
    const [year, month, day] = eventDate.split("-").map(Number);
    const monthIdx = calendarMonths.findIndex((item) => item.year === year && item.month === month - 1);
    if (monthIdx === -1) {
      setEventNotice("Выберите дату с октября 2026 по февраль 2027 года.");
      return;
    }
    const monthObj = calendarMonths[monthIdx];
    const categoryMeta = {
      "Выезды": { color: "green" as const, icon: "walk" as const },
      "Культура": { color: "lilac" as const, icon: "book" as const },
      "Экскурсии": { color: "coral" as const, icon: "map" as const },
    }[eventCategory];
    const shortMonth = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"][month - 1] ?? monthObj.genitive;
    const time = eventTime.trim() || "10:00–11:30";
    const note = eventNote.trim() || `${eventCategory} · ${title}`;
    const newEvent: CalendarEventItem = {
      isoDate: eventDate,
      date: String(day).padStart(2, "0"),
      month: shortMonth,
      title,
      time,
      note,
      color: categoryMeta.color,
      categoryLabel: eventCategory,
      icon: categoryMeta.icon,
    };
    setEvents((current) => [...current, newEvent].sort((a, b) => a.isoDate.localeCompare(b.isoDate)));
    setCalendarMonthIdx(monthIdx);
    setSelectedCalDate(eventDate);
    setEventNotice(`Событие добавлено: ${title} · ${day} ${monthObj.genitive}, ${time}.`);
    setEventTitle("");
    setEventNote("");
  };

  const saveWeekMenu = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (menuDraft.some((meal) => !meal.trim())) return;
    const meals = menuDraft.map((meal) => meal.trim());
    setMenuItems((current) => current.map((item, index) => index === directorMenuDay ? { ...item, meals } : item));
    const day = menuItems[directorMenuDay];
    setMenuNotice(`Меню на ${day.day}, ${day.date} ${day.monthGen} сохранено — родители видят обновление.`);
  };

  const albumSamplePhotos = ["./photo-walk.webp", "./photo-storytime.webp", "./photo-painting.webp"];

  const handleAlbumNewFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const urls = await readImageFiles(event.target.files);
    event.target.value = "";
    if (urls.length) setAlbumNewPhotos((current) => [...current, ...urls]);
  };

  const createDayAlbum = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const date = albumNewDate.trim();
    const title = albumNewTitle.trim();
    if (!date || !title) return;
    const photos = albumNewPhotos.length ? albumNewPhotos : albumSamplePhotos;
    setDayAlbums((current) => [
      {
        date,
        weekday: albumNewWeekday.trim() || "Сегодня",
        title,
        photos: photos.length,
        tone: "garden",
        cover: photos[0],
        gallery: photos,
        summary: `Новый день в группе «Солнышко»: ${title}.`,
        food: "",
        behavior: "",
        learned: "",
      },
      ...current,
    ]);
    setAlbumDay(0);
    setAlbumFormOpen(false);
    setAlbumNewDate("");
    setAlbumNewWeekday("");
    setAlbumNewTitle("");
    setAlbumNewPhotos([]);
  };

  const addPhotosToSelectedAlbum = async (event: ChangeEvent<HTMLInputElement>) => {
    const urls = await readImageFiles(event.target.files);
    event.target.value = "";
    if (!urls.length) return;
    setDayAlbums((current) => current.map((album, index) => index === albumDay ? {
      ...album,
      photos: album.photos + urls.length,
      gallery: [...album.gallery, ...urls],
    } : album));
  };
  const remindersRead = ["notif-1", "notif-2", "ann-1"].every((key) => readNotifications.includes(key));
  const visibleFeed = notificationFilter === "Все"
    ? parentFeed
    : parentFeed.filter((item) => item.readable && !readNotifications.includes(item.key));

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
    const summary = String(form.get("daySummary"));
    setReports((current) => current.map((report, index) => index === reportDay ? {
      ...report,
      appetite: editAppetite,
      sleep: editSleep,
      moodLevel: editMoodLevel,
      temperature: editTemperature,
      daySummary: summary,
    } : report));
    if (reportDay === 0) {
      const childKey = profile.childName.trim() || "Соня Ковалева";
      setChildReports((current) => ({
        ...current,
        [childKey]: {
          appetite: editAppetite,
          sleep: editSleep,
          moodLevel: editMoodLevel,
          temperature: editTemperature,
          daySummary: summary,
          filled: true,
        },
      }));
    }
    setReportEditing(false);
  };

  const activeFirstName = profile.parentName.trim().split(/\s+/)[0] || "Анна";
  const parentInitials = getInitials(profile.parentName, "АК");
  const childInitial = (profile.childName.trim()[0] || "С").toUpperCase();
  const displayChildName = profile.childName.trim() || "Соня Ковалева";
  const displayChildAge = profile.childAge.trim() || "4 года";
  const displayGroup = profile.groupName.trim() || "Группа «Солнышко»";
  const displayParentName = profile.parentName.trim() || "Анна Ковалева";
  const myParentRequests = parentRequests.filter((item) => (item.childName ?? "Соня Ковалева") === displayChildName);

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

  const submitTeacherApplication = (draft: Omit<TeacherApplication, "id" | "received" | "status">) => {
    const editingPending = teacherDraft && teacherDraft.status === "На проверке" ? teacherDraft : null;
    const application: TeacherApplication = editingPending
      ? { ...draft, id: editingPending.id, received: editingPending.received, status: "На проверке" }
      : { ...draft, id: Date.now(), received: todayTimeLabel(), status: "На проверке" };
    setTeacherApplications((current) => editingPending
      ? current.map((item) => item.id === editingPending.id ? application : item)
      : [application, ...current]);
    setTeacherDraft(application);
    setTeacherStartStep(1);
    setAuthError("");
    setAuthStage("pending");
  };

  const ensureNewGroup = (rawName: string, teacherName: string) => {
    const name = rawName.trim();
    const id = `group-${Date.now()}`;
    const created: KindergartenChild[] = NEW_GROUP_CHILDREN.map((child, index) => ({
      id: `${id}-${index + 1}`,
      name: child.name,
      age: child.age,
      parent: child.parent,
      tone: (["yellow", "blue", "lilac", "mint", "coral"] as ChildTone[])[index % 5],
      groupId: id,
    }));
    const marks = Object.fromEntries(created.map((child, index) => [child.id, buildChildAttendanceMarks(child.id, index + 17)]));
    const presentCount = created.filter((child) => marks[child.id][TODAY_ISO] === "present").length;
    const newGroup: KindergartenGroup = {
      id,
      name,
      teacher: teacherName,
      assistant: "Не назначен",
      age: "3–4 года",
      children: created.length,
      present: presentCount,
      reports: 0,
      requests: 0,
      tone: "mint",
    };
    setChildrenList((current) => [...current, ...created]);
    setAttendance((current) => ({ ...current, ...marks }));
    setGroups((current) => [...current, newGroup]);
    return newGroup;
  };

  const applyTeacherAppointment = (application: TeacherApplication) => {
    if (application.mode === "replace" && application.groupId) {
      const target = groups.find((group) => group.id === application.groupId);
      if (!target) return null;
      setGroups((current) => current.map((group) => group.id === target.id ? { ...group, teacher: shortTeacherName(application.teacherName) } : group));
      if (target.teacher && target.teacher !== shortTeacherName(application.teacherName)) {
        setRetiredTeachers((current) => [{
          id: Date.now(),
          name: target.teacher,
          group: target.name,
          since: "сегодня",
          reason: `замена воспитателя · в группе теперь ${shortTeacherName(application.teacherName)}`,
        }, ...current]);
      }
      return { groupId: target.id, groupName: target.name };
    }
    if (application.groupId) {
      const target = groups.find((group) => group.id === application.groupId);
      if (!target) return null;
      setGroups((current) => current.map((group) => group.id === target.id
        ? { ...group, extraTeachers: [...(group.extraTeachers ?? []), shortTeacherName(application.teacherName)] }
        : group));
      return { groupId: target.id, groupName: target.name };
    }
    const newGroup = ensureNewGroup(application.newGroupName || "Новая группа", shortTeacherName(application.teacherName));
    return { groupId: newGroup.id, groupName: newGroup.name };
  };

  const decideTeacherApplication = (id: number, status: TeacherApplicationStatus) => {
    const application = teacherApplications.find((item) => item.id === id);
    if (!application || application.status !== "На проверке") return null;
    setTeacherApplications((current) => current.map((item) => item.id === id ? { ...item, status } : item));
    setTeacherDraft((current) => current && current.id === id ? { ...current, status } : current);
    if (status === "Отклонено") return null;
    return applyTeacherAppointment(application);
  };

  const saveStaffAssignment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStaffNotice("");
    const name = staffName.trim();
    if (name.split(/\s+/).filter(Boolean).length < 2) {
      setStaffNotice("Укажите ФИО воспитателя — имя, отчество и фамилию.");
      return;
    }
    const creatingNewGroup = staffMode === "expand" && staffExpandTarget === "new";
    if (creatingNewGroup) {
      const groupName = staffNewGroup.trim();
      if (groupName.length < 2) {
        setStaffNotice("Введите название новой группы, например «Облачко».");
        return;
      }
      const newGroup = ensureNewGroup(groupName, shortTeacherName(name));
      setStaffNotice(`Группа «${newGroup.name}» добавлена в садик · воспитатель ${shortTeacherName(name)}.`);
    } else {
      const target = groups.find((group) => group.id === staffGroupId);
      if (!target) return;
      if (staffMode === "replace") {
        setGroups((current) => current.map((group) => group.id === target.id ? { ...group, teacher: shortTeacherName(name) } : group));
        if (target.teacher && target.teacher !== shortTeacherName(name)) {
          setRetiredTeachers((current) => [{
            id: Date.now(),
            name: target.teacher,
            group: target.name,
            since: "сегодня",
            reason: `замена воспитателя · в группе теперь ${shortTeacherName(name)}`,
          }, ...current]);
        }
        setStaffNotice(`Группа «${target.name}»: новый воспитатель — ${shortTeacherName(name)}. ${target.teacher} в архиве.`);
      } else {
        setGroups((current) => current.map((group) => group.id === target.id
          ? { ...group, extraTeachers: [...(group.extraTeachers ?? []), shortTeacherName(name)] }
          : group));
        setStaffNotice(`В группу «${target.name}» добавлен второй воспитатель — ${shortTeacherName(name)}.`);
      }
    }
    setStaffName("");
    setStaffPhone("");
    setStaffNote("");
    setStaffNewGroup("");
    setStaffFormOpen(false);
  };

  const enterDemoAccount = () => {
    setProfile(defaultDemoProfile);
    setAuthError("");
    setRegRole("parent");
    setRoleMode("parent");
    setActive("Главная");
    setAuthStage("app");
  };

  const startNewRegistration = () => {
    setProfile(emptyProfile);
    setSentCode(null);
    setCodeInput("");
    setCodeTimer(0);
    setRegStep(1);
    setAuthError("");
    setRegRole("parent");
    setTeacherDraft(null);
    setTeacherStartStep(1);
    setTeacherIdentityName("Мария Сергеевна");
    setTeacherIdentityPosition("Воспитатель");
    setTeacherGroupId("sun");
    setRoleMode("parent");
    setActive("Главная");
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
              <div className="auth-role-switch" role="tablist" aria-label="Тип регистрации">
                <button
                  type="button"
                  className={regRole === "parent" ? "active" : ""}
                  onClick={() => { setRegRole("parent"); setAuthError(""); }}
                  aria-pressed={regRole === "parent"}
                >
                  Родитель
                </button>
                <button
                  type="button"
                  className={regRole === "teacher" ? "active" : ""}
                  onClick={() => { setRegRole("teacher"); setAuthError(""); }}
                  aria-pressed={regRole === "teacher"}
                >
                  Воспитатель
                </button>
              </div>

              {regRole === "teacher" ? (
                <TeacherRegistrationForm
                  key={teacherDraft ? `draft-${teacherDraft.id}-${teacherStartStep}` : "new"}
                  groups={groups}
                  initial={teacherDraft}
                  initialStep={teacherStartStep}
                  onSubmit={submitTeacherApplication}
                />
              ) : (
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
            </>
          )}

          {authStage === "pending" && regRole === "teacher" && (() => {
            const pendingApplication = teacherDraft ?? teacherApplications.find((item) => item.status === "На проверке") ?? null;
            const targetGroup = pendingApplication?.groupId
              ? groups.find((group) => group.id === pendingApplication.groupId) ?? null
              : null;
            const groupLabel = targetGroup
              ? groupNameOf(targetGroup)
              : pendingApplication?.newGroupName
                ? `Новая группа «${pendingApplication.newGroupName}»`
                : "—";
            return (
              <div className="auth-status-view">
                <span className="pending-badge">На проверке у директора</span>
                <h1>Заявка отправлена</h1>
                <p className="auth-subtitle">Директор <strong>{pendingApplication?.kindergarten ?? "Детский сад №12 «Радуга»"}</strong> проверит данные и подтвердит назначение. Кабинет воспитателя откроется сразу после решения.</p>

                <div className="auth-summary-card">
                  <div><span>Воспитатель</span><strong>{pendingApplication?.teacherName ?? "—"} · {pendingApplication?.position ?? "Воспитатель"}</strong></div>
                  <div><span>Телефон</span><strong>{pendingApplication?.phone ?? "—"} · подтверждён ✓</strong></div>
                  <div><span>Садик</span><strong>{pendingApplication?.kindergarten ?? "Детский сад №12 «Радуга»"}</strong></div>
                  <div><span>Группа</span><strong>{groupLabel}</strong></div>
                </div>

                <div className="sms-result-note" role="status">
                  <span className="sms-result-note-icon" aria-hidden="true"><Icon name="message" size={18} /></span>
                  <div>
                    <strong>Решение придёт в SMS</strong>
                    <p>Директор рассмотрит заявку, а результат мы отправим сообщением на ваш номер телефона <b>{pendingApplication?.phone ?? "—"}</b>.</p>
                  </div>
                </div>

                <div className="auth-actions">
                  <button
                    type="button"
                    className="auth-secondary-btn pending-edit-btn"
                    onClick={() => {
                      setRegRole("teacher");
                      setTeacherStartStep(2);
                      setAuthStage("register");
                    }}
                  >
                    ← Изменить данные
                  </button>
                </div>
              </div>
            );
          })()}

          {authStage === "pending" && regRole === "parent" && (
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

          {authStage === "rejected" && regRole === "teacher" && (
            <div className="auth-status-view">
              <span className="rejected-badge">Заявка отклонена директором</span>
              <h1>Директор не принял заявку</h1>
              <p className="auth-subtitle">Директор <strong>{teacherDraft?.kindergarten ?? "Детского сада №12 «Радуга»"}</strong> не подтвердил назначение в выбранную группу. Проверьте ФИО, должность и группу — и отправьте заявку снова.</p>
              <div className="auth-actions">
                <button
                  type="button"
                  className="auth-primary-btn"
                  onClick={() => {
                    setRegRole("teacher");
                    setTeacherStartStep(2);
                    setAuthStage("register");
                  }}
                >
                  Исправить анкету воспитателя
                </button>
              </div>
            </div>
          )}

          {authStage === "rejected" && regRole === "parent" && (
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
          <p className="nav-caption">Меню · {roleProfile.short}</p>
          {navForRole.map((item) => {
            const badge =
              item.label === "Просьбы" && (roleMode === "teacher" || roleMode === "director") ? pendingRequestsCount
                : item.label === "Заявки" ? pendingApplicationsTotal
                  : item.label === "Сообщения" ? unreadMessagesCount
                    : item.label === "Оповещения" ? unreadCount
                      : 0;
            return (
              <button
                className={`nav-item ${active === item.label ? "active" : ""}`}
                key={item.label}
                onClick={() => switchSection(item.label)}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
                {badge > 0 && <b className="nav-badge">{badge}</b>}
              </button>
            );
          })}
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
          <div className={`avatar avatar-${roleMode}`}>{roleMode === "parent" ? parentInitials : roleProfile.initials}</div>
          <div><strong>{roleMode === "parent" ? displayParentName : roleProfile.name}</strong><span>{roleMode === "parent" ? profile.relation : roleProfile.role}</span></div>
          {roleMode !== "director" && (
            <button onClick={startNewRegistration} title="Выйти / новая регистрация" aria-label="Выйти и перейти к регистрации"><Icon name="chevron" size={17} /></button>
          )}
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
          {roleMode === "parent" ? (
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
          ) : (
            <div className="staff-context">
              <span className={`avatar staff-avatar ${roleMode}`}>{roleProfile.initials}</span>
              <div className="child-profile-copy">
                <span className="child-label">{roleMode === "teacher" ? teacherIdentityPosition : "Директор садика"}</span>
                <strong>{roleMode === "teacher" ? teacherGroupLabel : "Детский сад №12 «Радуга»"}</strong>
                <small>{roleMode === "teacher" ? `${teacherGroup?.children ?? 0} ${childrenCountLabel(teacherGroup?.children ?? 0)} · сегодня ${teacherGroup?.present ?? 0}` : directorGroupSubtitle}</small>
              </div>
            </div>
          )}
          <div className="role-switcher" role="group" aria-label="Переключение роли">
            {currentRoleMeta.map((role) => (
              <button
                key={role.id}
                type="button"
                className={roleMode === role.id ? "active" : ""}
                onClick={() => switchRole(role.id)}
                aria-pressed={roleMode === role.id}
                title={`${role.name} · ${role.role}`}
              >
                <i className={`role-dot ${role.id}`} />
                <span>{role.short}</span>
              </button>
            ))}
          </div>
          <div className="top-actions">
            {roleMode === "parent" && <button className="icon-button" aria-label="Оповещения" onClick={() => setActive("Оповещения")}><Icon name="bell" />{unreadCount > 0 && <span />}</button>}
            {roleMode === "parent" && <button className="write-button" onClick={() => { setMessageRecipient("Марии Сергеевне"); setMessageOpen(true); }}><Icon name="plus" size={18} />Написать воспитателю</button>}
            {roleMode === "teacher" && <button className="write-button" onClick={() => switchSection("Сообщения")}><Icon name="message" size={17} />Написать родителю</button>}
            {roleMode === "director" && <button className="write-button" onClick={() => switchSection("Объявления")}><Icon name="megaphone" size={17} />Объявление</button>}
          </div>
        </header>

        <div className="mobile-role-bar">
          <div className="role-switcher compact" role="group" aria-label="Переключение роли">
            {currentRoleMeta.map((role) => (
              <button
                key={role.id}
                type="button"
                className={roleMode === role.id ? "active" : ""}
                onClick={() => switchRole(role.id)}
                aria-pressed={roleMode === role.id}
              >
                {role.short}
              </button>
            ))}
          </div>
        </div>

        {roleMode === "parent" && !["Календарь", "Сообщения", "Альбомы", "Отчёты", "Оповещения", "Просьбы", "Посещаемость", "Меню"].includes(active) && <div className="content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">{currentDateFull}</p>
              <h1>Доброе утро, {activeFirstName}!</h1>
            </div>
            <div className="weather"><Icon name="sun" size={28} /><div><strong>+14°</strong><span>Ясно</span><small className="weather-date">{currentDateShort}</small></div></div>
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

            <article
              className="notice-card reminders-card clickable-card"
              role="button"
              tabIndex={0}
              aria-label="Оповещения — открыть вкладку Оповещения"
              onClick={() => switchSection("Оповещения")}
              onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === "Enter" || event.key === " ") { event.preventDefault(); switchSection("Оповещения"); }
              }}
            >
              <div className="notice-top">
                <span className="card-icon coral"><Icon name="bell" /></span>
                <span className="new-label">{remindersRead ? "Просмотрено" : "2 важных"}</span>
              </div>
              <p className="overline">Оповещения</p>
              <h3>Важные напоминания</h3>
              <div className="reminder-list">
                <div><time>Завтра</time><p><strong>Подготовить для прогулки</strong><span>Резиновые сапоги и запасные варежки</span></p></div>
                <div><time>{formatDayShortMonth(NEXT_MEETING_ISO)}</time><p><strong>Родительское собрание</strong><span>Начало в 18:30, музыкальный зал</span></p></div>
              </div>
              <button onClick={(event) => { event.stopPropagation(); if (remindersRead) switchSection("Оповещения"); else setReadNotifications((current) => [...new Set([...current, "notif-1", "notif-2", "ann-1"])]); }}>{remindersRead ? "Все оповещения" : "Отметить прочитанным"}<Icon name="chevron" size={15} /></button>
            </article>
          </section>

          <section className="dashboard-grid home-cards-grid">
            <article
              className="panel quick-panel clickable-card"
              role="button"
              tabIndex={0}
              aria-label="Итоги дня — открыть вкладку Отчёты"
              onClick={() => switchSection("Отчёты")}
              onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === "Enter" || event.key === " ") { event.preventDefault(); switchSection("Отчёты"); }
              }}
            >
              <div className="panel-heading"><div><p className="overline">Показатели · по окончании дня</p><h2>Итоги дня</h2></div><span className="updated">заполнено в 17:30</span></div>
              <div className="metrics metrics-four">
                <div><span className="metric-icon mint"><Icon name="food" /></span><p>Аппетит</p><strong>{reports[0].appetite}</strong><i><b style={{ width: "82%" }} /></i></div>
                <div><span className="metric-icon lilac"><Icon name="moon" /></span><p>Дневной сон</p><strong>{reports[0].sleep}</strong><i><b style={{ width: "90%" }} /></i></div>
                <div><span className="metric-icon yellow"><Icon name="heart" /></span><p>Настроение</p><strong>{reports[0].moodLevel}</strong><i><b style={{ width: "94%" }} /></i></div>
                <div><span className="metric-icon coral"><Icon name="thermometer" /></span><p>Температура</p><strong>{reports[0].temperature}</strong><i><b style={{ width: "88%" }} /></i></div>
              </div>
            </article>

            <article
              className="panel menu-panel clickable-card"
              role="button"
              tabIndex={0}
              aria-label="Меню на неделю — открыть вкладку Меню"
              onClick={() => switchSection("Меню")}
              onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === "Enter" || event.key === " ") { event.preventDefault(); switchSection("Меню"); }
              }}
            >
              <div className="panel-heading">
                <div><p className="overline">Питание</p><h2>Меню на неделю</h2></div>
                <span className="menu-week">{menuWeekLabel}</span>
              </div>
              <div className="menu-days">
                {menuItems.map((item, index) => (
                  <button key={item.day} className={menuDay === index ? "selected" : ""} onClick={(event) => { event.stopPropagation(); setMenuDay(index); }}>
                    <span>{item.day}</span><strong>{item.date}</strong>
                  </button>
                ))}
              </div>
              <div className="meal-list">
                {["Завтрак", "Обед", "Полдник"].map((meal, index) => (
                  <div key={meal}><span>{meal}</span><strong>{menuItems[menuDay].meals[index]}</strong></div>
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

            <article
              className="panel album-panel clickable-card"
              role="button"
              tabIndex={0}
              aria-label="Новый альбом — открыть вкладку Альбомы"
              onClick={() => switchSection("Альбомы")}
              onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return;
                if (event.key === "Enter" || event.key === " ") { event.preventDefault(); switchSection("Альбомы"); }
              }}
            >
              <div className="album-copy">
                <div><p className="overline">Новый альбом</p><h2>Весенние прогулки</h2><span>8 новых фотографий</span></div>
                <button aria-label="Открыть альбом" onClick={(event) => { event.stopPropagation(); switchSection("Альбомы"); }}><Icon name="chevron" size={18} /></button>
              </div>
              <div className="photo-strip" aria-label="Предпросмотр фотографий">
                <div className="photo photo-1 real-photo" onClick={(event) => { event.stopPropagation(); switchSection("Альбомы"); }}><img src="./photo-walk.webp" alt="Весенняя прогулка" /><span>8</span></div>
                <div className="photo photo-2 real-photo" onClick={(event) => { event.stopPropagation(); switchSection("Альбомы"); }}><img src="./photo-painting.webp" alt="Рисование в группе" /></div>
                <div className="photo photo-3 real-photo" onClick={(event) => { event.stopPropagation(); switchSection("Альбомы"); }}><img src="./photo-storytime.webp" alt="Чтение сказок" /></div>
              </div>
            </article>
          </section>
        </div>}

        {roleMode === "parent" && active === "Оповещения" && (
          <div className="content section-view">
            <section className="section-header notifications-header">
              <div><p className="eyebrow">История публикаций</p><h1>Оповещения</h1></div>
              {unreadCount > 0 && <button className="mark-all-button" onClick={() => setReadNotifications([...new Set(parentFeed.filter((item) => item.readable).map((item) => item.key))])}>Отметить всё прочитанным</button>}
            </section>

            <TabArtHeader
              art="notifications"
              tone="peach"
              overline="Оповещения"
              title="Ничего важного не пропустите"
              badge={`${parentFeed.length} публикаций`}
            />

            <div className="notifications-toolbar">
              <div className="segmented">
                {(["Все", "Непрочитанные"] as const).map((filter) => (
                  <button key={filter} className={notificationFilter === filter ? "selected" : ""} onClick={() => setNotificationFilter(filter)}>
                    {filter}{filter === "Непрочитанные" && unreadCount > 0 ? ` · ${unreadCount}` : ""}
                  </button>
                ))}
              </div>
              <span>{visibleFeed.length > 0 ? `${visibleFeed.length} в одной ленте · события, объявления и напоминания` : "всё прочитано"}</span>
            </div>

            <section className="notification-history feed-unified">
              {visibleFeed.map((item) => {
                const isRead = item.readable ? readNotifications.includes(item.key) : true;
                return (
                  <article
                    className={`notification-card feed-card ${item.kind} ${item.readable ? (isRead ? "read" : "unread") : ""}`}
                    key={item.key}
                  >
                    <span className={`notification-icon ${item.tone}`}><Icon name={item.icon} /></span>
                    <div className="notification-copy">
                      <div><span>{item.label}</span><time>{item.time}</time></div>
                      <h2>{item.title}</h2>
                      <p>{item.text}</p>
                    </div>
                    {item.kind === "event" ? (
                      <button
                        type="button"
                        className="notification-state feed-calendar-btn"
                        onClick={() => openCalendarAt(item.isoDate ?? EVENTS_TODAY_ISO, monthIdxOfEvent(item.isoDate ?? EVENTS_TODAY_ISO))}
                      >
                        <Icon name="calendar" size={13} /> В календарь
                      </button>
                    ) : (
                      <button
                        className="notification-state"
                        onClick={() => setReadNotifications((current) => isRead ? current.filter((key) => key !== item.key) : [...current, item.key])}
                        aria-label={isRead ? `Отметить «${item.title}» непрочитанным` : `Отметить «${item.title}» прочитанным`}
                      >
                        <i />{isRead ? "Прочитано" : "Прочитать"}
                      </button>
                    )}
                  </article>
                );
              })}
              {visibleFeed.length === 0 && (
                <div className="notifications-empty">
                  <span className="card-icon mint"><Icon name="bell" /></span>
                  <h2>Новых оповещений нет</h2>
                  <p>Все публикации уже прочитаны. Их можно посмотреть во вкладке «Все».</p>
                  <button onClick={() => setNotificationFilter("Все")}>Показать всю ленту</button>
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
          const monthEvents = events.filter((ev) => ev.isoDate.startsWith(monthPrefix));
          const selectedDayEvents = events.filter((ev) => ev.isoDate === selectedCalDate);
          const [, selM, selD] = selectedCalDate.split("-");
          const selMonthGen = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"][Number(selM) - 1] || "";

          return (
            <div className="content section-view">
              <section className="section-header">
                <div>
                  <p className="eyebrow">{roleMode === "director" ? "Детский сад №12 «Радуга»" : roleMode === "teacher" ? teacherGroupLabel : displayGroup}</p>
                  <h1>{roleMode === "director" ? "Календарь садика" : roleMode === "teacher" ? "Календарь группы" : "Календарь активностей"}</h1>
                </div>
              </section>
              <TabArtHeader
                art="calendar"
                tone="lilac"
                overline="Календарь"
                title={roleMode === "director" ? "Календарь садика" : roleMode === "teacher" ? "Календарь группы" : "События группы и садика"}
                badge={`${monthEvents.length} ${pluralEvents(monthEvents.length)} в этом месяце`}
              />
              {roleMode === "director" && eventFormOpen && (
                <section className="panel director-event-panel event-form-panel" id="director-event-form">
                  <div className="panel-heading">
                    <div><p className="overline">Новое событие</p><h2>Добавить событие</h2></div>
                    <div className="director-event-actions">
                      <span className="director-event-hint"><Icon name="users" size={14} />Видно воспитателям и родителям</span>
                      <button type="button" className="event-form-close" onClick={() => setEventFormOpen(false)}>Свернуть</button>
                    </div>
                  </div>
                  <form className="announcement-form director-event-form" onSubmit={addCalendarEvent}>
                    <label><span>Дата</span><input type="date" min="2026-10-01" max="2027-02-28" value={eventDate} onChange={(event) => { setEventDate(event.target.value); setEventNotice(""); }} required /></label>
                    <label><span>Название</span><input type="text" value={eventTitle} onChange={(event) => setEventTitle(event.target.value)} placeholder="Например: Новогодний утренник" required /></label>
                    <label><span>Время</span><input type="text" value={eventTime} onChange={(event) => setEventTime(event.target.value)} placeholder="10:30–12:00" /></label>
                    <label>
                      <span>Категория</span>
                      <select value={eventCategory} onChange={(event) => setEventCategory(event.target.value as "Выезды" | "Культура" | "Экскурсии")}>
                        {(["Выезды", "Культура", "Экскурсии"] as const).map((category) => <option key={category} value={category}>{category}</option>)}
                      </select>
                    </label>
                    <label><span>Заметка</span><input type="text" value={eventNote} onChange={(event) => setEventNote(event.target.value)} placeholder="Что нужно знать родителям" /></label>
                    <button type="submit" className="request-submit-btn" disabled={!eventTitle.trim()}>
                      <Icon name="plus" size={15} /> Добавить событие
                    </button>
                    {eventNotice && <p className="announcement-notice">{eventNotice}</p>}
                  </form>
                </section>
              )}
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
                      const dayEvent = events.find((ev) => ev.isoDate === cell.isoDate);
                      const isToday = cell.isoDate === EVENTS_TODAY_ISO;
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
                  {roleMode === "director" && (
                    <div className="calendar-card-footer">
                      <button
                        type="button"
                        className={`month-button event-add-toggle calendar-bottom-add ${eventFormOpen ? "is-open" : ""}`}
                        onClick={() => {
                          const nextOpen = !eventFormOpen;
                          if (nextOpen) {
                            setEventDate(selectedCalDate);
                            setEventNotice("");
                          }
                          setEventFormOpen(nextOpen);
                          if (nextOpen) {
                            requestAnimationFrame(() => document.getElementById("director-event-form")?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
                          }
                        }}
                        aria-expanded={eventFormOpen}
                        aria-controls="director-event-form"
                      >
                        <Icon name="plus" size={16} /> {eventFormOpen ? "Скрыть форму" : "Добавить событие"}
                      </button>
                    </div>
                  )}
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
              <div>
                <p className="eyebrow">{roleMode === "director" ? "Детский сад №12 «Радуга»" : roleMode === "teacher" ? teacherGroupLabel : displayGroup}</p>
                <h1>Сообщения</h1>
              </div>
              <button className="month-button" onClick={() => { setMessageRecipient(activeConversation?.name ?? visibleConversations[0].name); setMessageOpen(true); }}><Icon name="plus" size={16} /> Новое сообщение</button>
            </section>
            <TabArtHeader
              art="messages"
              tone="mint"
              overline="Сообщения"
              title={roleMode === "director" ? "Команда и родители" : roleMode === "teacher" ? "Переписка с родителями" : "Прямая связь с садиком"}
              badge={`${visibleConversations.length} диалога · номера скрыты`}
            />
            <div className="messages-layout">
              <section className="contacts-panel">
                <div className="contacts-title">
                  <p className="overline">{roleMode === "teacher" ? "Родители группы" : roleMode === "director" ? "Педагоги и родители" : "Официальные контакты"}</p>
                  <h2>{roleMode === "teacher" ? "Семьи «Солнышка»" : roleMode === "director" ? "Команда и родители" : "Команда группы"}</h2>
                  <span>{visibleConversations.length} диалога</span>
                </div>
                {visibleConversations.map((contact, index) => (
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
                      {activeConversation.messages.filter((msg) => msg.day === day).map((msg) => {
                        const outgoing = roleMode === "director" ? msg.sender === "director" : roleMode === "teacher" ? msg.sender === "teacher" : msg.sender === "parent";
                        return (
                          <div className={`chat-row ${outgoing ? "outgoing" : "incoming"}`} key={msg.id}>
                            {!outgoing && (
                              <div className={`chat-mini-avatar ${activeConversation.tone}`}>{activeConversation.initials}</div>
                            )}
                            <div className="chat-bubble">
                              <p>{msg.text}</p>
                              <span>{msg.time}</span>
                            </div>
                          </div>
                        );
                      })}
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
                    placeholder={roleMode === "teacher" ? "Написать сообщение..." : `Написать ${activeConversation.name}...`}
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
                  <p>{roleMode === "teacher" ? "Нажмите на родителя слева, чтобы открыть переписку и историю сообщений." : roleMode === "director" ? "Нажмите на воспитателя, сотрудника или родителя слева, чтобы открыть переписку и историю сообщений." : "Нажмите на воспитателя или сотрудника слева, чтобы открыть переписку и историю сообщений."}</p>
                </div>
              </section>
              )}
            </div>
          </div>
        )}

        {roleMode === "parent" && active === "Отчёты" && (
          <div className="content section-view">
            <section className="section-header reports-header">
              <div><p className="eyebrow">Группа «Солнышко»</p><h1>Отчёты о днях Сони</h1></div>
              <span className="report-complete"><i /> Все отчёты заполнены</span>
            </section>
            <TabArtHeader
              art="reports"
              tone="lilac"
              overline="Отчёты"
              title="Как прошёл день Сони"
              badge={`${reports.length} ${pluralDays(reports.length)} в ${TODAY_MONTH_LOCATIVE}`}
            />
            <div className="reports-layout">
              <aside className="report-dates">
                <div className="report-dates-heading"><p className="overline">{formatMonthYear(TODAY_ISO)}</p><h2>Дни посещения</h2></div>
                {reports.map((report, index) => (
                  <button
                    className={`report-date-card ${reportDay === index ? "selected" : ""}`}
                    key={report.date}
                    onClick={() => { setReportDay(index); setReportEditing(false); }}
                  >
                    <span className="report-date-art report-date-thumb"><img src={report.gallery[0]} alt={report.title} /></span>
                    <span className="report-date-copy"><small>{report.weekday}</small><strong>{report.date}</strong><em>{report.title}</em></span>
                    <span className="report-photo-count"><Icon name="gallery" size={13} />{report.photos}</span>
                  </button>
                ))}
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
                    <div className="report-form-heading"><div className="avatar avatar-teacher">{getInitials(shortTeacherName(teacherIdentityName), "В")}</div><p><strong>Заполнение отчёта</strong><span>{shortTeacherName(teacherIdentityName)} · {teacherIdentityPosition.toLowerCase()}</span></p></div>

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

                    <label><span>Итоги дня (единый текст отчёта)</span><textarea name="daySummary" key={`${reportDay}-${reportEditing ? "edit" : "view"}`} className="report-single-textarea" defaultValue={reports[reportDay].daySummary} placeholder="Напишите единый текст отчёта о том, как прошёл день ребёнка..." required /></label>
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
                      <div><span className="metric-icon coral"><Icon name="thermometer" /></span><small>Температура</small><strong>{reports[reportDay].temperature}</strong></div>
                    </div>

                    <div className="report-author"><div className="avatar avatar-teacher">{getInitials(shortTeacherName(teacherIdentityName), "В")}</div><p><strong>{shortTeacherName(teacherIdentityName)}</strong><span>{teacherIdentityPosition} · заполнено в 17:20</span></p></div>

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
              <div>
                <p className="eyebrow">{roleMode === "teacher" ? teacherGroupLabel : displayGroup}</p>
                <h1>{roleMode === "teacher" ? "Фотоальбомы группы" : "Дни Сони в фотографиях"}</h1>
              </div>
              <div className="albums-header-actions">
                <span className="album-total"><Icon name="gallery" />{dayAlbums.reduce((sum, album) => sum + album.photos, 0)} фотографий в {TODAY_MONTH_LOCATIVE}</span>
                {roleMode === "teacher" && (
                  <button className="month-button album-new-button" onClick={() => setAlbumFormOpen((open) => !open)}><Icon name="plus" size={16} /> Новая папка дня</button>
                )}
              </div>
            </section>

            <TabArtHeader
              art="albums"
              tone="peach"
              overline="Альбомы"
              title={roleMode === "teacher" ? "Вся жизнь группы в кадрах" : "Каждый день — новая история"}
              badge={`${dayAlbums.length} ${pluralDays(dayAlbums.length)} в ${TODAY_MONTH_LOCATIVE}`}
            />

            {roleMode === "teacher" && albumFormOpen && (
              <section className="panel album-create-panel">
                <div className="panel-heading">
                  <div><p className="overline">Новый день</p><h2>Новая папка дня</h2></div>
                  <button type="button" className="album-form-close" onClick={() => setAlbumFormOpen(false)} aria-label="Закрыть форму"><Icon name="close" size={16} /></button>
                </div>
                <form className="album-create-form" onSubmit={createDayAlbum}>
                  <div className="album-create-row">
                    <label><span>Дата</span><input type="text" value={albumNewDate} onChange={(event) => setAlbumNewDate(event.target.value)} placeholder={NEXT_TUESDAY_LABEL} required /></label>
                    <label><span>День недели</span><input type="text" value={albumNewWeekday} onChange={(event) => setAlbumNewWeekday(event.target.value)} placeholder="Вторник" /></label>
                  </div>
                  <label><span>Название дня</span><input type="text" value={albumNewTitle} onChange={(event) => setAlbumNewTitle(event.target.value)} placeholder="Утренняя зарядка и лепка" required /></label>
                  <label className="album-upload-field">
                    <span>Фотографии дня</span>
                    <input className="album-file-input" type="file" accept="image/*" multiple onChange={handleAlbumNewFiles} />
                  </label>
                  {albumNewPhotos.length > 0 && (
                    <div className="album-draft-thumbs">
                      {albumNewPhotos.map((src, index) => (
                        <button type="button" className="album-draft-thumb" key={`${index}-${src.slice(-24)}`} onClick={() => setAlbumNewPhotos((current) => current.filter((_, i) => i !== index))} title="Убрать фото">
                          <img src={src} alt={`Новое фото ${index + 1}`} />
                          <span>×</span>
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="album-sample-row">
                    <span>Без своих фото? Подставьте примеры:</span>
                    {albumSamplePhotos.map((src) => (
                      <button type="button" key={src} className="album-sample-thumb" onClick={() => setAlbumNewPhotos((current) => current.includes(src) ? current : [...current, src])}>
                        <img src={src} alt="Пример фото" />
                      </button>
                    ))}
                  </div>
                  <div className="album-form-actions">
                    <button type="submit" className="album-form-submit" disabled={!albumNewDate.trim() || !albumNewTitle.trim()}><Icon name="plus" size={15} /> Создать папку</button>
                    <button type="button" className="album-form-cancel" onClick={() => setAlbumFormOpen(false)}>Отмена</button>
                  </div>
                </form>
              </section>
            )}

            <div className="albums-layout">
              <section className="album-folders">
                <div className="folders-heading"><div><p className="overline">{formatMonthYear(TODAY_ISO)}</p><h2>Папки по дням</h2></div><span>{dayAlbums.length} {pluralDays(dayAlbums.length)}</span></div>
                <div className="folder-grid">
                  {dayAlbums.map((album, index) => (
                    <button className={`folder-card ${albumDay === index ? "selected" : ""}`} key={`${album.date}-${index}`} onClick={() => setAlbumDay(index)}>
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
                    <button type="button" key={`${imgSrc}-${i}`} className="story-thumb" onClick={() => setLightboxPhoto(imgSrc)}>
                      <img src={imgSrc} alt={`${dayAlbums[albumDay].title} ${i + 1}`} />
                    </button>
                  ))}
                </div>
                {roleMode === "teacher" && (
                  <label className="album-add-photo">
                    <input type="file" accept="image/*" multiple onChange={addPhotosToSelectedAlbum} />
                    <Icon name="plus" size={15} /> Добавить фото в эту папку
                  </label>
                )}
              </aside>
            </div>
          </div>
        )}

        {roleMode === "parent" && active === "Просьбы" && (
          <div className="content section-view">
            <section className="section-header">
              <div>
                <p className="eyebrow">{displayGroup}</p>
                <h1>Просьбы воспитателю</h1>
              </div>
              <span className="report-complete">
                <i /> {myParentRequests.filter((item) => item.status !== "Выполнено").length} активных
              </span>
            </section>

            <TabArtHeader
              art="requests"
              tone="peach"
              overline="Просьбы"
              title="Всё важное — воспитателю"
              badge="Ответ в течение дня"
            />

            <div className="requests-layout">
              <section className="panel request-form-panel">
                <div className="panel-heading">
                  <div>
                    <p className="overline">Быстрая отправка</p>
                    <h2>Новая просьба</h2>
                  </div>
                </div>

                <form
                  className="request-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (!reqText.trim()) return;
                    setParentRequests((current) => [
                      {
                        id: Date.now(),
                        category: reqCategory === "Другое" && reqCustomCategory.trim() ? reqCustomCategory.trim() : reqCategory,
                        when: reqWhen.trim() || "Сегодня",
                        text: reqText.trim(),
                        status: "Ожидает",
                        childName: displayChildName,
                        parentName: displayParentName,
                      },
                      ...current,
                    ]);
                    setReqText("");
                    setReqCustomCategory("");
                  }}
                >
                  <label>
                    <span>Категория</span>
                    <div className="degree-pills">
                      {(["Лекарства", "Прогулка", "Кто заберёт", "Другое"] as const).map((cat) => (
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

                  {reqCategory === "Другое" && (
                    <label>
                      <span>Своя категория</span>
                      <input
                        type="text"
                        value={reqCustomCategory}
                        onChange={(event) => setReqCustomCategory(event.target.value)}
                        placeholder="Например: Бассейн, Логопед, Аллергия"
                        autoFocus
                        required
                      />
                    </label>
                  )}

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
                  <span>{myParentRequests.length} {requestCountLabel(myParentRequests.length)}</span>
                </div>

                <div className="request-cards">
                  {myParentRequests.map((item) => (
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

        {roleMode === "teacher" && active === "Главная" && (
          <div className="content section-view">
            <section className="welcome-row">
              <div>
                <p className="eyebrow">{currentDateFull}</p>
                <h1>Добрый день, {roleProfile.name}!</h1>
              </div>
            </section>

            <section className="hero-card role-hero teacher-hero">
              <div className="hero-copy">
                <div className="role-hero-top">
                  <span className="status-pill"><i /> {teacherGroupLabel} · {teacherGroup?.children ?? 0} {childrenCountLabel(teacherGroup?.children ?? 0)}</span>
                  <span className="weather role-hero-weather"><Icon name="sun" size={22} /><div><strong>+14°</strong><span>Ясно</span><small className="weather-date">{currentDateShort}</small></div></span>
                </div>
                <h2>Счастливый ребёнок — спокойные родители</h2>
                <p>Бережная забота, яркие открытия и счастливое детство каждый день.</p>
              </div>
              <div className="hero-illustration role-hero-art">
                <picture>
                  <source srcSet="./teacher-desk.webp" type="image/webp" />
                  <img src="./teacher-desk.png" alt="Рабочее место воспитателя: планшет, карандаши и детская книжка" />
                </picture>
              </div>
            </section>

            <section className="staff-kpi-grid">
              <article
                className="panel staff-kpi clickable-card"
                role="button"
                tabIndex={0}
                aria-label="Детей сегодня — открыть вкладку Посещаемость"
                onClick={() => switchSection("Посещаемость")}
                onKeyDown={(event) => {
                  if (event.target !== event.currentTarget) return;
                  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); switchSection("Посещаемость"); }
                }}
              >
                <span className="metric-icon mint"><Icon name="users" /></span>
                <p>Детей сегодня</p>
                <strong>{teacherGroup?.present ?? 0} из {teacherGroup?.children ?? 0}</strong>
                <small>{presentChildrenCount} из {groupChildren.length} карточек отмечены «В группе»</small>
              </article>
              <article
                className="panel staff-kpi clickable-card"
                role="button"
                tabIndex={0}
                aria-label="Новых сообщений — открыть вкладку Сообщения"
                onClick={() => switchSection("Сообщения")}
                onKeyDown={(event) => {
                  if (event.target !== event.currentTarget) return;
                  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); switchSection("Сообщения"); }
                }}
              >
                <span className="metric-icon blue"><Icon name="message" /></span>
                <p>Новых сообщений</p>
                <strong>{unreadMessagesCount}</strong>
                <small>из {visibleConversations.length} диалогов</small>
              </article>
              <article
                className="panel staff-kpi clickable-card"
                role="button"
                tabIndex={0}
                aria-label="Отчётов заполнено — открыть вкладку Отчёты"
                onClick={() => switchSection("Отчёты")}
                onKeyDown={(event) => {
                  if (event.target !== event.currentTarget) return;
                  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); switchSection("Отчёты"); }
                }}
              >
                <span className="metric-icon lilac"><Icon name="document" /></span>
                <p>Отчётов заполнено</p>
                <strong>{filledReportsCount} из {groupChildren.length}</strong>
                <small>за сегодня, {formatDayMonth(TODAY_ISO)}</small>
              </article>
            </section>

            <HomeEventsPanel
              events={events}
              onOpenCalendar={openCalendarAt}
              clickableCalendar
              aside={(
                <article
                  className="panel mini-cal-upcoming home-aside clickable-card"
                  role="button"
                  tabIndex={0}
                  aria-label="Оповещения о просьбах — открыть вкладку Просьбы"
                  onClick={() => switchSection("Просьбы")}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); switchSection("Просьбы"); }
                  }}
                >
                  <div className="mini-cal-upcoming-head">
                    <div><p className="overline">Просьбы</p><h2>Оповещения о просьбах</h2></div>
                    <span>{pendingRequestsCount} новых</span>
                  </div>
                  <div className="home-aside-list">
                    {teacherAlertRequests.map((item) => (
                      <button type="button" className="home-aside-item" key={item.id} onClick={(event) => { event.stopPropagation(); switchSection("Просьбы"); }}>
                        <span className="home-aside-item-top">
                          <span className="request-cat-pill">{item.category}</span>
                          <span className={`request-status ${item.status === "Принято" ? "accepted" : "pending"}`}>{item.status}</span>
                        </span>
                        <strong>{item.childName ?? "Соня Ковалева"}</strong>
                        <small className="home-aside-text">{item.text}</small>
                      </button>
                    ))}
                    {teacherAlertRequests.length === 0 && <p className="mini-cal-empty">Новых просьб нет — все обращения выполнены.</p>}
                  </div>
                  <button type="button" className="mini-cal-open" onClick={(event) => { event.stopPropagation(); switchSection("Просьбы"); }}>
                    Все просьбы <Icon name="chevron" size={14} />
                  </button>
                </article>
              )}
            />
          </div>
        )}

        {roleMode === "teacher" && active === "Просьбы" && (() => {
          const selectedChild = selectedReqChild ? groupChildren.find((child) => child.name === selectedReqChild) ?? null : null;
          const scopeRequests = selectedChild
            ? parentRequests.filter((item) => (item.childName ?? "Соня Ковалева") === selectedChild.name)
            : parentRequests;
          return (
            <div className="content section-view">
              <section className="section-header">
                <div>
                  <p className="eyebrow">Группа «Солнышко»</p>
                  <h1>{selectedChild ? `Просьбы: ${selectedChild.name}` : "Просьбы родителей"}</h1>
                </div>
                <span className="report-complete"><i /> {pendingRequestsCount} новых</span>
              </section>

              <div className="teacher-requests-layout">
                <section className="request-list-panel">
                  {selectedChild ? (
                    <>
                      <button type="button" className="kid-folder-back" onClick={() => setSelectedReqChild(null)}>← Все дети</button>
                      <div className="kid-folder-detail-head">
                        <span className={`child-avatar small ${selectedChild.tone}`}>{getInitials(selectedChild.name, "?")}</span>
                        <div><h2>{selectedChild.name}</h2><p>{selectedChild.age} · родитель: {selectedChild.parent}</p></div>
                        <span className="kid-folder-count">{scopeRequests.length} {pluralRequests(scopeRequests.length)}</span>
                      </div>
                      <div className="request-cards">
                        {scopeRequests.length > 0
                          ? scopeRequests.map((item) => (
                            <TeacherRequestCard key={item.id} item={item} onStatus={updateRequestStatus} onNote={updateRequestNote} />
                          ))
                          : <p className="kid-folder-empty">Пока нет просьб — родитель ещё ничего не передавал.</p>}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="folders-heading">
                        <div><p className="overline">Журнал поручений</p><h2>Папки по детям</h2></div>
                        <span>{groupChildren.length} детей · {parentRequests.length} {requestCountLabel(parentRequests.length)}</span>
                      </div>
                      <div className="kid-folder-grid">
                        {groupChildren.map((child) => {
                          const childRequests = parentRequests.filter((item) => (item.childName ?? "Соня Ковалева") === child.name);
                          const childPending = childRequests.filter((item) => item.status === "Ожидает").length;
                          const latest = childRequests[0];
                          return (
                            <button type="button" className="kid-folder-card" key={child.name} onClick={() => setSelectedReqChild(child.name)}>
                              <div className="kid-folder-top">
                                <span className={`child-avatar small ${child.tone}`}>{getInitials(child.name, "?")}</span>
                                <div><strong>{child.name}</strong><span>{child.parent}</span></div>
                                <Icon name="chevron" size={16} />
                              </div>
                              <div className="kid-folder-meta">
                                <span className="kid-folder-count">{childRequests.length} {pluralRequests(childRequests.length)}</span>
                                {childPending > 0
                                  ? <span className="kid-folder-badge">{childPending} {childPending === 1 ? "новая" : childPending < 5 ? "новые" : "новых"}</span>
                                  : <span className="kid-folder-badge none">нет новых</span>}
                              </div>
                              <p className="kid-folder-preview">{latest ? <><strong>{latest.category}:</strong> {latest.text}</> : "Пока нет просьб"}</p>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </section>

                <aside className="teacher-requests-aside">
                  <article className="panel role-side-art">
                    <picture>
                      <source srcSet="./teacher-care.webp" type="image/webp" />
                      <img src="./teacher-care.png" alt="Детский рюкзак с термометром и звёздочками" />
                    </picture>
                    <div className="role-side-art-caption">
                      <span className="overline">Забота каждый день</span>
                      <strong>Всё, что просили родители, — в одном месте</strong>
                    </div>
                  </article>
                  <article className="panel status-summary-panel">
                    <p className="overline">Сводка</p>
                    <h2>{selectedChild ? "Статусы просьб ребёнка" : "Статусы просьб"}</h2>
                    <div className="status-summary">
                      <div><span>Ожидают</span><strong>{scopeRequests.filter((item) => item.status === "Ожидает").length}</strong></div>
                      <div><span>В работе</span><strong>{scopeRequests.filter((item) => item.status === "Принято").length}</strong></div>
                      <div><span>Выполнено</span><strong>{scopeRequests.filter((item) => item.status === "Выполнено").length}</strong></div>
                    </div>
                  </article>
                  <article className="panel teacher-hint-card">
                    <span className="card-icon mint"><Icon name="heart" /></span>
                    <h3>Родитель видит ответ сразу</h3>
                    <p>Когда вы принимаете просьбу или добавляете комментарий, это сразу появляется в кабинете родителя.</p>
                  </article>
                </aside>
              </div>
            </div>
          );
        })()}

        {roleMode === "teacher" && active === "Отчёты" && (() => {
          const selected = groupChildren.find((child) => child.name === selectedReportChild) ?? groupChildren[0];
          const report = childReports[selected.name] ?? {
            appetite: "Нормальный",
            sleep: "Нормальный",
            moodLevel: "Нормальное",
            temperature: "36,6 °C",
            daySummary: "",
            filled: false,
          };
          return (
            <div className="content section-view">
              <section className="section-header reports-header">
                <div><p className="eyebrow">{teacherGroupLabel}</p><h1>Отчёты о днях</h1></div>
                <span className="report-complete"><i /> Заполнено {filledReportsCount} из {groupChildren.length}</span>
              </section>
              <TabArtHeader
                art="reports"
                tone="lilac"
                overline="Отчёты"
                title="Отчёт за пару минут"
                badge={`Заполнено ${filledReportsCount} из ${groupChildren.length}`}
              />
              {childReportNotice && (
                <p className="inline-save-notice" role="status"><Icon name="check" size={14} /> {childReportNotice}</p>
              )}
              <div className="reports-layout teacher-reports-layout">
                <aside className="report-dates">
                  <div className="report-dates-heading"><p className="overline">{TODAY_LABEL}</p><h2>Дети группы</h2></div>
                  {groupChildren.map((child) => {
                    const childReport = childReports[child.name];
                    return (
                      <button
                        type="button"
                        className={`report-date-card child-report-pick ${selectedReportChild === child.name ? "selected" : ""}`}
                        key={child.name}
                        onClick={() => { setSelectedReportChild(child.name); setChildReportNotice(""); }}
                      >
                        <span className={`child-avatar small ${child.tone}`}>{getInitials(child.name, "?")}</span>
                        <span className="report-date-copy"><small>{child.age}</small><strong>{child.name}</strong><em>{childReport?.filled ? "Отчёт заполнен" : "Не заполнен"}</em></span>
                        <span className={`child-report-status ${childReport?.filled ? "done" : "pending"}`}>{childReport?.filled ? "✓" : "!"}</span>
                      </button>
                    );
                  })}
                </aside>
                <section className="panel report-detail">
                  <div className="report-detail-top">
                    <div><p className="overline">{TODAY_LABEL}</p><h2>{selected.name}</h2><span>{selected.age} · {selected.parent}</span></div>
                    <span className={`report-complete ${report.filled ? "" : "muted"}`}><i />{report.filled ? "Отчёт заполнен" : "Отчёт не заполнен"}</span>
                  </div>
                  <div className="report-vitals-grid teacher-vitals">
                    <div><span className="metric-icon mint"><Icon name="food" /></span><small>Аппетит</small><strong>{report.appetite}</strong></div>
                    <div><span className="metric-icon lilac"><Icon name="moon" /></span><small>Дневной сон</small><strong>{report.sleep}</strong></div>
                    <div><span className="metric-icon yellow"><Icon name="heart" /></span><small>Настроение</small><strong>{report.moodLevel}</strong></div>
                    <div><span className="metric-icon coral"><Icon name="thermometer" /></span><small>Температура</small><strong>{report.temperature}</strong></div>
                  </div>
                  <ChildReportEditor key={selected.name} child={selected.name} report={report} teacherName={shortTeacherName(teacherIdentityName)} teacherGroup={teacherGroupName} onSave={(next) => saveChildReport(selected.name, next)} />
                </section>
              </div>
            </div>
          );
        })()}

        {roleMode === "director" && active === "Главная" && (() => {
          return (
            <div className="content section-view">
              <section className="welcome-row">
                <div>
                  <p className="eyebrow">{currentDateFull}</p>
                  <h1>Добрый день, {roleProfile.name}!</h1>
                </div>
              </section>

              <section className="hero-card role-hero director-hero">
                <div className="hero-copy">
                  <div className="role-hero-top">
                    <span className="status-pill"><i /> Детский сад №12 «Радуга» · {groups.length} {groupsCountLabel(groups.length)}</span>
                    <span className="weather role-hero-weather"><Icon name="sun" size={22} /><div><strong>+14°</strong><span>Ясно</span><small className="weather-date">{currentDateShort}</small></div></span>
                  </div>
                  <h2>Счастливый ребёнок — спокойные родители</h2>
                  <p>Бережная забота, яркие открытия и счастливое детство каждый день.</p>
                </div>
                <div className="hero-illustration role-hero-art">
                  <picture>
                    <source srcSet="./director-building.webp" type="image/webp" />
                    <img src="./director-building.png" alt="Пастельное здание детского сада с горкой и деревьями" />
                  </picture>
                </div>
              </section>

              <section className="staff-kpi-grid">
                <article
                  className="panel staff-kpi clickable-card"
                  role="button"
                  tabIndex={0}
                  aria-label="Всего детей — открыть вкладку Посещаемость"
                  onClick={() => switchSection("Посещаемость")}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); switchSection("Посещаемость"); }
                  }}
                >
                  <span className="metric-icon mint"><Icon name="users" /></span>
                  <p>Всего детей</p>
                  <strong>{totalChildren}</strong>
                  <small>во всех группах садика</small>
                </article>
                <article
                  className="panel staff-kpi clickable-card"
                  role="button"
                  tabIndex={0}
                  aria-label="Новых просьб — открыть вкладку Просьбы"
                  onClick={() => switchSection("Просьбы")}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); switchSection("Просьбы"); }
                  }}
                >
                  <span className="metric-icon coral"><Icon name="clipboard" /></span>
                  <p>Новых просьб</p>
                  <strong>{pendingRequestsCount}</strong>
                  <small>из {parentRequests.length} обращений родителей</small>
                </article>
                <article
                  className="panel staff-kpi clickable-card"
                  role="button"
                  tabIndex={0}
                  aria-label="Заполнено отчётов — открыть вкладку Отчёты"
                  onClick={() => switchSection("Отчёты")}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); switchSection("Отчёты"); }
                  }}
                >
                  <span className="metric-icon lilac"><Icon name="document" /></span>
                  <p>Заполнено отчётов</p>
                  <strong>{directorReportCompletion}%</strong>
                  <small>по всем группам за сегодня</small>
                </article>
              </section>

              <HomeEventsPanel
                events={events}
                onOpenCalendar={openCalendarAt}
                onAddEvent={openAddEventAt}
                clickableCalendar
                aside={(
                  <article
                    className="panel mini-cal-upcoming home-aside clickable-card"
                    role="button"
                    tabIndex={0}
                    aria-label="Новые заявки — открыть вкладку Заявки"
                    onClick={() => switchSection("Заявки")}
                    onKeyDown={(event) => {
                      if (event.target !== event.currentTarget) return;
                      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); switchSection("Заявки"); }
                    }}
                  >
                    <div className="mini-cal-upcoming-head">
                      <div><p className="overline">Заявки</p><h2>Новые заявки</h2></div>
                      <span>{pendingApplicationsTotal} на проверке</span>
                    </div>
                    <div className="home-aside-list">
                      {pendingApplicationFeed.map((item) => (
                        <button type="button" className="home-aside-item" key={item.key} onClick={(event) => { event.stopPropagation(); switchSection("Заявки"); }}>
                          <span className="home-aside-item-top">
                            <span className={`request-cat-pill application-kind ${item.kind === "Воспитатель" ? "teacher" : "family"}`}>{item.kind}</span>
                            <span className="request-status pending">На проверке</span>
                          </span>
                          <strong>{item.name}</strong>
                          <small className="home-aside-meta">{item.meta}</small>
                          <small className="home-aside-text">{item.text}</small>
                        </button>
                      ))}
                      {pendingApplicationFeed.length === 0 && <p className="mini-cal-empty">Новых заявок пока нет — все обращения проверены.</p>}
                    </div>
                    <button type="button" className="mini-cal-open" onClick={(event) => { event.stopPropagation(); switchSection("Заявки"); }}>
                      Все заявки <Icon name="chevron" size={14} />
                    </button>
                  </article>
                )}
              />
            </div>
          );
        })()}

        {roleMode === "director" && active === "Заявки" && (
          <div className="content section-view">
            <section className="section-header">
              <div>
                <p className="eyebrow">Детский сад №12 «Радуга»</p>
                <h1>Заявки</h1>
              </div>
              <span className="report-complete"><i /> {pendingApplicationsTotal} на проверке</span>
            </section>
            <section className="hero-card role-hero director-hero role-hero-compact director-apps-hero">
              <div className="hero-copy">
                <span className="status-pill"><i /> Проверка заявок</span>
                <h2>Новые семьи и воспитатели</h2>
                <p>Подтвердите ребёнка из списка группы или назначение воспитателя — состав групп и кабинеты обновятся сразу.</p>
                <div className="role-hero-facts">
                  <span><strong>{pendingTeacherApplicationsCount}</strong> от воспитателей</span>
                  <span><strong>{pendingRegistrationsCount}</strong> от родителей</span>
                </div>
              </div>
              <div className="hero-illustration role-hero-art">
                <picture>
                  <source srcSet="./director-welcome.webp" type="image/webp" />
                  <img src="./director-welcome.png" alt="Папка с сердцем, золотой ключ и колокольчик" />
                </picture>
              </div>
            </section>

            <section className="apps-block">
              <div className="apps-block-head">
                <div><p className="overline">Воспитатели</p><h2>Назначения в группы</h2></div>
                <span>{teacherApplications.length} всего</span>
              </div>
              <div className="registration-list">
                {teacherApplications.map((application) => {
                  const target = application.groupId ? groups.find((group) => group.id === application.groupId) ?? null : null;
                  const badge = application.mode === "replace"
                    ? "Воспитатель · Смена в группе"
                    : application.groupId
                      ? "Воспитатель · Второй воспитатель"
                      : "Воспитатель · Новая группа / расширение";
                  return (
                    <article className={`panel registration-card teacher-app-card ${application.status !== "На проверке" ? "decided" : ""}`} key={application.id}>
                      <div className="registration-card-top">
                        <div className="registration-person">
                          <span className="avatar avatar-teacher">{getInitials(application.teacherName, "В")}</span>
                          <div><strong>{application.teacherName}</strong><span>{application.position} · {application.received}</span></div>
                        </div>
                        <span className={`registration-status ${application.status === "Одобрено · Доступ открыт" ? "approved" : application.status === "Отклонено" ? "rejected" : "pending"}`}>
                          {application.status}
                        </span>
                      </div>
                      <span className={`teacher-app-badge ${application.mode === "replace" ? "replace" : "expand"}`}>{badge}</span>
                      <div className="registration-child teacher-app-grid">
                        <div>
                          <span>Группа</span>
                          <strong>{target
                            ? application.mode === "replace"
                              ? application.status === "На проверке"
                                ? `${groupNameOf(target)} · сейчас ${target.teacher}`
                                : application.status === "Отклонено"
                                  ? `${groupNameOf(target)} · замена отклонена`
                                  : `${groupNameOf(target)} · воспитатель назначен`
                              : `${groupNameOf(target)} · второй воспитатель`
                            : `Новая группа «${application.newGroupName}»`}</strong>
                        </div>
                        <div><span>Должность</span><strong>{application.position}</strong></div>
                        <div><span>Телефон</span><strong>{application.phone} · подтверждён по SMS ✓</strong></div>
                      </div>
                      {application.note && <p className="registration-note">{application.note}</p>}
                      {application.status === "На проверке" ? (
                        <div className="registration-actions">
                          <button type="button" className="approve-btn" onClick={() => decideTeacherApplication(application.id, "Одобрено · Доступ открыт")}>
                            ✓ {application.mode === "replace" ? "Одобрить замену" : "Одобрить назначение"}
                          </button>
                          <button type="button" className="reject-btn" onClick={() => decideTeacherApplication(application.id, "Отклонено")}>
                            ✕ Отклонить
                          </button>
                        </div>
                      ) : (
                        <p className="registration-decided">
                          {application.status === "Одобрено · Доступ открыт"
                            ? application.mode === "replace"
                              ? "Одобрено · воспитатель назначен в группу"
                              : "Одобрено · группа и воспитатель добавлены"
                            : "Отклонено · воспитатель увидит отказ"}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="apps-block">
              <div className="apps-block-head">
                <div><p className="overline">Родители</p><h2>Зачисление в группы</h2></div>
                <span>{pendingRegistrationsCount} на проверке</span>
              </div>
              <div className="registration-list">
                {pendingRegistrations.map((registration) => (
                  <article className={`panel registration-card ${registration.status !== "На проверке" ? "decided" : ""}`} key={registration.id}>
                    <div className="registration-card-top">
                      <div className="registration-person">
                        <span className="avatar avatar-parent">{getInitials(registration.parentName, "Р")}</span>
                        <div><strong>{registration.parentName}</strong><span>родитель · {registration.received}</span></div>
                      </div>
                      <span className={`registration-status ${registration.status === "Подтверждено · Доступ открыт" ? "approved" : registration.status === "Отклонено" ? "rejected" : "pending"}`}>
                        {registration.status}
                      </span>
                    </div>
                    <div className="registration-child">
                      <div><span>Ребёнок</span><strong>{registration.childName}, {registration.childAge}</strong></div>
                      <div><span>Группа</span><strong>{registration.group}</strong></div>
                      <div><span>Телефон</span><strong>{registration.phone} {registration.phoneVerified ? "· подтверждён по SMS ✓" : "· не подтверждён"}</strong></div>
                    </div>
                    {registration.note && <p className="registration-note">{registration.note}</p>}
                    {registration.status === "На проверке" ? (
                      <div className="registration-actions">
                        <button type="button" className="approve-btn" onClick={() => decideRegistration(registration.id, "Подтверждено · Доступ открыт")}>
                          ✓ Подтвердить
                        </button>
                        <button type="button" className="reject-btn" onClick={() => decideRegistration(registration.id, "Отклонено")}>
                          ✕ Отклонить
                        </button>
                      </div>
                    ) : (
                      <p className="registration-decided">Решение сохранено · родитель получит уведомление</p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {roleMode === "parent" && active === "Посещаемость" && (() => {
          const myChild = kindergartenChildren.find((child) => child.name === displayChildName)
            ?? kindergartenChildren.find((child) => child.id === "sun-sonya")
            ?? kindergartenChildren[0];
          const marks = attendance[myChild.id];
          const stats = attendanceStats(marks, attendanceMonth.year, attendanceMonth.month);
          return (
            <div className="content section-view">
              <section className="section-header">
                <div>
                  <p className="eyebrow">{displayGroup} · {myChild.name}</p>
                  <h1>Посещаемость</h1>
                </div>
                <span className="report-complete"><i /> {stats.present}/{stats.total} рабочих дней · {stats.percent}%</span>
              </section>

              <TabArtHeader
                art="attendance"
                tone="mint"
                overline="Посещаемость"
                title="Календарь посещений"
                badge={`${stats.present} из ${stats.total} рабочих дней`}
              />

              <div className="attendance-layout">
                <section className="panel attendance-calendar-panel">
                  <div className="att-panel-head">
                    <div><p className="overline">Календарь посещений</p><h2>{attendanceMonth.label}</h2></div>
                    <AttendanceMonthSwitch monthIdx={attendanceMonthIdx} onChange={setAttendanceMonthIdx} />
                  </div>
                  <AttendanceCalendar
                    monthIdx={attendanceMonthIdx}
                    marks={marks}
                    caption={`${myChild.name} · ${stats.present} из ${stats.total} рабочих дней`}
                  />
                  <AttendanceLegend />
                </section>

                <aside className="attendance-side">
                  <AttendanceSummary
                    title="Итог месяца"
                    present={stats.present}
                    total={stats.total}
                    year={attendanceMonth.year}
                    month={attendanceMonth.month}
                    female
                    note="Считаем только рабочие дни садика — понедельник–пятница."
                  />
                  <article className="panel teacher-hint-card">
                    <span className="card-icon mint"><Icon name="check" /></span>
                    <h3>Отметки ставит воспитатель</h3>
                    <p>Когда Мария Сергеевна отмечает ребёнка в группе, календарь и итог месяца обновляются здесь сразу.</p>
                  </article>
                </aside>
              </div>
            </div>
          );
        })()}

        {roleMode === "teacher" && active === "Посещаемость" && (() => {
          const selected = attendanceChild ? groupChildren.find((child) => child.name === attendanceChild) ?? null : null;

          if (!selected) {
            const monthTotals = groupChildren.reduce((acc, child) => {
              const stats = attendanceStats(attendance[child.id], attendanceMonth.year, attendanceMonth.month);
              return { present: acc.present + stats.present, total: acc.total + stats.total };
            }, { present: 0, total: 0 });
            const groupAverage = monthTotals.total > 0 ? Math.round((monthTotals.present / monthTotals.total) * 100) : 0;
            return (
              <div className="content section-view">
                <section className="section-header">
                  <div>
                    <p className="eyebrow">{teacherGroupLabel} · {groupChildren.length} {childrenCountLabel(groupChildren.length)} в списке</p>
                    <h1>Посещаемость</h1>
                  </div>
                  <span className="report-complete"><i /> Средняя посещаемость группы · {groupAverage}%</span>
                </section>

                <TabArtHeader
                  art="attendance"
                  tone="mint"
                  overline="Посещаемость"
                  title="Посещаемость группы"
                  badge={`Средняя ${groupAverage}% за месяц`}
                />

                <section className="panel att-list-panel">
                  <div className="att-list-head">
                    <div><p className="overline">Список детей</p><h2>{attendanceMonth.label}</h2></div>
                    <AttendanceMonthSwitch monthIdx={attendanceMonthIdx} onChange={setAttendanceMonthIdx} />
                  </div>
                  <div className="att-children-list">
                    {groupChildren.map((child) => {
                      const stats = attendanceStats(attendance[child.id], attendanceMonth.year, attendanceMonth.month);
                      return (
                        <button type="button" className="att-child-row" key={child.id} onClick={() => openAttendanceChild(child.name)}>
                          <span className={`child-avatar ${child.tone}`}>{getInitials(child.name, "?")}</span>
                          <span className="att-child-copy">
                            <strong>{child.name}</strong>
                            <small>{child.age} · {child.parent}</small>
                          </span>
                          <span className={`att-status-pill ${child.present ? "present" : "absent"}`}>
                            <i /> {child.present ? "В садике" : "Отсутствует"}
                          </span>
                          <span className="att-child-stats">{stats.present}/{stats.total} рабочих дней · {stats.percent}%</span>
                          <Icon name="chevron" size={16} />
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            );
          }

          const marks = attendance[selected.id];
          const stats = attendanceStats(marks, attendanceMonth.year, attendanceMonth.month);
          return (
            <div className="content section-view">
              <button type="button" className="kid-folder-back" onClick={() => { setAttendanceChild(null); setAttendanceDate(null); setAttendanceEditing(false); setAttendanceNotice(""); }}>← Все дети</button>
              <section className="section-header">
                <div>
                  <p className="eyebrow">{teacherGroupLabel} · {selected.age} · {selected.parent}</p>
                  <h1>{selected.name}</h1>
                  <p>Выберите рабочий день в календаре, затем нажмите «Изменить ответ», отметьте «Присутствовал» или «Отсутствовал» и нажмите «Сохранить». Сейчас: {stats.present}/{stats.total} рабочих дней · {stats.percent}%.</p>
                </div>
                <span className={`att-status-pill ${selected.present ? "present" : "absent"}`}>
                  <i /> {selected.present ? "В садике" : "Отсутствует"}
                </span>
              </section>

              <div className="attendance-layout">
                <section className="panel attendance-calendar-panel">
                  <div className="att-panel-head">
                    <div><p className="overline">Календарь посещений</p><h2>{attendanceMonth.label}</h2></div>
                    <AttendanceMonthSwitch monthIdx={attendanceMonthIdx} onChange={(idx) => { setAttendanceMonthIdx(idx); setAttendanceDate(null); setAttendanceEditing(false); setAttendanceNotice(""); }} />
                  </div>
                  <AttendanceCalendar
                    monthIdx={attendanceMonthIdx}
                    marks={marks}
                    onSelect={(iso) => pickAttendanceDate(selected.id, iso)}
                    selectedIso={attendanceDate}
                    caption="Нажмите на день, чтобы выбрать его — отметка изменится только после сохранения"
                  />
                  {(() => {
                    const iso = attendanceDate;
                    const mark = iso ? marks?.[iso] : undefined;
                    const currentLabel = mark === "present" ? "Присутствовал" : mark === "absent" ? "Отсутствовал" : "Без отметки";
                    const currentClass = mark === "present" ? "present" : mark === "absent" ? "absent" : "unmarked";
                    const saveDate = (draft: AttendanceMark) => {
                      if (!iso) return;
                      saveAttendanceDay(selected.id, iso, draft);
                      setAttendanceEditing(false);
                      setAttendanceNotice(`Отметка за ${formatAttendanceDate(iso)} сохранена: ${draft === "present" ? "присутствовал" : "отсутствовал"}.`);
                    };
                    return (
                      <div className="att-mark-card">
                        <div className="att-mark-head">
                          <div><p className="overline">Отметка за день</p><h3>{iso ? formatAttendanceDate(iso) : "День не выбран"}</h3></div>
                          {iso && <span className={`att-status-pill ${currentClass}`}><i /> {currentLabel}</span>}
                        </div>
                        {!iso ? (
                          <p className="att-mark-hint">Выберите рабочий день в календаре — появится карточка отметки для этого дня.</p>
                        ) : !attendanceEditing ? (
                          <>
                            <p className="att-mark-hint">Текущая отметка сохранена. Она изменится только после нажатия «Сохранить».</p>
                            <div className="att-mark-actions">
                              <button
                                type="button"
                                className="att-mark-edit"
                                onClick={() => { setAttendanceEditing(true); setAttendanceDraft(mark === "absent" ? "absent" : "present"); }}
                              >
                                Изменить ответ
                              </button>
                            </div>
                          </>
                        ) : (
                          <>
                            <p className="att-mark-hint">Выберите ответ и нажмите «Сохранить».</p>
                            <div className="att-mark-choices">
                              <button type="button" className={`att-choice present${attendanceDraft === "present" ? " selected" : ""}`} onClick={() => setAttendanceDraft("present")}>✓ Присутствовал</button>
                              <button type="button" className={`att-choice absent${attendanceDraft === "absent" ? " selected" : ""}`} onClick={() => setAttendanceDraft("absent")}>✕ Отсутствовал</button>
                            </div>
                            <div className="att-mark-actions">
                              <button type="button" className="att-mark-save" disabled={!attendanceDraft} onClick={() => { if (attendanceDraft) saveDate(attendanceDraft); }}>Сохранить</button>
                              <button type="button" className="att-mark-cancel" onClick={() => { setAttendanceEditing(false); setAttendanceDraft(mark === "absent" ? "absent" : "present"); }}>Отменить</button>
                            </div>
                          </>
                        )}
                        {attendanceNotice && <p className="inline-save-notice" role="status"><Icon name="check" size={14} />{attendanceNotice}</p>}
                      </div>
                    );
                  })()}
                  <AttendanceLegend />
                </section>

                <aside className="attendance-side">
                  <AttendanceSummary
                    title="Итог месяца"
                    present={stats.present}
                    total={stats.total}
                    year={attendanceMonth.year}
                    month={attendanceMonth.month}
                    note="Счётчик обновляется сразу после каждой отметки и виден родителям."
                  />
                  <article className="panel teacher-hint-card">
                    <span className="card-icon coral"><Icon name="bell" /></span>
                    <h3>Родитель увидит изменение</h3>
                    <p>Отметка в календаре сразу появляется в кабинете родителя и в сводке директора.</p>
                  </article>
                </aside>
              </div>
            </div>
          );
        })()}

        {roleMode === "director" && active === "Посещаемость" && (() => {
          const openGroup = directorAttendanceGroup ? groups.find((group) => group.id === directorAttendanceGroup) ?? null : null;
          const openChild = directorAttendanceChild ? kindergartenChildren.find((child) => child.name === directorAttendanceChild) ?? null : null;

          if (openGroup && openChild) {
            const marks = attendance[openChild.id];
            const stats = attendanceStats(marks, attendanceMonth.year, attendanceMonth.month);
            return (
              <div className="content section-view">
                <button type="button" className="kid-folder-back" onClick={() => setDirectorAttendanceChild(null)}>← Дети группы</button>
                <section className="section-header">
                  <div>
                    <p className="eyebrow">Группа «{openGroup.name}» · {openChild.age} · родитель: {openChild.parent}</p>
                    <h1>{openChild.name}</h1>
                    <p>Календарь посещений только для чтения: отметки ставит воспитатель группы.</p>
                  </div>
                  <span className={`att-status-pill ${attendance[openChild.id]?.[TODAY_ISO] === "present" ? "present" : "absent"}`}>
                    <i /> {attendance[openChild.id]?.[TODAY_ISO] === "present" ? "В садике" : "Отсутствует"}
                  </span>
                </section>

                <div className="attendance-layout">
                  <section className="panel attendance-calendar-panel">
                    <div className="att-panel-head">
                      <div><p className="overline">Календарь посещений</p><h2>{attendanceMonth.label}</h2></div>
                      <AttendanceMonthSwitch monthIdx={attendanceMonthIdx} onChange={setAttendanceMonthIdx} />
                    </div>
                    <AttendanceCalendar
                      monthIdx={attendanceMonthIdx}
                      marks={marks}
                      caption={`${openChild.name} · ${stats.present} из ${stats.total} рабочих дней`}
                    />
                    <AttendanceLegend />
                  </section>

                  <aside className="attendance-side">
                    <AttendanceSummary
                      title="Итог месяца"
                      present={stats.present}
                      total={stats.total}
                      year={attendanceMonth.year}
                      month={attendanceMonth.month}
                      note="Только рабочие дни садика — понедельник–пятница."
                    />
                    <article className="panel teacher-hint-card">
                      <span className="card-icon mint"><Icon name="users" /></span>
                      <h3>Воспитатель: {openGroup.teacher}</h3>
                      <p>Помощник — {openGroup.assistant}. Смена группы: 08:00–18:00.</p>
                    </article>
                  </aside>
                </div>
              </div>
            );
          }

          if (openGroup) {
            const roster = childrenOfGroup(openGroup.id, childrenList);
            const presentToday = roster.filter((child) => attendance[child.id]?.[TODAY_ISO] === "present").length;
            const groupStats = monthStatsForGroup(openGroup.id, attendance, attendanceMonth.year, attendanceMonth.month, childrenList);
            const groupPercent = groupStats.total > 0 ? Math.round((groupStats.present / groupStats.total) * 100) : 0;
            return (
              <div className="content section-view">
                <button type="button" className="kid-folder-back" onClick={() => setDirectorAttendanceGroup(null)}>← Все группы</button>
                <section className="section-header">
                  <div>
                    <p className="eyebrow">Детский сад №12 «Радуга» · {openGroup.age}</p>
                    <h1>Группа «{openGroup.name}»</h1>
                    <p>Воспитатель — {openGroup.teacher}. Выберите ребёнка, чтобы открыть календарь посещений.</p>
                  </div>
                  <span className="report-complete"><i /> Средняя посещаемость группы · {groupPercent}%</span>
                </section>

                <section className="panel att-list-panel">
                  <div className="att-list-head">
                    <div><p className="overline">Дети группы</p><h2>{attendanceMonth.label}</h2></div>
                    <AttendanceMonthSwitch monthIdx={attendanceMonthIdx} onChange={setAttendanceMonthIdx} />
                  </div>
                  <div className="att-children-list">
                    {roster.map((child) => {
                      const stats = attendanceStats(attendance[child.id], attendanceMonth.year, attendanceMonth.month);
                      const presentTodayChild = attendance[child.id]?.[TODAY_ISO] === "present";
                      return (
                        <button type="button" className="att-child-row" key={child.id} onClick={() => setDirectorAttendanceChild(child.name)}>
                          <span className={`child-avatar ${child.tone}`}>{getInitials(child.name, "?")}</span>
                          <span className="att-child-copy">
                            <strong>{child.name}</strong>
                            <small>{child.age} · {child.parent}</small>
                          </span>
                          <span className={`att-status-pill ${presentTodayChild ? "present" : "absent"}`}>
                            <i /> {presentTodayChild ? "В садике" : "Отсутствует"}
                          </span>
                          <span className="att-child-stats">{stats.present}/{stats.total} рабочих дней · {stats.percent}%</span>
                          <Icon name="chevron" size={16} />
                        </button>
                      );
                    })}
                  </div>
                  <p className="att-list-footnote">{presentToday} из {roster.length} {childrenCountLabel(roster.length)} в садике сегодня · средняя посещаемость группы {groupPercent}%</p>
                </section>
              </div>
            );
          }

          const groupCards = groups.map((group) => {
            const roster = childrenOfGroup(group.id, childrenList);
            const presentToday = roster.filter((child) => attendance[child.id]?.[TODAY_ISO] === "present").length;
            const stats = monthStatsForGroup(group.id, attendance, attendanceMonth.year, attendanceMonth.month, childrenList);
            const percent = stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0;
            return { group, roster, presentToday, ...stats, percent };
          });
          const overall = groupCards.reduce((acc, card) => ({ present: acc.present + card.present, total: acc.total + card.total }), { present: 0, total: 0 });
          const overallPercent = overall.total > 0 ? Math.round((overall.present / overall.total) * 100) : 0;
          return (
            <div className="content section-view">
              <section className="section-header">
                <div>
                  <p className="eyebrow">Детский сад №12 «Радуга» · {groups.length} {groupsCountLabel(groups.length)}</p>
                  <h1>Посещаемость</h1>
                </div>
                <span className="report-complete"><i /> Средняя посещаемость садика · {overallPercent}%</span>
              </section>

              <TabArtHeader
                art="attendance"
                tone="mint"
                overline="Посещаемость"
                title="Посещаемость садика"
                badge={`Средняя ${overallPercent}% за месяц`}
              />

              <div className="att-group-grid">
                {groupCards.map(({ group, roster, presentToday, percent }) => (
                  <button type="button" className="att-group-card" key={group.id} onClick={() => setDirectorAttendanceGroup(group.id)}>
                    <span className="att-group-top">
                      <span className={`group-dot ${group.tone}`} />
                      <span className="att-group-name"><strong>Группа «{group.name}»</strong><small>{group.age} · {roster.length} {childrenCountLabel(roster.length)}</small></span>
                      <Icon name="chevron" size={16} />
                    </span>
                    <span className="att-group-teacher"><span>Воспитатель</span><strong>{group.teacher}</strong></span>
                    <span className="att-group-today">
                      <span className={`att-status-pill ${presentToday === roster.length ? "present" : presentToday === 0 ? "absent" : "partial"}`}>
                        <i /> {presentToday} из {roster.length} в садике
                      </span>
                    </span>
                    <span className="att-group-month">
                      <span className="att-group-label">Средняя посещаемость группы</span>
                      <span className="att-group-percent">{percent}%</span>
                    </span>
                    <span className="att-progress"><i style={{ width: `${percent}%` }} /></span>
                  </button>
                ))}
              </div>
            </div>
          );
        })()}

        {roleMode === "director" && active === "Отчёты" && (() => {
          const openGroup = directorReportsGroup ? groups.find((group) => group.id === directorReportsGroup) ?? null : null;
          const openChild = directorReportsChild && openGroup ? childrenOfGroup(openGroup.id, childrenList).find((child) => child.name === directorReportsChild) ?? null : null;

          if (openGroup && openChild) {
            const dayOpts = directorReportDays;
            const dayReports = dayOpts.map((_, idx) => directorReportFor(openChild, openGroup, idx));
            const dayIndex = Math.min(directorReportsDay, dayOpts.length - 1);
            const day = dayOpts[dayIndex];
            const current = dayReports[dayIndex];
            return (
              <div className="content section-view">
                <button type="button" className="kid-folder-back" onClick={() => { setDirectorReportsChild(null); setDirectorReportsDay(0); }}>← К списку детей</button>
                <section className="section-header">
                  <div>
                    <p className="eyebrow">Группа «{openGroup.name}» · {openChild.age} · родитель: {openChild.parent}</p>
                    <h1>{openChild.name}</h1>
                  </div>
                  <span className={`report-complete ${current.filled ? "" : "muted"}`}><i />{current.filled ? "Отчёт заполнен" : "Отчёт не заполнен"}</span>
                </section>

                <div className="reports-layout director-report-layout">
                  <aside className="report-dates">
                    <div className="report-dates-heading"><p className="overline">{formatMonthYear(TODAY_ISO)}</p><h2>Даты отчётов</h2></div>
                    {dayOpts.map((option, idx) => {
                      const report = dayReports[idx];
                      return (
                        <button
                          type="button"
                          className={`report-date-card ${dayIndex === idx ? "selected" : ""}`}
                          key={option.iso}
                          onClick={() => setDirectorReportsDay(idx)}
                        >
                          {report.photo
                            ? <span className="report-date-art report-date-thumb"><img src={report.photo} alt="" /></span>
                            : <span className={`report-date-art ${idx === 0 ? "garden" : idx === 1 ? "art" : "rain"}`}><span className="mini-person" /></span>}
                          <span className="report-date-copy">
                            <small>{option.weekday}</small>
                            <strong>{option.date}</strong>
                            <em>{report.filled ? "Отчёт заполнен" : "Не заполнен"}</em>
                          </span>
                          <span className={`child-report-status ${report.filled ? "done" : "pending"}`}>{report.filled ? "✓" : "!"}</span>
                        </button>
                      );
                    })}
                  </aside>

                  <section className="panel report-detail">
                    <div className="report-detail-top">
                      <div>
                        <p className="overline">{day.weekday} · {day.date}</p>
                        <h2>{openChild.name}</h2>
                        <span>{openChild.age} · воспитатель: {openGroup.teacher}</span>
                      </div>
                      <span className={`report-complete ${current.filled ? "" : "muted"}`}><i />{current.filled ? "Отчёт заполнен" : "Отчёт не заполнен"}</span>
                    </div>

                    {current.photo && (
                      <div className="report-main-photo real-photo" onClick={() => setLightboxPhoto(current.photo ?? null)}>
                        <img src={current.photo} alt={`Фото дня · ${openChild.name}`} />
                        <span className="report-photo-badge">Фото дня</span>
                        <button type="button" onClick={(event) => { event.stopPropagation(); setLightboxPhoto(current.photo ?? null); }}>
                          <Icon name="gallery" size={15} />Открыть крупно
                        </button>
                      </div>
                    )}

                    <div className="report-vitals-grid teacher-vitals">
                      <div><span className="metric-icon mint"><Icon name="food" /></span><small>Аппетит</small><strong>{current.appetite}</strong></div>
                      <div><span className="metric-icon lilac"><Icon name="moon" /></span><small>Дневной сон</small><strong>{current.sleep}</strong></div>
                      <div><span className="metric-icon yellow"><Icon name="heart" /></span><small>Настроение</small><strong>{current.moodLevel}</strong></div>
                      <div><span className="metric-icon coral"><Icon name="thermometer" /></span><small>Температура</small><strong>{current.temperature}</strong></div>
                    </div>

                    <div className="report-day-summary single-report-box">
                      <p className="overline">Итоги дня (единый текст отчёта)</p>
                      <p>{current.filled && current.daySummary.trim() ? current.daySummary : "Отчёт за этот день ещё не заполнен."}</p>
                    </div>
                    <p className="director-report-author">{current.filled ? `Отчёт заполнил воспитатель — ${openGroup.teacher}` : `Отчёт ждёт воспитателя — ${openGroup.teacher}`}</p>
                  </section>
                </div>
              </div>
            );
          }

          if (openGroup) {
            const roster = childrenOfGroup(openGroup.id, childrenList);
            const todayReports = roster.map((child) => directorReportFor(child, openGroup, 0));
            const filledToday = todayReports.filter((report) => report.filled).length;
            const percent = roster.length > 0 ? Math.round((filledToday / roster.length) * 100) : 0;
            return (
              <div className="content section-view">
                <button type="button" className="kid-folder-back" onClick={() => { setDirectorReportsGroup(null); setDirectorReportsChild(null); }}>← Все группы</button>
                <section className="section-header">
                  <div>
                    <p className="eyebrow">Детский сад №12 «Радуга» · {openGroup.age}</p>
                    <h1>Группа «{openGroup.name}»</h1>
                    <p>Воспитатель — {openGroup.teacher}. Выберите ребёнка, чтобы открыть его отчёт.</p>
                  </div>
                  <span className="report-complete"><i /> Заполнено {filledToday} из {roster.length} за сегодня</span>
                </section>

                <section className="panel att-list-panel">
                  <div className="att-list-head">
                    <div><p className="overline">Дети группы</p><h2>Отчёты за сегодня, {formatDayMonth(TODAY_ISO)}</h2></div>
                    <span className="report-group-percent">{percent}% заполнено</span>
                  </div>
                  <div className="att-children-list">
                    {roster.map((child, index) => {
                      const report = todayReports[index];
                      return (
                        <button type="button" className="att-child-row" key={child.id} onClick={() => { setDirectorReportsChild(child.name); setDirectorReportsDay(0); }}>
                          <span className={`child-avatar ${child.tone}`}>{getInitials(child.name, "?")}</span>
                          <span className="att-child-copy">
                            <strong>{child.name}</strong>
                            <small>{child.age} · {child.parent}</small>
                          </span>
                          <span className={`att-status-pill ${report.filled ? "present" : "absent"}`}>
                            <i /> {report.filled ? "Отчёт заполнен" : "Не заполнен"}
                          </span>
                          <span className="att-child-stats">{report.filled ? `Аппетит: ${report.appetite} · Настроение: ${report.moodLevel.toLowerCase()}` : "Ждёт отчёт воспитателя"}</span>
                          <Icon name="chevron" size={16} />
                        </button>
                      );
                    })}
                  </div>
                  <p className="att-list-footnote">Заполнено {filledToday} из {roster.length} отчётов за сегодня · воспитатель {openGroup.teacher}</p>
                </section>
              </div>
            );
          }

          return (
            <div className="content section-view">
              <section className="section-header">
                <div>
                  <p className="eyebrow">Детский сад №12 «Радуга» · {groups.length} {groupsCountLabel(groups.length)}</p>
                  <h1>Отчёты</h1>
                </div>
                <span className="report-complete"><i /> Заполнено {directorReportsFilledTotal} из {directorReportsRosterTotal} за сегодня</span>
              </section>

              <TabArtHeader
                art="reports"
                tone="lilac"
                overline={TODAY_LABEL}
                title="Отчёты"
                badge={`Заполнено ${directorReportsFilledTotal} из ${directorReportsRosterTotal}`}
              />

              <div className="att-group-grid">
                {directorReportGroups.map(({ group, roster, filled, percent }) => (
                  <button
                    type="button"
                    className="att-group-card"
                    key={group.id}
                    onClick={() => { setDirectorReportsGroup(group.id); setDirectorReportsChild(null); setDirectorReportsDay(0); }}
                  >
                    <span className="att-group-top">
                      <span className={`group-dot ${group.tone}`} />
                      <span className="att-group-name"><strong>Группа «{group.name}»</strong><small>{group.age} · {roster.length} {childrenCountLabel(roster.length)}</small></span>
                      <Icon name="chevron" size={16} />
                    </span>
                    <span className="att-group-teacher"><span>Воспитатель</span><strong>{group.teacher}</strong></span>
                    <span className="att-group-today">
                      <span className={`att-status-pill ${filled === roster.length ? "present" : filled === 0 ? "absent" : "partial"}`}>
                        <i /> {filled} из {roster.length} отчётов
                      </span>
                    </span>
                    <span className="att-group-month">
                      <span className="att-group-label">Заполнено отчётов за сегодня</span>
                      <span className="att-group-percent">{percent}%</span>
                    </span>
                    <span className="att-progress"><i style={{ width: `${percent}%` }} /></span>
                  </button>
                ))}
              </div>
            </div>
          );
        })()}

        {roleMode === "director" && active === "Просьбы" && (() => {
          const filters: Array<"Все" | "Ожидает" | "Принято" | "Выполнено"> = ["Все", "Ожидает", "Принято", "Выполнено"];
          const filteredRequests = directorRequestsFilter === "Все"
            ? parentRequests
            : parentRequests.filter((item) => item.status === directorRequestsFilter);
          const countByStatus = (status: ParentRequestItem["status"]) => parentRequests.filter((item) => item.status === status).length;
          return (
            <div className="content section-view">
              <section className="section-header">
                <div>
                  <p className="eyebrow">Детский сад №12 «Радуга»</p>
                  <h1>Просьбы</h1>
                </div>
                <span className="report-complete"><i /> {pendingRequestsCount} ожидают внимания</span>
              </section>

              <TabArtHeader
                art="requests"
                tone="peach"
                overline={TODAY_LABEL}
                title="Просьбы"
                badge={`${pendingRequestsCount} новых из ${parentRequests.length}`}
              />

              <div className="teacher-requests-layout">
                <section className="panel request-list-panel director-requests-panel">
                  <div className="folders-heading">
                    <div><p className="overline">Обращения родителей</p><h2>Просьбы воспитателям</h2></div>
                    <span>{filteredRequests.length} {requestCountLabel(filteredRequests.length)}</span>
                  </div>
                  <div className="director-request-filters" role="tablist" aria-label="Фильтр просьб по статусу">
                    {filters.map((status) => (
                      <button
                        type="button"
                        key={status}
                        role="tab"
                        aria-selected={directorRequestsFilter === status}
                        className={`director-request-filter ${directorRequestsFilter === status ? "active" : ""}`}
                        onClick={() => setDirectorRequestsFilter(status)}
                      >
                        {status === "Ожидает" ? "Ожидают" : status}
                        <b>{status === "Все" ? parentRequests.length : countByStatus(status)}</b>
                      </button>
                    ))}
                  </div>
                  <div className="request-cards director-request-cards">
                    {filteredRequests.map((item) => (
                      <article className="panel request-card director-request-card" key={item.id}>
                        <div className="request-card-top">
                          <div className="request-card-meta">
                            <span className="request-cat-pill">{item.category}</span>
                            <small>{item.when}</small>
                          </div>
                          <span className={`request-status ${item.status === "Выполнено" ? "done" : item.status === "Принято" ? "accepted" : "pending"}`}>{item.status}</span>
                        </div>
                        <div className="request-child-line">
                          <i />
                          <strong>{item.childName ?? "Соня Ковалева"}</strong>
                          <span>· {item.parentName ?? "Анна Ковалева"}</span>
                        </div>
                        <p className="request-card-text">{item.text}</p>
                        {item.staffNote
                          ? <p className="request-staff-note">{item.staffNote}</p>
                          : <p className="request-staff-note muted">Воспитатель ещё не добавил заметку</p>}
                      </article>
                    ))}
                    {filteredRequests.length === 0 && <p className="kid-folder-empty">Просьб в этом статусе пока нет.</p>}
                  </div>
                </section>

                <aside className="teacher-requests-aside director-requests-aside">
                  <article className="panel status-summary-panel">
                    <p className="overline">Сводка</p>
                    <h2>Статусы просьб</h2>
                    <div className="status-summary">
                      <div><span>Ожидают</span><strong>{countByStatus("Ожидает")}</strong></div>
                      <div><span>В работе</span><strong>{countByStatus("Принято")}</strong></div>
                      <div><span>Выполнено</span><strong>{countByStatus("Выполнено")}</strong></div>
                    </div>
                  </article>
                </aside>
              </div>
            </div>
          );
        })()}

        {roleMode === "director" && active === "Группы и персонал" && (() => {
          const openGroup = directorRosterGroup ? groups.find((group) => group.id === directorRosterGroup) ?? null : null;

          if (openGroup) {
            const roster = childrenOfGroup(openGroup.id, childrenList);
            const presentToday = roster.filter((child) => attendance[child.id]?.[TODAY_ISO] === "present").length;
            const groupStats = monthStatsForGroup(openGroup.id, attendance, attendanceMonth.year, attendanceMonth.month, childrenList);
            const groupPercent = groupStats.total > 0 ? Math.round((groupStats.present / groupStats.total) * 100) : 0;
            return (
              <div className="content section-view">
                <button type="button" className="kid-folder-back" onClick={() => setDirectorRosterGroup(null)}>← Все группы</button>
                <section className="section-header">
                  <div>
                    <p className="eyebrow">Детский сад №12 «Радуга» · {openGroup.age}</p>
                    <h1>Группа «{openGroup.name}»</h1>
                    <p>Воспитатель — {openGroup.teacher}{openGroup.extraTeachers && openGroup.extraTeachers.length > 0 ? `, второй воспитатель — ${openGroup.extraTeachers.join(", ")}` : ""}, помощник — {openGroup.assistant}. Смена группы 08:00–18:00.</p>
                  </div>
                  <span className="report-complete"><i /> {roster.length} {childrenCountLabel(roster.length)} в списке</span>
                </section>

                <section className="panel">
                  <div className="panel-heading">
                    <div><p className="overline">Дети группы</p><h2>Список детей</h2></div>
                    <span className="attendance-summary">{presentToday} в садике · {roster.length - presentToday} {absentWord(roster.length - presentToday)}</span>
                  </div>
                  <div className="roster-list">
                    {roster.map((child) => {
                      const presentTodayChild = attendance[child.id]?.[TODAY_ISO] === "present";
                      const stats = attendanceStats(attendance[child.id], attendanceMonth.year, attendanceMonth.month);
                      return (
                        <article className="roster-row" key={child.id}>
                          <span className={`child-avatar small ${child.tone}`}>{getInitials(child.name, "?")}</span>
                          <div className="roster-copy">
                            <strong>{child.name}</strong>
                            <span>{child.age} · родитель: {child.parent}</span>
                          </div>
                          <span className={`att-status-pill ${presentTodayChild ? "present" : "absent"}`}>
                            <i /> {presentTodayChild ? "В садике" : "Отсутствует"}
                          </span>
                          <span className="roster-stats">{stats.present}/{stats.total} · {stats.percent}%</span>
                        </article>
                      );
                    })}
                  </div>
                  <p className="att-list-footnote">Средняя посещаемость группы за {attendanceMonth.label.toLowerCase()}: {groupPercent}%</p>
                </section>
              </div>
            );
          }

          return (
            <div className="content section-view">
              <section className="section-header staff-section-header">
                <div><p className="eyebrow">Детский сад №12 «Радуга»</p><h1>Группы и персонал</h1></div>
                <div className="staff-header-actions">
                  <span className="report-complete"><i /> {groups.length} {groupsCountLabel(groups.length)} · {totalChildren} {childrenCountLabel(totalChildren)}</span>
                  <button
                    type="button"
                    className="staff-add-button"
                    onClick={() => { setStaffFormOpen((open) => !open); setStaffNotice(""); }}
                  >
                    <Icon name="plus" size={15} /> {staffFormOpen ? "Свернуть форму" : "Добавить или сменить воспитателя"}
                  </button>
                </div>
              </section>
              <TabArtHeader
                art="groups"
                tone="mint"
                overline="Группы и персонал"
                title={groups.length === 5 ? "Пять групп «Радуги»" : `${groups.length} ${groupsCountLabel(groups.length)} «Радуги»`}
                badge={`${groups.length} ${groupsCountLabel(groups.length)} · ${totalChildren} ${childrenCountLabel(totalChildren)}`}
              />

              {staffFormOpen && (
                <section className="panel staff-form-panel">
                  <div className="panel-heading">
                    <div>
                      <p className="overline">Персонал</p>
                      <h2>{staffMode === "replace" ? "Сменить воспитателя в группе" : "Добавить воспитателя или группу"}</h2>
                    </div>
                    <button type="button" className="staff-form-close" onClick={() => setStaffFormOpen(false)} aria-label="Закрыть форму">
                      <Icon name="close" size={16} />
                    </button>
                  </div>

                  <div className="staff-mode-switch" role="tablist" aria-label="Режим изменения">
                    <button
                      type="button"
                      className={staffMode === "replace" ? "active" : ""}
                      onClick={() => setStaffMode("replace")}
                      aria-pressed={staffMode === "replace"}
                    >
                      Заменить воспитателя
                    </button>
                    <button
                      type="button"
                      className={staffMode === "expand" ? "active" : ""}
                      onClick={() => setStaffMode("expand")}
                      aria-pressed={staffMode === "expand"}
                    >
                      Добавить воспитателя / новую группу
                    </button>
                  </div>

                  <form className="staff-form" onSubmit={saveStaffAssignment}>
                    <div className="staff-form-grid">
                      <label>
                        <span>ФИО воспитателя</span>
                        <input
                          type="text"
                          placeholder="Например, Соколова Мария Петровна"
                          value={staffName}
                          onChange={(event) => setStaffName(event.target.value)}
                        />
                      </label>
                      <label>
                        <span>Должность</span>
                        <select value={staffPosition} onChange={(event) => setStaffPosition(event.target.value as TeacherPosition)}>
                          {TEACHER_POSITIONS.map((option) => <option key={option} value={option}>{option}</option>)}
                        </select>
                      </label>
                      <label>
                        <span>Телефон</span>
                        <input
                          type="tel"
                          placeholder="+7 999 123-45-67"
                          value={staffPhone}
                          onChange={(event) => setStaffPhone(event.target.value)}
                        />
                      </label>
                      {staffMode === "expand" ? (
                        <label>
                          <span>Куда добавить</span>
                          <select
                            value={staffExpandTarget === "new" ? "new" : staffGroupId}
                            onChange={(event) => {
                              if (event.target.value === "new") {
                                setStaffExpandTarget("new");
                              } else {
                                setStaffExpandTarget("existing");
                                setStaffGroupId(event.target.value);
                              }
                            }}
                          >
                            {groups.map((group) => (
                              <option key={group.id} value={group.id}>
                                Группа «{group.name}» · сейчас {group.teacher}
                              </option>
                            ))}
                            <option value="new">Новая группа</option>
                          </select>
                        </label>
                      ) : (
                        <label>
                          <span>Группа</span>
                          <select value={staffGroupId} onChange={(event) => setStaffGroupId(event.target.value)}>
                            {groups.map((group) => (
                              <option key={group.id} value={group.id}>
                                Группа «{group.name}» · сейчас {group.teacher}
                              </option>
                            ))}
                          </select>
                        </label>
                      )}
                      {staffMode === "expand" && staffExpandTarget === "new" && (
                        <label>
                          <span>Название новой группы</span>
                          <input
                            type="text"
                            placeholder="Например, Облачко"
                            value={staffNewGroup}
                            onChange={(event) => setStaffNewGroup(event.target.value)}
                          />
                        </label>
                      )}
                      <label className="staff-form-note-field">
                        <span>Примечание (необязательно)</span>
                        <input
                          type="text"
                          placeholder="Например: с понедельника, стаж 9 лет"
                          value={staffNote}
                          onChange={(event) => setStaffNote(event.target.value)}
                        />
                      </label>
                    </div>
                    {staffNotice && <p className="staff-form-error">{staffNotice}</p>}
                    <div className="staff-form-actions">
                      <button type="button" className="staff-form-cancel" onClick={() => setStaffFormOpen(false)}>Отмена</button>
                      <button type="submit" className="request-submit-btn">
                        <Icon name="check" size={15} /> Сохранить изменение
                      </button>
                    </div>
                  </form>
                </section>
              )}

              {staffNotice && !staffFormOpen && <p className="staff-form-notice">{staffNotice}</p>}

              <div className="staff-layout split">
                <section className="panel">
                  <div className="panel-heading"><div><p className="overline">Группы</p><h2>Группы и воспитатели</h2></div><span className="attendance-summary">Нажмите на группу — откроется список детей</span></div>
                  <div className="staff-groups-grid">
                    {groups.map((group) => {
                      const presentToday = childrenOfGroup(group.id, childrenList).filter((child) => attendance[child.id]?.[TODAY_ISO] === "present").length;
                      return (
                        <article className="staff-group-card" key={group.id}>
                          <button type="button" className="staff-group-open" onClick={() => setDirectorRosterGroup(group.id)}>
                            <span className="staff-group-card-top">
                              <span className="group-name-cell">
                                <span className={`group-dot ${group.tone}`} />
                                <span><strong>Группа «{group.name}»</strong><small>{group.age} · {group.children} {childrenCountLabel(group.children)}</small></span>
                              </span>
                              <Icon name="chevron" size={16} />
                            </span>
                            <span className="staff-group-people">
                              <span><span>Воспитатель</span><strong>{group.teacher}</strong></span>
                              {group.extraTeachers && group.extraTeachers.length > 0 && (
                                <span><span>Второй воспитатель</span><strong>{group.extraTeachers.join(", ")}</strong></span>
                              )}
                              <span><span>Помощник</span><strong>{group.assistant}</strong></span>
                              <span><span>Сегодня</span><strong>{presentToday} в садике</strong></span>
                            </span>
                          </button>
                          <button
                            type="button"
                            className="staff-quick-change"
                            onClick={() => {
                              setStaffMode("replace");
                              setStaffExpandTarget("existing");
                              setStaffGroupId(group.id);
                              setStaffName("");
                              setStaffPhone("");
                              setStaffNote("");
                              setStaffNotice("");
                              setStaffFormOpen(true);
                            }}
                          >
                            <Icon name="users" size={13} /> Сменить воспитателя
                          </button>
                        </article>
                      );
                    })}
                  </div>
                </section>

                <section className="panel staff-archive-panel">
                  <div className="panel-heading">
                    <div><p className="overline">Архив</p><h2>Снятые с групп</h2></div>
                    <span className="attendance-summary">{retiredTeachers.length}</span>
                  </div>
                  {retiredTeachers.length === 0 ? (
                    <p className="mini-cal-empty">Пока никто не снят с группы.</p>
                  ) : (
                    <div className="staff-archive-list">
                      {retiredTeachers.map((teacher) => (
                        <div className="staff-archive-row" key={teacher.id}>
                          <span className="avatar avatar-teacher">{getInitials(teacher.name, "В")}</span>
                          <div>
                            <strong>{teacher.name}</strong>
                            <span>Группа «{teacher.group}» · {teacher.since}</span>
                            <small>{teacher.reason}</small>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </div>
          );
        })()}

        {roleMode === "director" && active === "Объявления" && (
          <div className="content section-view">
            <section className="section-header">
              <div><p className="eyebrow">Детский сад №12 «Радуга»</p><h1>Объявления</h1></div>
              <span className="report-complete"><i /> {announcements.length} опубликовано</span>
            </section>
            <TabArtHeader
              art="notifications"
              tone="peach"
              overline="Объявления"
              title="Новости для родителей"
              badge={`${announcements.length} опубликовано`}
            />
            <div className="announcements-grid">
              <section className="panel announcement-form-panel">
                <div className="panel-heading"><div><p className="overline">Новая рассылка</p><h2>Объявление</h2></div></div>
                <form className="announcement-form" onSubmit={publishAnnouncement}>
                  <label><span>Заголовок</span><input type="text" value={announcementTitle} onChange={(event) => setAnnouncementTitle(event.target.value)} placeholder="Например: Родительское собрание" required /></label>
                  <label>
                    <span>Кому</span>
                    <select value={announcementTarget} onChange={(event) => setAnnouncementTarget(event.target.value)}>
                      <option value="Все группы">Все группы</option>
                      {groups.map((group) => <option key={group.id} value={`Группа «${group.name}»`}>Группа «{group.name}»</option>)}
                    </select>
                  </label>
                  <label><span>Текст объявления</span><textarea value={announcementText} onChange={(event) => setAnnouncementText(event.target.value)} placeholder="Что нужно сообщить родителям..." required /></label>
                  <button type="submit" className="request-submit-btn" disabled={!announcementTitle.trim() || !announcementText.trim()}>
                    <Icon name="megaphone" size={15} /> Опубликовать
                  </button>
                  {announcementNotice && <p className="announcement-notice">{announcementNotice}</p>}
                </form>
              </section>
              <section className="announcement-list-panel">
                <div className="folders-heading"><div><p className="overline">Опубликовано</p><h2>Все объявления</h2></div><span>{announcements.length}</span></div>
                <div className="announcement-list">
                  {announcements.map((announcement) => (
                    <article className="panel announcement-card" key={announcement.id}>
                      <div className="announcement-top"><span className="request-cat-pill">{announcement.target}</span><small>{announcement.date}</small></div>
                      <h3>{announcement.title}</h3>
                      <p>{announcement.text}</p>
                      <span className="announcement-author">{announcement.author} · администрация</span>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {roleMode === "parent" && active === "Меню" && (
          <div className="content section-view">
            <section className="section-header">
              <div><p className="eyebrow">{displayGroup}</p><h1>Меню на неделю</h1></div>
              <span className="report-complete"><i /> {menuWeekLabel}</span>
            </section>
            <TabArtHeader
              art="menu"
              tone="peach"
              overline="Питание"
              title="Меню"
              badge={menuWeekLabel}
            />
            <div className="menu-editor-layout parent-menu-layout">
              <section className="panel menu-editor-days-panel">
                <div className="panel-heading"><div><p className="overline">Дни недели</p><h2>{menuMonthLabel}</h2></div></div>
                <div className="menu-editor-days parent-menu-days">
                  {menuItems.map((item, index) => (
                    <button
                      type="button"
                      key={item.day}
                      className={menuDay === index ? "selected" : ""}
                      onClick={() => setMenuDay(index)}
                    >
                      <span>{item.day}</span>
                      <strong>{item.date}</strong>
                      <small>{item.meals[0]}</small>
                    </button>
                  ))}
                </div>
              </section>
              <section className="panel parent-menu-day">
                <div className="panel-heading">
                  <div><p className="overline">{menuItems[menuDay].day} · {menuItems[menuDay].date} {menuItems[menuDay].monthGen}</p><h2>Блюда дня</h2></div>
                </div>
                <div className="parent-meal-cards">
                  {["Завтрак", "Обед", "Полдник"].map((meal, index) => (
                    <div className="parent-meal-card" key={meal}>
                      <div className="parent-meal-icon"><Icon name="food" size={22} /></div>
                      <div><span>{meal}</span><strong>{menuItems[menuDay].meals[index]}</strong></div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {roleMode === "director" && active === "Меню" && (
          <div className="content section-view">
            <section className="section-header">
              <div><p className="eyebrow">Детский сад №12 «Радуга»</p><h1>Меню на неделю</h1></div>
              <span className="report-complete"><i /> {menuWeekLabel}</span>
            </section>
            <TabArtHeader
              art="menu"
              tone="peach"
              overline="Меню"
              title="Завтрак, обед и полдник"
              badge={menuWeekLabel}
            />
            <div className="menu-editor-layout">
              <section className="panel menu-editor-days-panel">
                <div className="panel-heading"><div><p className="overline">Дни недели</p><h2>{menuMonthLabel}</h2></div></div>
                <div className="menu-editor-days">
                  {menuItems.map((item, index) => (
                    <button
                      type="button"
                      key={item.day}
                      className={directorMenuDay === index ? "selected" : ""}
                      onClick={() => {
                        setDirectorMenuDay(index);
                        setMenuDraft(menuItems[index].meals);
                        setMenuNotice("");
                      }}
                    >
                      <span>{item.day}</span>
                      <strong>{item.date}</strong>
                      <small>{item.meals[0]}</small>
                    </button>
                  ))}
                </div>
              </section>
              <section className="panel menu-editor-form-panel">
                <div className="panel-heading">
                  <div><p className="overline">{menuItems[directorMenuDay].day} · {menuItems[directorMenuDay].date} {menuItems[directorMenuDay].monthGen}</p><h2>Блюда дня</h2></div>
                  {menuNotice && <span className="menu-saved-badge"><Icon name="check" size={13} />Сохранено</span>}
                </div>
                <form className="announcement-form menu-editor-form" onSubmit={saveWeekMenu}>
                  {["Завтрак", "Обед", "Полдник"].map((meal, index) => (
                    <label key={meal}>
                      <span>{meal}</span>
                      <input
                        type="text"
                        value={menuDraft[index]}
                        onChange={(event) => {
                          const value = event.target.value;
                          setMenuDraft((current) => current.map((item, i) => i === index ? value : item));
                          setMenuNotice("");
                        }}
                        placeholder={index === 0 ? "Например: Овсяная каша с ягодами" : index === 1 ? "Например: Суп куриный с лапшой" : "Например: Творожная запеканка"}
                        required
                      />
                    </label>
                  ))}
                  <button type="submit" className="request-submit-btn" disabled={menuDraft.some((meal) => !meal.trim())}>
                    <Icon name="check" size={15} /> Сохранить меню
                  </button>
                  {menuNotice && <p className="announcement-notice">{menuNotice}</p>}
                </form>
                <div className="menu-editor-preview">
                  <p className="overline">Так увидят родители</p>
                  <div className="menu-days">
                    {menuItems.map((item, index) => (
                      <button key={item.day} className={directorMenuDay === index ? "selected" : ""} onClick={() => { setDirectorMenuDay(index); setMenuDraft(menuItems[index].meals); setMenuNotice(""); }}>
                        <span>{item.day}</span><strong>{item.date}</strong>
                      </button>
                    ))}
                  </div>
                  <div className="meal-list">
                    {["Завтрак", "Обед", "Полдник"].map((meal, index) => (
                      <div key={meal}><span>{meal}</span><strong>{menuDraft[index]}</strong></div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>
        )}
      </main>

      <nav className={`mobile-nav${mobileNavItems.length >= 7 ? " dense" : ""}`} style={{ gridTemplateColumns: `repeat(${mobileNavItems.length}, minmax(0, 1fr))` }}>
        {mobileNavItems.map((item) => <button key={item.label} className={active === item.label ? "active" : ""} onClick={() => switchSection(item.label)}><Icon name={item.icon} /><span>{item.label}</span></button>)}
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
                const targetIdx = visibleConversations.findIndex((c) => messageRecipient.startsWith(c.name.split(" ")[0]) || c.name === messageRecipient);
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
