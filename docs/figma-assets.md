# Ассеты из макета Figma

Файл: `HTML 2 / Пинк (21) (Copy)` — key `YFct8KrNskEHeZN0ZFjnmS`.
Страницы макета: **Index**, **Form**, **Catalog**, **Styleguide**.
Брейкпоинты: Mobile (320), Tablet (660), Desktop (1200).

```
public/
├── icons/   44 SVG   (логотипы, соцсети, стрелки, иконки интерфейса, состояния полей,
│                     таймер и кольцо диаграммы, декор фона и футера)
└── image/   40 файлов (фото, карта, экраны приложения, мокапы телефонов)
```

## Как получено

| Что | Канал | Резервный канал |
| --- | --- | --- |
| Векторные иконки | REST `GET /v1/images/:key?ids=…&format=svg` | `GET /v1/files/:key/nodes?ids=…&geometry=paths` → локальная сборка `<path>`/`<circle>` (`scripts/svg-from-nodes.mjs`) |
| Растровые image-fill | оригинал по `imageRef` (SHA1) через `POST /file/:key/image/batch`, байты не перекодируются | локальный кроп/ресайз из оригинала под слот (`scripts/fit-images.ps1`) |

Скрипты:

```powershell
$env:FIGMA_TOKEN="figd_..."   # scope: File content — Read only

node scripts/figma-assets.mjs inspect                       # дерево документа и imageRef
node scripts/figma-assets.mjs export --ids-file=... --format=svg --dir=public/icons
node scripts/figma-assets.mjs render --plan=scripts/figma-image-plan.json --dir=public/image
node scripts/svg-from-nodes.mjs --ids-file=... --dir=public/icons   # обход квоты /v1/images
powershell -ExecutionPolicy Bypass -File scripts/fit-images.ps1      # обход квоты полностью
```

Почему два канала: у Figma есть отдельная квота на рендер (`/v1/images`). Когда она исчерпана
(`429 Too Many Requests` с большим `Retry-After`), вектор собирается из геометрии путей узла —
это те же самые координаты, что использует рендерер; растры нарезаются локально из уже
скачанных оригиналов, повторяя `FILL` (центральный кроп) и `STRETCH` (растяжение) из макета.

Исходные файлы и полное дерево документа лежат в `.figma-export-temp/` (в git не попадает).

## Соглашение об именах

Имя файла — имя слоя макета в kebab-case, без служебных префиксов:

| Слой в макете | Файл |
| --- | --- |
| `logotype blue desktop` | `logo-blue-desktop.svg` |
| `menu burger` | `menu-burger.svg` |
| `hit ribbon` | `hit-ribbon.svg` |
| `photo 1` / `photo 2` … | `photo-1-desktop.jpg`, `photo-1-tablet.jpg`, … |
| `map` | `map-desktop.png`, `map-tablet.png`, `map-mobile.png` |

Варианты, которые в макете отличаются только цветом, получают цветовой суффикс:
`logo-wordmark` / `-white` / `-pink`, `menu-burger` / `-pink`, `menu-close` / `-pink`,
`checkbox` / `-dark` / `-pink`, `radio` / `-dark` / `-grey`,
`upload-contrast` / `-dark`, `upload-fill` / `-dark`.

Растровые файлы, у которых слоты на разных брейкпоинтах имеют **разные пропорции**,
получают суффикс брейкпоинта (`-desktop`, `-tablet`, `-mobile`) — это отдельные кропы,
а не масштабы одного файла. Если пропорции слота и исходника совпадают на всех брейкпоинтах,
файл остаётся один (`screen-1.png`, `back-mobile.jpg`, `iphone-frame.png`).
Общие для страниц файлы не дублируются: `back-mobile.jpg` используется на Index/Form/Catalog,
`back-desktop-form.jpg` / `back-tablet-form.jpg` — на Form и Catalog.

## Покрытие по страницам

