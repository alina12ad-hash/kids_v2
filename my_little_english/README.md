# MY LITTLE ENGLISH

Статическое приложение (PWA): сервер не нужен, нужен только HTTPS-хостинг.

## Публикация на GitHub Pages
1. Создайте репозиторий на github.com (например `my-little-english`), публичный.
2. Загрузите в него **содержимое** этой папки (index.html, sw.js, manifest.webmanifest, assets, icons, .nojekyll) — файл index.html должен лежать в корне репозитория.
3. Settings → Pages → Source: «Deploy from a branch», ветка `main`, папка `/ (root)` → Save.
4. Через 1–2 минуты приложение откроется по адресу `https://<ваш-логин>.github.io/my-little-english/`.
5. На телефоне откройте адрес в Chrome/Safari и выберите «Установить приложение» / «На экран Домой».

Локальный запуск: распакуйте архив целиком и откройте index.html (озвучка и офлайн-режим лучше работают через HTTPS).
