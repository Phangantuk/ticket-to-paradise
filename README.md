# Ticket to Paradise

Эстетичный premium-лендинг на Next.js (App Router) для private experience формата 4 дня / 3 ночи.

## Стек

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (мягкие анимации)
- API route для формы (`/api/inquiry`)

## 1) Запуск локально

```bash
npm install
npm run dev
```

Откройте `http://localhost:3000`.

Проверка production:

```bash
npm run lint
npm run build
npm run start
```

## 2) Настройка env variables

Скопируйте `.env.example` в `.env.local` и заполните нужные значения:

```bash
cp .env.example .env.local
```

Переменные:

- `NEXT_PUBLIC_SITE_URL` — публичный URL сайта (для metadata/OG)
- `CONTACT_EMAIL_TO` — email для `mailto` fallback
- `NEXT_PUBLIC_INSTAGRAM_URL` — ссылка Instagram в footer
- `NEXT_PUBLIC_MESSENGER_URL` — ссылка WhatsApp/Telegram в footer
- `FORMSPREE_ENDPOINT` — endpoint Formspree (если используете Formspree)
- `TELEGRAM_BOT_TOKEN` — токен бота (если используете Telegram)
- `TELEGRAM_CHAT_ID` — chat id для отправки заявок в Telegram

Логика отправки формы:

1. Если задан `FORMSPREE_ENDPOINT` — отправка идет туда.
2. Иначе, если заданы `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` — отправка идет в Telegram Bot API.
3. Иначе показывается безопасный `mailto` fallback.

Секреты не хардкодятся и берутся только из env.

## 3) Деплой на Vercel

### Вариант A (через UI Vercel, самый быстрый)

1. Загрузите проект в GitHub.
2. В Vercel нажмите `Add New Project`.
3. Выберите репозиторий `ticket-to-paradise`.
4. Добавьте env variables из списка выше.
5. Нажмите `Deploy`.

### Вариант B (через Vercel CLI)

```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```

Затем в настройках проекта на Vercel добавьте env variables и сделайте redeploy.

## 4) GitHub: быстрый путь за 5 минут

```bash
git init
git add .
git commit -m "Initial commit: Ticket to Paradise landing"
git branch -M main
git remote add origin https://github.com/<your-username>/ticket-to-paradise.git
git push -u origin main
```

## 5) Где настраивается форма

- UI формы: `components/inquiry-form.tsx`
- API отправки: `app/api/inquiry/route.ts`

Если захотите поменять канал отправки (например, только Telegram или свой backend), меняйте только API route, UI останется прежним.
