export type Lang = 'bg' | 'en';

type Hero = {
  eyebrow: string; title1: string; title2: string; title3: string; title4: string;
  desc: string; cta: string; ghost: string;
};

type ConfShape = { id: string; label: string; hint: string };
type ConfFlavor = { id: string; label: string; desc: string };
type ConfSize = { id: string; diam: string; portions: string; price: number; popular?: string };
type ConfTopper = { id: string; label: string; add: number };

type Conf = {
  step: string; of: string;
  shape: string; shapeHint: string;
  flavor: string; flavorHint: string;
  size: string; sizeHint: string;
  decor: string; decorHint: string;
  message: string; messageHint: string;
  date: string; summary: string; total: string;
  submit: string; submitted: string; back: string; next: string;
  shapes: ConfShape[]; flavors: ConfFlavor[]; sizes: ConfSize[]; toppers: ConfTopper[];
  msgPlaceholder: string; currency: string;
};

type Footer = { addr: string; hours: string };
type Nav = { catalog: string; custom: string; studio: string; story: string };

export type PastelitoDict = { nav: Nav; hero: Hero; conf: Conf; footer: Footer };

export const DICT: Record<Lang, PastelitoDict> = {
  bg: {
    nav: { catalog: 'Каталог', custom: 'Поръчай', studio: 'Ателие', story: 'История' },
    hero: {
      eyebrow: 'Сладкарница · Варна · от 2019',
      title1: 'Тортата',
      title2: 'на твоя ден',
      title3: 'сглобена с',
      title4: 'твоя вкус',
      desc: 'Конфигуратор за торти по поръчка. Избери форма, пълнеж и декорация — приготвяме до 48 часа след потвърждение.',
      cta: 'Започни поръчка',
      ghost: 'Виж колекцията',
    },
    conf: {
      step: 'СТЪПКА', of: 'от',
      shape: 'Форма', shapeHint: 'Изберете силуета на тортата.',
      flavor: 'Пълнеж', flavorHint: 'Един основен крем и един контраст.',
      size: 'Размер', sizeHint: 'По брой порции, лесно увеличаване.',
      decor: 'Декорация', decorHint: 'Финален щрих върху тортата.',
      message: 'Надпис', messageHint: 'До 36 знака, изписан с шоколад.',
      date: 'Дата за получаване', summary: 'Резюме', total: 'Обща цена',
      submit: 'Резервирай чрез WhatsApp', submitted: 'Изпратено!',
      back: 'Назад', next: 'Напред',
      shapes: [
        { id: 'round',  label: 'Кръгла',  hint: 'Класика' },
        { id: 'heart',  label: 'Сърце',   hint: 'Годеж · Юбилей' },
        { id: 'square', label: 'Квадрат', hint: 'Модерна' },
      ],
      flavors: [
        { id: 'pistachio', label: 'Шамфъстък & роза',  desc: 'Сицилиански шамфъстък с розова вода' },
        { id: 'vanilla',   label: 'Ванилия & малина',  desc: 'Мадагаскарска ванилия с пресни малини' },
        { id: 'cocoa',     label: 'Какао & лешник',    desc: 'Белгийско какао 70% с печени лешници' },
        { id: 'lemon',     label: 'Лимон & боровинка', desc: 'Лимонов крем и боровиново компоте' },
      ],
      sizes: [
        { id: 'sm', diam: '16 см', portions: '6 порции',  price: 48 },
        { id: 'md', diam: '20 см', portions: '10 порции', price: 72, popular: 'Топ избор' },
        { id: 'lg', diam: '26 см', portions: '16 порции', price: 108 },
        { id: 'xl', diam: '32 см', portions: '24 порции', price: 156 },
      ],
      toppers: [
        { id: 'none',    label: 'Без декорация', add: 0 },
        { id: 'flowers', label: 'Свежи цветя',   add: 12 },
        { id: 'gold',    label: 'Ядливо злато',  add: 18 },
        { id: 'fruits',  label: 'Сезонни плодове', add: 8 },
      ],
      msgPlaceholder: 'Честит рожден ден, мамо',
      currency: 'лв',
    },
    footer: { addr: 'ул. Оборище 12, Варна', hours: 'Вт–Нд · 8:00–19:30' },
  },
  en: {
    nav: { catalog: 'Catalogue', custom: 'Order', studio: 'Studio', story: 'Story' },
    hero: {
      eyebrow: 'Patisserie · Varna · since 2019',
      title1: 'A cake', title2: 'for your day',
      title3: 'built with', title4: 'your taste',
      desc: 'Custom-cake configurator. Choose shape, filling and finish — ready 48 hours after we confirm.',
      cta: 'Begin order', ghost: 'See collection',
    },
    conf: {
      step: 'STEP', of: 'of',
      shape: 'Shape', shapeHint: 'Pick the cake silhouette.',
      flavor: 'Filling', flavorHint: 'One base cream, one contrast.',
      size: 'Size', sizeHint: 'By portion count, easy to scale.',
      decor: 'Finish', decorHint: 'A final touch on top.',
      message: 'Message', messageHint: 'Up to 36 characters, piped in chocolate.',
      date: 'Pickup date', summary: 'Summary', total: 'Total',
      submit: 'Reserve via WhatsApp', submitted: 'Sent!',
      back: 'Back', next: 'Next',
      shapes: [
        { id: 'round',  label: 'Round',  hint: 'Classic' },
        { id: 'heart',  label: 'Heart',  hint: 'Engagement · Anniversary' },
        { id: 'square', label: 'Square', hint: 'Modern' },
      ],
      flavors: [
        { id: 'pistachio', label: 'Pistachio & rose',    desc: 'Sicilian pistachio with rosewater' },
        { id: 'vanilla',   label: 'Vanilla & raspberry', desc: 'Madagascar vanilla, fresh raspberries' },
        { id: 'cocoa',     label: 'Cocoa & hazelnut',    desc: 'Belgian 70% cocoa with roasted hazelnuts' },
        { id: 'lemon',     label: 'Lemon & blueberry',   desc: 'Lemon curd with blueberry compote' },
      ],
      sizes: [
        { id: 'sm', diam: '16 cm', portions: '6 portions',  price: 48 },
        { id: 'md', diam: '20 cm', portions: '10 portions', price: 72, popular: 'Most loved' },
        { id: 'lg', diam: '26 cm', portions: '16 portions', price: 108 },
        { id: 'xl', diam: '32 cm', portions: '24 portions', price: 156 },
      ],
      toppers: [
        { id: 'none',    label: 'Bare top',         add: 0 },
        { id: 'flowers', label: 'Fresh flowers',    add: 12 },
        { id: 'gold',    label: 'Edible gold leaf', add: 18 },
        { id: 'fruits',  label: 'Seasonal fruit',   add: 8 },
      ],
      msgPlaceholder: 'Happy birthday, Mum',
      currency: 'BGN',
    },
    footer: { addr: '12 Oborishte St, Varna', hours: 'Tue–Sun · 8:00–19:30' },
  },
};
