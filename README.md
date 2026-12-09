[![Updated](https://img.shields.io/badge/updated-09%2F12%2F2026-064e3b.svg)](#)

## Navigation

- [English](#english)
- [Español](#español)
- [Українська](#українська)
- [Русский](#русский)
- [עברית](#עברית)

<a id="english"></a>
## English

An English-first multilingual website for The Patakyno Universe, available in English, Spanish, Russian, Ukrainian, and Hebrew. The site is built with semantic HTML, CSS, and vanilla JavaScript, with no framework or build step.

### Features

- Browse character dossiers and country or political-entity profiles.
- Explore the chronicle and categorized media archive.
- Filter media by category, sort it alphabetically or by topic, and browse country flags grouped by country.
- Switch the website between English, Spanish, Russian, Ukrainian, and Hebrew.
- Visit the Miraheze wiki, search it, and follow project and social links.
- Discover optional local easter eggs, including a terminal and a video sequence.

The site is static and has no backend, accounts, or admin panel. Update content in the repository and publish it through GitHub Pages.

### Publishing

GitHub Actions builds the media manifest and deploys the site to GitHub Pages when changes are pushed to `main`. In the repository's **Settings → Pages**, select **GitHub Actions** as the deployment source. The workflow also supports manual runs.

### Images and media

Images are organized by category under `media/`: `characters/`, `memes/`, `screenshots/`, `places/`, `flags/`, `branding/`, and `other/`. Project and brand artwork is stored in `media/projects/` and `media/branding/`.

Add a supported image (`.avif`, `.gif`, `.jpeg`, `.jpg`, `.png`, `.svg`, or `.webp`) to a `media/<category>/` folder. The workflow runs `scripts/build_media_manifest.py` to generate `data/media.json` from the files and `data/media-metadata.json`. Add metadata for an exact file path to provide custom English and Russian titles and alt text. The gallery loads images for the selected category and uses native lazy loading.

The easter egg's video and audio assets are in `media/sounds/` and are included in the Pages deployment.

<a id="español"></a>
## Español

Un sitio multilingüe sobre el universo Patakyno, con el inglés como idioma principal y versiones en inglés, español, ruso, ucraniano y hebreo. Está creado con HTML semántico, CSS y JavaScript puro, sin frameworks ni proceso de compilación.

### Funciones

- Explorar los perfiles de personajes, países y entidades políticas.
- Consultar la cronología y el archivo multimedia por categorías.
- Filtrar los medios por categoría, ordenarlos alfabéticamente o por tema y explorar las banderas agrupadas por país.
- Cambiar el idioma del sitio entre inglés, español, ruso, ucraniano y hebreo.
- Visitar la wiki de Miraheze, buscar en ella y acceder a enlaces de proyectos y redes sociales.
- Descubrir huevos de Pascua locales opcionales, como una terminal y una secuencia de vídeo.

El sitio es estático y no tiene backend, cuentas ni panel de administración. Actualiza el contenido en el repositorio y publícalo mediante GitHub Pages.

### Publicación

GitHub Actions genera el manifiesto multimedia y publica el sitio en GitHub Pages cuando se envían cambios a la rama `main`. En **Settings → Pages** del repositorio, selecciona **GitHub Actions** como origen de publicación. También se puede iniciar el workflow manualmente.

### Imágenes y medios

Las imágenes están organizadas por categorías en `media/`: `characters/`, `memes/`, `screenshots/`, `places/`, `flags/`, `branding/` y `other/`. El material gráfico de proyectos y marca se guarda en `media/projects/` y `media/branding/`.

Añade una imagen compatible (`.avif`, `.gif`, `.jpeg`, `.jpg`, `.png`, `.svg` o `.webp`) a una carpeta `media/<category>/`. El workflow ejecuta `scripts/build_media_manifest.py` para generar `data/media.json` a partir de los archivos y `data/media-metadata.json`. Añade metadatos para la ruta exacta del archivo para personalizar los títulos y textos alternativos en inglés y ruso. La galería carga de forma diferida las imágenes de la categoría seleccionada.

El vídeo y el audio del huevo de Pascua están en `media/sounds/` y se incluyen en la publicación de Pages.

<a id="українська"></a>
## Українська

Багатомовний сайт всесвіту Патакино, основна мова — англійська; також доступні іспанська, російська, українська та іврит. Сайт створено на семантичному HTML, CSS і чистому JavaScript без фреймворків та етапу збирання.

### Можливості

- Перегляд досьє персонажів і профілів країн та політичних утворень.
- Хроніка та медіаархів із категоріями.
- Фільтрування медіа за категоріями, сортування за алфавітом або за темами; прапори згруповано за країнами.
- Перемикання мови сайту між англійською, іспанською, російською, українською та івритом.
- Перехід до вікі Miraheze, пошук у ній, посилання на проєкти й соціальні мережі.
- Необов'язкові локальні пасхалки, зокрема термінал і відеосцена.

Сайт статичний: він не має серверної частини, облікових записів чи панелі адміністратора. Зміни вносяться у файли репозиторію та публікуються через GitHub Pages.

### Публікація

GitHub Actions збирає маніфест медіафайлів і публікує сайт у GitHub Pages після надсилання змін до гілки `main`. У налаштуваннях репозиторію **Settings → Pages** виберіть **GitHub Actions** як джерело публікації. Workflow також можна запустити вручну.

### Зображення та медіа

Зображення розміщені за категоріями в `media/`: `characters/`, `memes/`, `screenshots/`, `places/`, `flags/`, `branding/` і `other/`. Графіка проєктів і бренду зберігається в `media/projects/` та `media/branding/`.

Додайте зображення підтримуваного формату (`.avif`, `.gif`, `.jpeg`, `.jpg`, `.png`, `.svg` або `.webp`) до папки `media/<category>/`. Workflow запускає `scripts/build_media_manifest.py`, який створює `data/media.json` на основі файлів і `data/media-metadata.json`. Щоб задати власні англійські та російські назви й альтернативний текст, додайте метадані для точного шляху до файла. Галерея завантажує зображення вибраної категорії з відкладеним завантаженням браузера.

Відео й аудіо для пасхалки зберігаються в `media/sounds/` і включаються до публікації на Pages.

<a id="русский"></a>
## Русский

Многоязычный сайт вселенной Патакино с английским в качестве основного языка; также доступны испанский, русский, украинский и иврит. Сайт создан на семантическом HTML, CSS и чистом JavaScript без фреймворков и этапа сборки.

### Возможности

- Просмотр досье персонажей и профилей стран и политических образований.
- Хроника и медиаархив с категориями.
- Фильтрация медиа по категориям, сортировка по алфавиту или по темам; флаги сгруппированы по странам.
- Переключение языка сайта между английским, испанским, русским, украинским и ивритом.
- Переход в вики Miraheze, поиск по ней, ссылки на проекты и социальные сети.
- Необязательные локальные пасхалки, включая терминал и видеосцену.

Сайт статический: у него нет серверной части, учётных записей или панели администратора. Изменения вносятся в файлы репозитория и публикуются через GitHub Pages.

### Публикация

GitHub Actions собирает манифест медиафайлов и публикует сайт в GitHub Pages после отправки изменений в ветку `main`. В настройках репозитория **Settings → Pages** выберите **GitHub Actions** в качестве источника публикации. Workflow также можно запустить вручную.

### Изображения и медиа

Изображения распределены по категориям в `media/`: `characters/`, `memes/`, `screenshots/`, `places/`, `flags/`, `branding/` и `other/`. Графика проектов и бренда хранится в `media/projects/` и `media/branding/`.

Добавьте изображение поддерживаемого формата (`.avif`, `.gif`, `.jpeg`, `.jpg`, `.png`, `.svg` или `.webp`) в папку `media/<category>/`. Workflow запускает `scripts/build_media_manifest.py`, который создаёт `data/media.json` на основе файлов и `data/media-metadata.json`. Чтобы задать собственные английские и русские названия и альтернативный текст, добавьте метаданные для точного пути к файлу. Галерея загружает изображения выбранной категории с отложенной загрузкой браузера.

Видео и аудио пасхалки хранятся в `media/sounds/` и включаются в публикацию на Pages.

<a id="עברית"></a>
## עברית

אתר רב־לשוני על יקום Patakyno, כשהאנגלית היא השפה הראשית. האתר זמין באנגלית, בספרדית, ברוסית, באוקראינית ובעברית, ונבנה באמצעות HTML סמנטי, CSS ו־JavaScript טהור, ללא מסגרות עבודה או שלב בנייה.

### תכונות

- עיון בפרופילי דמויות, מדינות וישויות פוליטיות.
- צפייה בכרונולוגיה ובארכיון המדיה המחולק לקטגוריות.
- סינון מדיה לפי קטגוריה, מיון לפי סדר אלפביתי או נושא, ועיון בדגלים המקובצים לפי מדינה.
- החלפת שפת האתר בין אנגלית, ספרדית, רוסית, אוקראינית ועברית.
- ביקור בוויקי Miraheze, חיפוש בו וגישה לקישורי פרויקטים ורשתות חברתיות.
- גילוי ביצי פסחא מקומיות ואופציונליות, ובהן מסוף ורצף וידאו.

האתר סטטי ואין בו שרת backend, חשבונות משתמשים או לוח ניהול. עדכנו את התוכן בקובצי המאגר ופרסמו אותו באמצעות GitHub Pages.

### פרסום

GitHub Actions בונה את מניפסט המדיה ומפרסם את האתר ב־GitHub Pages לאחר שליחת שינויים לענף `main`. בהגדרות המאגר, תחת **Settings → Pages**, יש לבחור ב־**GitHub Actions** כמקור הפרסום. אפשר גם להפעיל את ה־workflow באופן ידני.

### תמונות ומדיה

התמונות מאורגנות לפי קטגוריות תחת `media/`: `characters/`, `memes/`, `screenshots/`, `places/`, `flags/`, `branding/` ו־`other/`. חומרי גרפיקה של פרויקטים ומותג נשמרים ב־`media/projects/` וב־`media/branding/`.

הוסיפו תמונה בפורמט נתמך (`.avif`, `.gif`, `.jpeg`, `.jpg`, `.png`, `.svg` או `.webp`) לתיקייה `media/<category>/`. ה־workflow מפעיל את `scripts/build_media_manifest.py` כדי ליצור את `data/media.json` מהקבצים ומ־`data/media-metadata.json`. כדי להגדיר כותרות וטקסט חלופי מותאמים באנגלית וברוסית, הוסיפו מטא־נתונים עבור הנתיב המדויק של הקובץ. הגלריה טוענת את תמונות הקטגוריה שנבחרה בטעינה מושהית.

קובצי הווידאו והשמע של ביצת הפסחא נמצאים ב־`media/sounds/` ונכללים בפרסום ב־Pages.
