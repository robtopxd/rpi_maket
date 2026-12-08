# NORTH / FORM (вариант №1)

Макет на React + Vite.

## Запуск

```
npm install
npm run dev
```

Сайт: http://localhost:5173

## Структура

```
src/
  App.jsx
  App.css
  metrics.js
  components/
    Header.jsx
    HomePage.jsx
    StubPage.jsx
```

Меню переключает разделы. На главной — макет, в остальных — заглушки.

## Метрики

### Размер бандла

| Метрика | Значение | Как измерено |
| --- | --- | --- |
| JS, raw | 222053 байт | `ls -l dist/assets/*.js` |
| JS, gzip | 68794 байт | `gzip -c dist/assets/*.js \| wc -c` |
| CSS, raw | 2039 байт | `ls -l dist/assets/*.css` |
| CSS, gzip | 776 байт | `gzip -c dist/assets/*.css \| wc -c` |

### Lighthouse

Production-сборка подавалась через `npm run preview -- --port 4173`. Отчёт сохранён в `metrics/lighthouse-mobile.json`.

| Метрика | Значение | Как измерено |
| --- | --- | --- |
| Performance | 100 | Lighthouse, mobile |
| Accessibility | 100 | Lighthouse, mobile |
| Best practices | 100 | Lighthouse, mobile |
| SEO | 100 | Lighthouse, mobile |
| FCP | 0.8 с | Lighthouse audit `first-contentful-paint` |
| LCP | 0.8 с | Lighthouse audit `largest-contentful-paint` |
| TBT | 0 мс | Lighthouse audit `total-blocking-time` |
| CLS | 0 | Lighthouse audit `cumulative-layout-shift` |

### Вывод

Lighthouse показывает 100 баллов за Performance, Accessibility, Best practices и SEO. LCP 0.8 с и CLS 0 укладываются в обычные пороги. CSS после сжатия занимает около 0.8 КБ.
