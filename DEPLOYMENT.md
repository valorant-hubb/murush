# Публикация BINBOND 1853 на бесплатном GitHub Pages

## Что публикуется
GitHub Pages размещает статическую часть сайта из корня репозитория: `index.html`, стили, скрипты и другие публичные ресурсы. Three.js загружается с jsDelivr CDN, поэтому для 3D нужен интернет.

## Настройка один раз
1. Откройте Settings → Pages в репозитории.
2. В разделе Build and deployment выберите **GitHub Actions**.
3. Убедитесь, что workflow **Deploy static site to GitHub Pages** включён.
4. После push в ветку `main` откройте Actions и дождитесь зелёного статуса Deploy static site to GitHub Pages.

Ожидаемый адрес: https://valorant-hubb.github.io/murush/

## Ограничения бесплатного статического хостинга
GitHub Pages не запускает Node.js, Express или SQLite. Поэтому API `/api/inquiries` не работает на Pages и заявки не сохраняются. Для работающей формы нужен отдельный backend/форм-сервис. Не добавляйте секреты, пароли или ключи API в этот репозиторий.

## Локальный запуск полного приложения
Требуется Node.js 20+:
```bash
npm install
npm start
``
Откройте http://localhost:3000.
