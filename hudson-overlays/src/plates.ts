export type InfoPlate = {
  id: string;
  startSec: number;
  endSec: number;
  title: string;
  subtitle?: string;
};

/** Rare fact plates — only over external airplane shots, above the fuselage. */
export const PLATES: InfoPlate[] = [
  {
    id: "birds",
    startSec: 48,
    endSec: 52.5,
    title: "КАЗАРКИ",
    subtitle: "УДАР · ОБА ДВИГАТЕЛЯ",
  },
  {
    id: "n1",
    startSec: 53,
    endSec: 58,
    title: "N1 ↓",
    subtitle: "ТЯГА ОБА CFM56",
  },
  {
    id: "alt",
    startSec: 58.5,
    endSec: 61.2,
    title: "≈ 860 м",
    subtitle: "~2 МИН ПОСЛЕ ВЗЛЁТА",
  },
  {
    id: "apu",
    startSec: 61.3,
    endSec: 64.6,
    title: "ВСУ: СТАРТ",
    subtitle: "ЭЛЕКТРИКА И УПРАВЛЕНИЕ",
  },
  {
    id: "hudson",
    startSec: 87,
    endSec: 93,
    title: "РЕШЕНИЕ: ГУДЗОН",
    subtitle: "LGA / TEB НЕДОСТИЖИМЫ",
  },
  {
    id: "touch",
    startSec: 100,
    endSec: 108,
    title: "КАСАНИЕ ≈ 125 УЗ",
    subtitle: "A320 · ПРИВОДНЕНИЕ",
  },
];
