# Smart.on — Лендінг сервісного центру

Повноцінний лендінг для сервісного центру Smart.on — магазин електроніки та ремонт телефонів, ноутбуків, планшетів.

## 🚀 Технології

- **Next.js 14** (App Router)
- **React 18** + **TypeScript**
- **Tailwind CSS** з кастомними змінними кольорів
- **Framer Motion** для анімацій
- **shadcn/ui** компоненти
- **lucide-react** іконки

## 🎨 Дизайн

- **Палітра**: Фіолетовий (#6A0DAD), Синій (#2266FF), Білий (#FFFFFF), Темний фон (#0B0B13)
- **Стиль**: Чистий "tech-premium" з неоновими градієнтами
- **Адаптивність**: Повністю адаптивний дизайн для всіх пристроїв

## 📦 Встановлення

```bash
npm install
```

## 🛠️ Розробка

```bash
npm run dev
```

Сайт буде доступний на [http://localhost:3000](http://localhost:3000)

## 🏗️ Білд для продакшену

```bash
npm run build
npm start
```

## 📁 Структура проєкту

```
├── app/
│   ├── layout.tsx       # Основной layout з SEO метатегами
│   ├── page.tsx         # Головна сторінка
│   ├── globals.css      # Глобальні стилі
│   └── sitemap.ts       # Генерація sitemap.xml
├── components/
│   ├── ui/              # shadcn/ui компоненти
│   ├── Header.tsx       # Навігація
│   ├── Hero.tsx         # Hero секція
│   ├── Services.tsx     # Послуги
│   ├── Advantages.tsx   # Переваги
│   ├── Prices.tsx       # Ціни
│   ├── About.tsx        # Про нас
│   ├── ContactForm.tsx  # Форма заявки
│   ├── Location.tsx     # Карта та контакти
│   ├── FAQ.tsx          # Питання-відповіді
│   └── Footer.tsx       # Футер
├── lib/
│   └── utils.ts         # Утиліти
└── public/
    ├── favicon.ico      # Фавікон
    ├── robots.txt       # SEO robots.txt
    └── images/          # Зображення
```

## ✨ Особливості

- ✅ SEO оптимізація (meta теги, OpenGraph, JSON-LD)
- ✅ Плавна anchor-навігація
- ✅ Framer Motion анімації при скролі
- ✅ Валідація форми з маскою телефону
- ✅ Google Maps інтеграція
- ✅ Адаптивний дизайн
- ✅ Готово до деплою на Vercel

## 🌐 Деплой

Проєкт готовий до деплою на Vercel:

1. Пушніть код в GitHub
2. Імпортуйте проєкт в Vercel
3. Vercel автоматично визначить Next.js і зробить деплой

## 📝 Налаштування

Перед деплоєм не забудьте оновити:
- Контактні дані в `components/Location.tsx`
- Координати для карти в `components/Location.tsx`
- Бізнес-інформацію в `app/layout.tsx` (JSON-LD schema)
- URL в `public/robots.txt` та `app/sitemap.ts`

## 📄 Ліцензія

© 2024 Smart.on
