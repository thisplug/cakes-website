# Example of the cakes website — визитка бенто-тортов

Сайт-визитка на **React + Vite + TypeScript + Tailwind**. Анимации и эффекты — из [React Bits](https://reactbits.dev).

## Запуск

```bash
npm install
npm run dev
```

Откройте адрес из терминала (обычно http://localhost:5173).

## Сборка

```bash
npm run build
npm run preview
```

## Деплой на GitHub Pages

1. Создайте репозиторий на GitHub (например `cakes-website`).
2. В корне проекта:

```bash
git init
git add .
git commit -m "Initial commit: cakes website"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/ИМЯ_РЕПО.git
git push -u origin main
```

3. На GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. После успешного workflow сайт будет доступен по адресу:

`https://ВАШ_ЛОГИН.github.io/ИМЯ_РЕПО/`

Отправьте эту ссылку заказчику.

## Настройка контента

- Тексты, цены, контакты: `src/data/site.ts`
- Фото: `public/images/cake-1.svg` … `cake-4.svg` (локально, без интернета)
- Свои фото: положите `.jpg` в `public/images/` и укажите `/images/имя.jpg` в `site.ts`
- Компоненты React Bits: `src/components/`

## Компоненты React Bits

- **Aurora** — фон hero
- **GradientText**, **ShinyText**, **BlurText** — заголовки
- **ScrollReveal**, **AnimatedContent** — появление при скролле
- **GlareHover** — карточки каталога
- **ClickSpark** — искры при клике
