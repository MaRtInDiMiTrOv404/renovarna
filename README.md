# FISK Enterprise — фирмен сайт / construction company website

**▶ Live: https://fisk-enterprise.pages.dev**

Фирмен сайт за строителна фирма във Варна (строителство и ремонти), на живо на Cloudflare Pages.

## Какво включва
- Mobile-first responsive дизайн, мобилно меню, плаващ бутон за обаждане/запитване
- 9 услуги, галерия от 16 снимки на завършени обекти с филтри и съответстващи описания
- Плъзгачи „Преди / След“ за интериор и екстериор
- Контактна форма с валидация
- SEO: title/meta, canonical, Open Graph, GeneralContractor JSON-LD schema, sitemap.xml, robots.txt
- Снимките се сервират през Cloudflare Pages Function (`functions/api/img.js`)

## Технологии
HTML · CSS · Vanilla JavaScript · Cloudflare Pages + Pages Functions

## Пускане локално
Статичен сайт без build стъпка: `python3 -m http.server` в папката и отвори http://localhost:8000
