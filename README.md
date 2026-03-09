# Safe Web3 Landing

Безопасный starter-kit лендинга в стиле crypto-claim для деплоя на Cloudflare Pages.

## Что внутри

- React + Vite
- адаптивный hero-блок
- декоративные карточки / статистика / FAQ
- кнопки `Connect Wallet` и `Check Eligibility`
- только UI-заглушки, без логики перевода активов

## Запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm install
npm run build
```

Папка сборки: `dist`

## Cloudflare Pages

- Framework preset: `Vite`
- Build command: `npm run build`
- Build output directory: `dist`

## Важно

Этот шаблон не содержит механик массового вывода активов и не делает скрытых onchain-действий.