| Страница | Файлов | Что |
| --- | --- | --- |
| Index | 14 | `back-desktop/tablet/mobile`, `map-*`, `phone-*`, `iphone-frame`, `screen-intro`, `screen-1/2/3` |
| Form | +2 | `back-desktop-form`, `back-tablet-form` (+ общий `back-mobile`) |
| Catalog | +23 | `panorama-*`, `photo-1…6` × 3 брейкпоинта, `photo-7` + `-mobile`, (+ общие фоны Form) |
| Styleguide | +1 | `back-styleguide` |
| **Всего** | **40** | |

Проверка: каждый `imageRef` из документа имеет файл, лишних файлов нет.

## Изображения (`public/image`)

Размер файла — не произвольный: это либо оригинал, либо центральный кроп оригинала до
пропорций слота, увеличенный до **2× от слота** (retina), но без апскейла выше 2×.
Если исходник меньше 2× слота, файл отдаётся в натуральную величину — такие места отмечены.

| Файл | Размер | Слоты (страница / брейкпоинт) | Плотность | Вес |
| --- | --- | --- | --- | --- |
| `back-desktop.jpg` | 2560×853 | Index desktop 2560×853 | 1.0× | 803 KB |
| `back-desktop-form.jpg` | 2560×853 | Form desktop, Catalog desktop 2560×853 | 1.0× | 806 KB |
| `back-tablet.jpg` | 2400×1458 | Index tablet 1200×729 | 2.0× | 1224 KB |
| `back-tablet-form.jpg` | 1320×1458 | Form/Catalog tablet 660×729 (stretch) | 2.0× | 363 KB |
| `back-mobile.jpg` | 640×924 | Index/Form/Catalog mobile 320×462 | 2.0× | 189 KB |
| `back-styleguide.png` | 1280×854 | Styleguide 1280×854 | 1.0× | 1359 KB |
| `map-desktop.png` | 2400×1004 | Index desktop 1200×502 (stretch) | 2.0× | 2428 KB |
| `map-tablet.png` | 1320×748 | Index tablet 660×374 (stretch) | 2.0× | 1239 KB |
| `map-mobile.png` | 640×400 | Index mobile 320×200 (stretch) | 2.0× | 410 KB |
| `phone-desktop.png` | 1050×645 | Index desktop 1050×645 | 1.0× | 280 KB |
| `phone-tablet.png` | 779×643 | Index tablet 660×545 (stretch) | 1.18× | 301 KB |
| `phone-mobile.png` | 640×572 | Index mobile 320×286 (stretch) | 2.0× | 224 KB |
| `iphone-frame.png` | 762×1552 | Index desktop 186×382, tablet 268×547, mobile 157×320 | 2.84–4.85× | 127 KB |
| `screen-intro.jpg` | 640×1136 | Index desktop 230×408, tablet 195×346, mobile 111×197 | 2.78–5.77× | 482 KB |
| `screen-1.png` | 640×1136 | Index desktop 165×294, tablet 237×421, mobile 136×245 | 2.7–4.71× | 829 KB |
| `screen-2.png` | 640×1136 | то же | 2.7–4.71× | 1000 KB |
| `screen-3.png` | 640×1136 | то же | 2.7–4.71× | 963 KB |
| `panorama-desktop.jpg` | 1200×506 | Catalog desktop 1200×506 | 1.0× | 577 KB |
| `panorama-tablet.jpg` | 660×509 | Catalog tablet 660×509 (stretch) | 1.0× | 147 KB |
| `panorama-mobile.jpg` | 640×274 | Catalog mobile 320×137 | 2.0× | 84 KB |
| `photo-1-desktop.jpg` | 600×800 | Catalog desktop 300×400 | 2.0× | 225 KB |
| `photo-1-tablet.jpg` | 600×600 | Catalog tablet 300×300 | 2.0× | 73 KB |
| `photo-1-mobile.jpg` | 300×193 | Catalog mobile 280×180 | 1.07× ⚠ | 20 KB |
| `photo-2-desktop.jpg` | 600×800 | Catalog desktop 300×400 | 2.0× | 323 KB |
| `photo-2-tablet.jpg` | 600×600 | Catalog tablet 300×300 | 2.0× | 118 KB |
| `photo-2-mobile.jpg` | 300×193 | Catalog mobile 280×180 | 1.07× ⚠ | 35 KB |
| `photo-3-desktop.jpg` | 600×800 | Catalog desktop 300×400 | 2.0× | 265 KB |
| `photo-3-tablet.jpg` | 600×600 | Catalog tablet 300×300 | 2.0× | 97 KB |
| `photo-3-mobile.jpg` | 560×360 | Catalog mobile 280×180 | 2.0× | 57 KB |
| `photo-4-desktop.jpg` | 600×800 | Catalog desktop 300×400 | 2.0× | 380 KB |
| `photo-4-tablet.jpg` | 600×600 | Catalog tablet 300×300 | 2.0× | 129 KB |
| `photo-4-mobile.jpg` | 560×360 | Catalog mobile 280×180 | 2.0× | 80 KB |
| `photo-5-desktop.jpg` | 600×800 | Catalog desktop 300×400 | 2.0× | 331 KB |
| `photo-5-tablet.jpg` | 600×600 | Catalog tablet 300×300 | 2.0× | 130 KB |
| `photo-5-mobile.jpg` | 560×360 | Catalog mobile 280×180 | 2.0× | 80 KB |
| `photo-6-desktop.jpg` | 600×800 | Catalog desktop 300×400 | 2.0× | 185 KB |
| `photo-6-tablet.jpg` | 600×600 | Catalog tablet 300×300 | 2.0× | 53 KB |
| `photo-6-mobile.jpg` | 560×360 | Catalog mobile 280×180 | 2.0× | 34 KB |
| `photo-7.jpg` | 600×800 | Catalog desktop 300×400, tablet 300×400 | 2.0× | 251 KB |
| `photo-7-mobile.jpg` | 560×748 | Catalog mobile 280×374 | 2.0× | 95 KB |

