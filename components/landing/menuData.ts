import type { Lang } from './pastelitoDict';

export type MenuItem = {
  id: number;
  cat: 'cakes' | 'pastries' | 'bread' | 'cookies' | 'tarts';
  name: Record<Lang, string>;
  desc: Record<Lang, string>;
  price: number;
  img: string;
  tag?: 'new' | 'bestseller' | 'signature';
};

export type MenuCategory = { id: string; bg: string; en: string };

export const MENU_DATA: { categories: MenuCategory[]; items: MenuItem[] } = {
  categories: [
    { id: 'all',      bg: 'Всички',   en: 'All' },
    { id: 'cakes',    bg: 'Торти',    en: 'Cakes' },
    { id: 'pastries', bg: 'Сладки',   en: 'Pastries' },
    { id: 'bread',    bg: 'Хляб',     en: 'Bread' },
    { id: 'cookies',  bg: 'Бисквити', en: 'Cookies' },
    { id: 'tarts',    bg: 'Тарти',    en: 'Tarts' },
  ],
  items: [
    { id: 1, cat: 'cakes', name: { bg: 'Pavlova de framboise', en: 'Pavlova de framboise' }, desc: { bg: 'Безе, крем, малини', en: 'Meringue, cream, raspberries' }, price: 54, img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80', tag: 'signature' },
    { id: 2, cat: 'cakes', name: { bg: 'Шамфъстък & роза', en: 'Pistachio & rose' }, desc: { bg: 'Сицилиански шамфъстък, розова вода', en: 'Sicilian pistachio, rosewater' }, price: 72, img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80', tag: 'bestseller' },
    { id: 3, cat: 'cakes', name: { bg: 'Какао & лешник', en: 'Cocoa & hazelnut' }, desc: { bg: 'Белгийско 70% какао, печени лешници', en: 'Belgian 70% cocoa, roasted hazelnuts' }, price: 68, img: 'https://images.unsplash.com/photo-1464195244916-405fa0a82545?auto=format&fit=crop&w=600&q=80' },
    { id: 4, cat: 'cakes', name: { bg: 'Ванилия & малина', en: 'Vanilla & raspberry' }, desc: { bg: 'Мадагаскарска ванилия, пресни малини', en: 'Madagascar vanilla, fresh raspberries' }, price: 64, img: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=600&q=80' },
    { id: 5, cat: 'cakes', name: { bg: 'Лимон & боровинка', en: 'Lemon & blueberry' }, desc: { bg: 'Лимонов крем, боровинково компоте', en: 'Lemon curd, blueberry compote' }, price: 60, img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80' },
    { id: 6, cat: 'cakes', name: { bg: 'Смокинг', en: 'Tuxedo' }, desc: { bg: 'Тъмен шоколад, бяла ваниля', en: 'Dark chocolate, white vanilla' }, price: 78, img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80', tag: 'new' },
    { id: 7, cat: 'pastries', name: { bg: 'Кроасан бадем', en: 'Almond croissant' }, desc: { bg: 'Френско масло, франжипан', en: 'French butter, frangipane' }, price: 3.5, img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80' },
    { id: 8, cat: 'pastries', name: { bg: 'Еклер с малини', en: 'Raspberry éclair' }, desc: { bg: 'Патисри крем, пресни малини', en: 'Pastry cream, fresh raspberries' }, price: 4.2, img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80' },
    { id: 9, cat: 'pastries', name: { bg: 'Каноли', en: 'Cannoli' }, desc: { bg: 'Рикота, шамфъстък', en: 'Ricotta, pistachio' }, price: 3.8, img: 'https://images.unsplash.com/photo-1464195244916-405fa0a82545?auto=format&fit=crop&w=600&q=80' },
    { id: 10, cat: 'pastries', name: { bg: 'Макарон асорти', en: 'Macaron assortment' }, desc: { bg: '6 вкуса, ръчно правени', en: '6 flavors, handmade' }, price: 18, img: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=600&q=80', tag: 'bestseller' },
    { id: 11, cat: 'pastries', name: { bg: 'Кардамонов кифлен', en: 'Cardamom bun' }, desc: { bg: 'Ферментирал, кардамон, канела', en: 'Fermented, cardamom, cinnamon' }, price: 3.6, img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80' },
    { id: 12, cat: 'pastries', name: { bg: 'Мил фьой', en: 'Mille-feuille' }, desc: { bg: 'Карамелизирано слоесто тесто', en: 'Caramelized puff pastry' }, price: 5.4, img: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=600&q=80' },
    { id: 13, cat: 'bread', name: { bg: 'Фокача', en: 'Focaccia' }, desc: { bg: 'Розмарин, морска сол', en: 'Rosemary, sea salt' }, price: 8, img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80' },
    { id: 14, cat: 'bread', name: { bg: 'Бриош', en: 'Brioche' }, desc: { bg: 'Масло, мед, яйца', en: 'Butter, honey, eggs' }, price: 12, img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80' },
    { id: 15, cat: 'bread', name: { bg: 'Левен хляб', en: 'Sourdough' }, desc: { bg: '36ч ферментация', en: '36h fermentation' }, price: 9, img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80', tag: 'new' },
    { id: 16, cat: 'cookies', name: { bg: 'Бисквити с шоколад', en: 'Choc chip cookies' }, desc: { bg: 'Тъмен и млечен шоколад', en: 'Dark and milk chocolate' }, price: 2.2, img: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=600&q=80' },
    { id: 17, cat: 'cookies', name: { bg: 'Линцер с малини', en: 'Raspberry linzer' }, desc: { bg: 'Бадем, малинова конфитюра', en: 'Almond, raspberry jam' }, price: 2.8, img: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=600&q=80' },
    { id: 18, cat: 'cookies', name: { bg: 'Щрудел бисквита', en: 'Strudel cookie' }, desc: { bg: 'Ябълка, канела, орех', en: 'Apple, cinnamon, walnut' }, price: 2.4, img: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=600&q=80' },
    { id: 19, cat: 'tarts', name: { bg: 'Лимонов тарт', en: 'Lemon tart' }, desc: { bg: 'Амалфи лимон, хрупкав блат', en: 'Amalfi lemon, crispy base' }, price: 6.8, img: 'https://images.unsplash.com/photo-1464195244916-405fa0a82545?auto=format&fit=crop&w=600&q=80' },
    { id: 20, cat: 'tarts', name: { bg: 'Шоколадов тарт', en: 'Chocolate tart' }, desc: { bg: 'Темпериран шоколад 70%', en: 'Tempered 70% chocolate' }, price: 7.2, img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80', tag: 'bestseller' },
    { id: 21, cat: 'tarts', name: { bg: 'Тарт Нормандия', en: 'Normandy tart' }, desc: { bg: 'Ябълка, масло, калвадос', en: 'Apple, butter, calvados' }, price: 6.4, img: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=600&q=80' },
    { id: 22, cat: 'tarts', name: { bg: 'Тарт лешник', en: 'Hazelnut tart' }, desc: { bg: 'Пралине, карамел', en: 'Praline, caramel' }, price: 6.6, img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80' },
  ],
};
