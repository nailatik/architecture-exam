# Билеты по проектированию информационных систем

Все 22 билета собраны в [одном Markdown-документе](src/tickets.md). Страницы книги берут текст из этого файла. Чтобы обновить ответ, отредактируйте его между комментариями `ANCHOR` и `ANCHOR_END` нужного билета.

Установите [mdBook 0.5.4](https://github.com/rust-lang/mdBook/releases/tag/v0.5.4) и запустите предпросмотр из корня проекта.

```sh
mdbook serve --open
```

Для GitHub Pages соберите книгу в `docs/`. В настройках Pages выберите публикацию из папки `/docs` ветки `main`.

```sh
mdbook build -d docs
touch docs/.nojekyll
```
