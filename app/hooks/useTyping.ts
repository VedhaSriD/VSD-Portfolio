'use client';

import { useState, useEffect } from 'react';

export function useTyping(
  texts: readonly string[],
  speed = { type: 52, erase: 28, pause: 2000 }
) {
  const [idx,       setIdx]       = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [phase,     setPhase]     = useState<'typing' | 'pause' | 'erasing'>('typing');

  useEffect(() => {
    if (texts.length === 0) return;
    const current = texts[idx];
    let t: ReturnType<typeof setTimeout>;

    if (phase === 'typing') {
      if (displayed.length < current.length) {
        t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), speed.type);
      } else {
        t = setTimeout(() => setPhase('pause'), speed.pause);
      }
    } else if (phase === 'pause') {
      t = setTimeout(() => setPhase('erasing'), 200);
    } else {
      if (displayed.length > 0) {
        t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), speed.erase);
      } else {
        setIdx((i) => (i + 1) % texts.length);
        setPhase('typing');
      }
    }
    return () => clearTimeout(t);
  }, [displayed, phase, idx, texts, speed.type, speed.erase, speed.pause]);

  return displayed;
}
