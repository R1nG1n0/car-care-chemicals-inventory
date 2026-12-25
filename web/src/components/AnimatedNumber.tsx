// Число в калькуляторе и остатках. При первом показе анимации нет.
import { useState } from 'react';
import { formatQty } from '../lib/format';

export function AnimatedNumber({ value, stock = false }: { value: number; stock?: boolean }) {
  const [state, setState] = useState({ value, direction: '' });
  if (!Object.is(state.value, value)) setState({ value, direction: value < state.value ? 'down' : 'up' });
  return (
    <b key={value} className={stock ? 'g-num' : 'dil-num'} data-change={state.direction || undefined}>
      {formatQty(value)}
    </b>
  );
}
