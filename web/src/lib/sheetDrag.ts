// Для рывка важен конец жеста. Пауза или смена направления гасят предыдущий разгон.
const FLICK_WINDOW = 90;
const FLICK_SPEED = 0.11;
type Point = { y: number; t: number };

export function startSheetDrag(id: number, y: number, t: number, offset: number, height: number) {
  const recent: Point[] = [{ y, t }];
  let last = y;

  function move(next: number, time: number) {
    if (next !== last) {
      if (recent.length > 1 && (next - last) * (last - recent.at(-2)!.y) < 0) {
        recent.splice(0, recent.length - 1);
      }
      recent.push({ y: next, t: time });
      last = next;
    }
    while (recent.length > 1 && time - recent[0]!.t > FLICK_WINDOW) recent.shift();
    // Учитываем уже видимое сопротивление при повторном захвате выше границы.
    const position = (offset < 0 ? offset / 0.2 : offset) + next - y;
    return position < 0 ? Math.max(-16, position * 0.2) : position;
  }

  function dismiss(time: number) {
    const first = recent[0]!;
    const elapsed = time - first.t;
    const velocity = elapsed > FLICK_WINDOW ? 0 : (last - first.y) / Math.max(1, elapsed);
    const distance = last - y;
    return distance > 10 && velocity > -FLICK_SPEED && (distance > height / 4 || velocity > FLICK_SPEED);
  }

  return { id, height, move, dismiss };
}
