export const site = {
  brand: 'Example of the cakes website',
  tagline: 'Продукция на заказ',
  telegram: 'https://t.me/thisplug',
  telegramHandle: 'Telegram',
  telegramChannelLabel: 'Наш канал в Telegram',
  city: 'Город',
} as const

export const nav = [
  { id: 'about', label: 'О нас' },
  { id: 'gallery', label: 'Галерея' },
  { id: 'catalog', label: 'Каталог' },
  { id: 'prices', label: 'Цены' },
  { id: 'order', label: 'Заказ' },
] as const

export const cakes = [
  {
    id: 'classic',
    name: 'Нежная классика',
    description: 'Ванильный бисквит, крем-чиз и ягодный топпинг',
    price: 'от 890 ₽',
    image: 'https://newtort.ru/wp-content/uploads/2022/11/20210702_083753.jpg',
  },
  {
    id: 'choco',
    name: 'Шоколадный сон',
    description: 'Шоколадная продукция с карамелью и какао-стружкой',
    price: 'от 950 ₽',
    image:
      'https://avatars.mds.yandex.net/i?id=cde2b9f76f6d871a6c258e7d6452efc8_l-4026981-images-thumbs&n=13',
  },
  {
    id: 'berry',
    name: 'Ягодное настроение',
    description: 'Свежие ягоды, лёгкий крем и яркая глазурь',
    price: 'от 920 ₽',
    image: 'https://i.pinimg.com/736x/b3/62/f5/b362f57faec441a92e5da67eb4987c8b.jpg',
  },
  {
    id: 'custom',
    name: 'Ваш дизайн',
    description: 'Надпись, цвет, декор — соберём торт под ваш праздник',
    price: 'от 1050 ₽',
    image: 'https://content2.flowwow-images.com/data/flowers/524x524/04/1728034865_41237504.jpg',
  },
] as const

export type Cake = (typeof cakes)[number]

export const gallery = [
  { id: 'g1', alt: 'Нежная классика', image: cakes[0].image },
  { id: 'g2', alt: 'Шоколадный сон', image: cakes[1].image },
  { id: 'g3', alt: 'Ягодное настроение', image: cakes[2].image },
  { id: 'g4', alt: 'Ваш дизайн', image: cakes[3].image },
  { id: 'g5', alt: 'Нежная классика', image: cakes[0].image },
  { id: 'g6', alt: 'Ягодное настроение', image: cakes[2].image },
] as const

export const prices = [
  { product: 'Торт 10×10 см', price: '890–1050 ₽' },
  { product: 'Надпись / принт', price: '+150 ₽' },
  { product: 'Срочный заказ (24 ч)', price: '+300 ₽' },
  { product: 'Доставка по городу', price: 'от 350 ₽' },
] as const

export const features = [
  {
    title: 'Ручная работа',
    text: 'Каждую продукцию собираем вручную — аккуратно, с вниманием к деталям.',
    image: cakes[1].image,
  },
  {
    title: 'Свежие ингредиенты',
    text: 'Натуральные сливки, ягоды и шоколад без лишней химии.',
    image: cakes[2].image,
  },
  {
    title: 'Под ваш праздник',
    text: 'День рождения, свидание, 8 Марта — подберём вкус и оформление.',
    image: cakes[3].image,
  },
] as const
