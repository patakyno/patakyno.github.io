[![Updated](https://img.shields.io/badge/updated-06%2F12%2F2026-064e3b.svg)](#)

## Navigation

- [English](#english)
- [Українська](#українська)
- [Русский](#русский)

<a id="english"></a>
## English

An English-first bilingual website for The Patakyno Universe. The site is built with semantic HTML, CSS, and vanilla JavaScript, with no framework or build step.

### Features

- Browse character dossiers and country or political-entity profiles.
- Explore the chronicle and categorized media archive.
- Filter media by category, sort it alphabetically or by event date, and browse country flags grouped by country.
- Switch the website between English and Russian.
- Visit the Miraheze wiki, search it, and follow project and social links.
- Discover optional local easter eggs, including a terminal and a video sequence.

The site is static and has no backend, accounts, or admin panel. Update content in the repository and publish it through GitHub Pages.

### Publishing

GitHub Actions builds the media manifest and deploys the site to GitHub Pages when changes are pushed to `main`. In the repository's **Settings → Pages**, select **GitHub Actions** as the deployment source. The workflow also supports manual runs.

### Images and media

Images are organized by category under `images/media/`: `characters/`, `memes/`, `screenshots/`, `places/`, `flags/`, and `other/`. Project and brand artwork is stored in `images/projects/` and `images/branding/`.

Add a supported image (`.avif`, `.gif`, `.jpeg`, `.jpg`, `.png`, `.svg`, or `.webp`) to an `images/media/<category>/` folder. The workflow runs `scripts/build_media_manifest.py` to generate `data/media.json` from the files and `data/media-metadata.json`. Add metadata for an exact file path to provide custom English and Russian titles and alt text. The gallery loads images for the selected category and uses native lazy loading.

The easter egg's video and audio assets are in `media/sources/` and are included in the Pages deployment.

<a id="українська"></a>
## Українська

Двомовний сайт всесвіту Патакино, основна мова сайту — англійська. Сайт створено на семантичному HTML, CSS і чистому JavaScript без фреймворків та етапу збирання.

### Можливості

- Перегляд досьє персонажів і профілів країн та політичних утворень.
- Хроніка та медіаархів із категоріями.
- Фільтрування медіа за категоріями, сортування за алфавітом або датою події; прапори згруповано за країнами.
- Перемикання мови сайту між англійською та російською.
- Перехід до вікі Miraheze, пошук у ній, посилання на проєкти й соціальні мережі.
- Необов'язкові локальні пасхалки, зокрема термінал і відеосцена.

Сайт статичний: він не має серверної частини, облікових записів чи панелі адміністратора. Зміни вносяться у файли репозиторію та публікуються через GitHub Pages.

### Публікація

GitHub Actions збирає маніфест медіафайлів і публікує сайт у GitHub Pages після надсилання змін до гілки `main`. У налаштуваннях репозиторію **Settings → Pages** виберіть **GitHub Actions** як джерело публікації. Workflow також можна запустити вручну.

### Зображення та медіа

Зображення розміщені за категоріями в `images/media/`: `characters/`, `memes/`, `screenshots/`, `places/`, `flags/` і `other/`. Графіка проєктів і бренду зберігається в `images/projects/` та `images/branding/`.

Додайте зображення підтримуваного формату (`.avif`, `.gif`, `.jpeg`, `.jpg`, `.png`, `.svg` або `.webp`) до папки `images/media/<category>/`. Workflow запускає `scripts/build_media_manifest.py`, який створює `data/media.json` на основі файлів і `data/media-metadata.json`. Щоб задати власні англійські та російські назви й альтернативний текст, додайте метадані для точного шляху до файла. Галерея завантажує зображення вибраної категорії з відкладеним завантаженням браузера.

Відео й аудіо для пасхалки зберігаються в `media/sources/` і включаються до публікації на Pages.

<a id="русский"></a>
## Русский

Двуязычный сайт вселенной Патакино, основной язык сайта — английский. Сайт создан на семантическом HTML, CSS и чистом JavaScript без фреймворков и этапа сборки.

### Возможности

- Просмотр досье персонажей и профилей стран и политических образований.
- Хроника и медиаархив с категориями.
- Фильтрация медиа по категориям, сортировка по алфавиту или дате события; флаги сгруппированы по странам.
- Переключение языка сайта между английским и русским.
- Переход в вики Miraheze, поиск по ней, ссылки на проекты и социальные сети.
- Необязательные локальные пасхалки, включая терминал и видеосцену.

Сайт статический: у него нет серверной части, учётных записей или панели администратора. Изменения вносятся в файлы репозитория и публикуются через GitHub Pages.

### Публикация

GitHub Actions собирает манифест медиафайлов и публикует сайт в GitHub Pages после отправки изменений в ветку `main`. В настройках репозитория **Settings → Pages** выберите **GitHub Actions** в качестве источника публикации. Workflow также можно запустить вручную.

### Изображения и медиа

Изображения распределены по категориям в `images/media/`: `characters/`, `memes/`, `screenshots/`, `places/`, `flags/` и `other/`. Графика проектов и бренда хранится в `images/projects/` и `images/branding/`.

Добавьте изображение поддерживаемого формата (`.avif`, `.gif`, `.jpeg`, `.jpg`, `.png`, `.svg` или `.webp`) в папку `images/media/<category>/`. Workflow запускает `scripts/build_media_manifest.py`, который создаёт `data/media.json` на основе файлов и `data/media-metadata.json`. Чтобы задать собственные английские и русские названия и альтернативный текст, добавьте метаданные для точного пути к файлу. Галерея загружает изображения выбранной категории с отложенной загрузкой браузера.

Видео и аудио пасхалки хранятся в `media/sources/` и включаются в публикацию на Pages.
