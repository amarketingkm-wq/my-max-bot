# Hudson Part 1 — плашки + субтитры

Remotion-оверлей для ролика «Чудо на Гудзоне» ч.1:

- редкие инфо-плашки **над самолётом** (не на фюзеляже)
- субтитры снизу в **Instagram safe-zone** (отступ от кнопок справа и нижнего UI)

## Запуск

1. Положи исходник в `public/hudson-part1.mp4`  
   (Drive: `1BF6UWwasKiLsI6bPHpF63lXGrEBRwgii`)
2. `npm i`
3. `npm run dev` → Studio → композиция `HudsonPart1`

## Правки

- тексты/тайминг плашек: `src/plates.ts`
- субтитры: `src/captions-data.ts`
- позиция/стиль плашек: `src/InfoPlate.tsx`
- safe-zone субтитров: `src/SafeCaptions.tsx` (`bottom`, `right`)