⚠ `photo-1-mobile.jpg` и `photo-2-mobile.jpg` — исходник в макете 300×400, портретный кадр
обрезается до горизонтального слота 280×180, поэтому реальная плотность ≈1×. Для retina
эти два кадра нужно заменить исходниками крупнее.

Сознательно **не** выгружены (это не картинки, а CSS): градиентные эллипсы `shadow` —
`radial-gradient`; круги соцсетей (48×48) — `border` + иконка; точки слайдера
(`current slider`, `slider`) — `border-radius`; эллипсы Styleguide.

## Иконки (`public/icons`)

Базовые иконки интерфейса, логотипы и состояния:

| Файл | Размер | Слой | Цвет |
| --- | --- | --- | --- |
| `logo-blue-desktop.svg` | 147×40 | `logotype blue desktop` (футер) | `#283645` + `#D22856` |
| `logo-white-desktop.svg` | 147×40 | `logotype-white-desktop` (шапка) | белый + `#D22856` |
| `logo-blue-tablet.svg` | 145×40 | `logotype-blue-tablet` | `#283645` + `#D22856` |
| `logo-white-tablet.svg` | 145×40 | `logotype-white-tablet` | белый |
| `logo-wordmark.svg` | 74×23 | `pink` в синем логотипе | `#283645` |
| `logo-wordmark-white.svg` | 74×23 | `pink` в шапке мобильных | белый |
| `logo-wordmark-pink.svg` | 74×23 | `pink` в Styleguide | `#D22856` |
| `youtube.svg` | 15×13 | соцсети в футере | `#D22856` |
| `twitter.svg` | 18×14 | соцсети в футере | `#D22856` |
| `facebook.svg` | 9×18 | соцсети в футере | `#D22856` |
| `html-academy.svg` | 27×34 | `html academy` | `#D22856` |
| `store-apple.svg` | 47×56 | логотип App Store | брендовый |
| `store-android.svg` | 43×47 | логотип Google Play | брендовый |
| `store-microsoft.svg` | 44×41 | логотип Microsoft Store | брендовый |
| `arrow-left.svg` | 22×41 | стрелка отзывов | `#283645` |
| `arrow-right.svg` | 22×41 | стрелка отзывов | `#283645` |
| `menu-burger.svg` | 50×24 | `menu burger` (Tablet) | белый |
| `menu-burger-pink.svg` | 50×24 | `open menu btn` (Styleguide) | `#D22856` |
| `menu-close.svg` | 23×23 | `close menu btn` (Tablet/Mobile) | белый |
| `menu-close-pink.svg` | 23×23 | `close menu btn` (Styleguide) | `#D22856` |
| `map-marker.svg` | 36×36 | `map marker` | белый + `#D22856` |
| `icon-heart.svg` | 13×12 | `heart` (лайк) | `#D22856` |
| `icon-mail.svg` | 18×13 | `mail icon` | `#D22856` |
| `icon-phone.svg` | 20×19 | `phone icon` | `#D22856` |
| `checkbox.svg` | 39×39 | `checkbox` (Form) | белый + `#E5E5E5` |
| `checkbox-dark.svg` | 39×39 | `checkbox` (Styleguide) | белый + `#283645` |
| `checkbox-pink.svg` | 39×39 | `checkbox` (Styleguide) | белый + `#D22856` |
| `checkbox-tick.svg` | 22×16 | `tick` | `#D22856` |
| `radio.svg` | 41×41 | `radio` (Styleguide, активный) | белый + `#D22856` |
| `radio-dark.svg` | 41×41 | `radio` (Styleguide) | белый + `#283645` |
| `radio-grey.svg` | 41×41 | `radio` (Styleguide, обычный) | белый + `#E5E5E5` |
| `price-no.svg` | 27×27 | `no` (тарифы) | `#F25B26` |
| `price-yes.svg` | 31×21 | `yes` (тарифы) | `#3DC644` |
| `hit-ribbon.svg` | 61×61 | `hit ribbon` (бейдж «Хит») | `#D22856` |
| `upload-crop.svg` | 44×44 | `crop` (редактор фото) | `#D22856` |
| `upload-fill.svg` | 48×43 | `fill` (редактор фото) | `#D22856` |
| `upload-contrast.svg` | 32×32 | `contrast` (редактор фото) | `#D22856` |
| `upload-fill-dark.svg` | 48×43 | `fill` (Mobile, на светлом фоне) | `#283645` |
| `upload-contrast-dark.svg` | 32×32 | `contrast` (Mobile, на светлом фоне) | `#283645` |

