# NOMU — landing page

Сайт маркетингового агентства **NOMU** — «Nomingizni brendga aylantiramiz».

- Next.js 16 (App Router) + TypeScript + Tailwind CSS 4
- 3D: React Three Fiber + drei + postprocessing — неоновый 3D-логотип, движущийся при прокрутке
- Анимации: Motion (Framer Motion), плавный скролл — Lenis
- Языки: O‘zbekcha / Русский / English (`components/content.ts`)

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production-сборка
```

## Где что менять

- Тексты и контакты — `components/content.ts`
- Логотип (SVG и 3D) — `components/logoPaths.ts`
- 3D-сцена — `components/HeroScene.tsx`
- Форма заявки — `components/ContactForm.tsx` (отправка пока не подключена)
