import { describe, expect, it } from 'vitest';
import { startSheetDrag } from './sheetDrag';

describe('Жест нижней шторки', () => {
  const start = (offset = 0) => startSheetDrag(1, 200, 0, offset, 400);

  it('захват во время открытия не засчитывает исходный сдвиг как жест', () => {
    const drag = start(140);
    expect(drag.move(204, 10)).toBe(144);
    expect(drag.dismiss(12)).toBe(false);
  });

  it('вверх оказывает ограниченное сопротивление, в том числе при перехвате', () => {
    const drag = start(-6);
    expect(drag.move(200, 10)).toBe(-6);
    expect(drag.move(50, 40)).toBe(-16);
    expect(drag.dismiss(45)).toBe(false);
  });

  it('быстрый рывок закрывает шторку, пауза гасит скорость', () => {
    const drag = start();
    drag.move(235, 35);
    expect(drag.dismiss(40)).toBe(true);
    expect(drag.dismiss(300)).toBe(false);
  });

  it('медленное движение за четверть высоты закрывает шторку', () => {
    const drag = start();
    drag.move(300, 1000);
    expect(drag.dismiss(1100)).toBe(false);
    drag.move(301, 1200);
    expect(drag.dismiss(1400)).toBe(true);
  });

  it('рывок обратно отменяет закрытие даже после пересечения порога', () => {
    const drag = start();
    drag.move(370, 70);
    drag.move(320, 95);
    expect(drag.dismiss(100)).toBe(false);
  });
});