Блок «round diagram» на главной (только Desktop и Tablet — на мобилке блока нет):

| Файл | Размер | Слой | Цвет |
| --- | --- | --- | --- |
| `timer.svg` | 298×345 | `round diagram / timer` | `#DEDEDE` |
| `timer-ring.svg` | 252×252 | `round diagram / diagram-fill` | `#D22856`, толщина 18 |

Декор:

| Файл | Размер | Слой | Цвет |
| --- | --- | --- | --- |
| `quotes.svg` | 79×63 | `reviews / quotes` | `#EFEFEF` |
| `decor-triangle-footer.svg` | 1439×123 | `contacts / triangle white footer` | `#FFFFFF` |
| `decor-grey-background.svg` | 1200×715 | `information / grey background` | `#F2F2F2` |

Одна и та же иконка встречается в макете десятки раз (инстансы): например `heart` — 21 раз,
`youtube` — 12, `pink` — 22. Цвет внутри SVG зашит, поэтому варианты, которые в макете отличаются
только цветом, выгружены отдельными файлами.

Дубликаты не создавались: `hit ribbon` в Styleguide — 74×74 та же форма, что 61×61 в шапке,
поэтому оставлен один `hit-ribbon.svg`; `glasses` (59×40) — часть логотипа `logotype-blue-tablet`,
отдельным файлом не нужен.

## Подключение

Vite раздаёт `public/` из корня, поэтому пути абсолютные:

```tsx
<Icon iconName="/icons/arrow-right.svg" />
<img src="/image/back-mobile.jpg" alt="" />
```

Компонент `Icon` (`src/components/Icon`) ожидает путь в `iconName`/`iconPath`
и рендерит `<img class="svg-icon">`.

Источники пока не ссылаются на эти файлы: модули Main/Form/Catalog/Fallback — заглушки.
